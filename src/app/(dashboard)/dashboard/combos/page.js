"use client";

import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { restrictToVerticalAxis, restrictToParentElement } from "@dnd-kit/modifiers";
import { Card, Button, Modal, Input, CardSkeleton, ModelSelectModal, ConfirmModal, CapacityBadges, Select, Toggle } from "@/shared/components";
import { useCopyToClipboard } from "@/shared/hooks/useCopyToClipboard";
import { useModelCaps } from "@/shared/hooks/useModelCaps";
import { isOpenAICompatibleProvider, isAnthropicCompatibleProvider } from "@/shared/constants/providers";

// Validate combo name: only a-z, A-Z, 0-9, -, _
const VALID_NAME_REGEX = /^[a-zA-Z0-9_.\-]+$/;

// Combo kinds a combo can be created as. `""` (stored as null/"llm") is the
// original chat combo, handled entirely by ComboCard/ComboFormModal below.
// Everything else groups media-provider models and is edited on its own
// specialized page (media-providers/combo/[id]) after creation.
// imageToText/music excluded - no backend endpoint exists for either.
const COMBO_KIND_OPTIONS = [
  { value: "", label: "Chat (LLM)" },
  { value: "embedding", label: "Embedding" },
  { value: "image", label: "Text to Image" },
  { value: "tts", label: "Text To Speech" },
  { value: "stt", label: "Speech To Text" },
  { value: "video", label: "Video" },
  { value: "webSearch", label: "Web Search" },
  { value: "webFetch", label: "Web Fetch" },
];
function comboKindLabel(kind) {
  if (!kind || kind === "llm") return "Chat";
  return COMBO_KIND_OPTIONS.find((o) => o.value === kind)?.label || kind;
}

// Capacity adapter: global fallback pools of models per input-modality capability.
// A request needing a capability the target model/combo lacks switches straight
// to the first enabled model here instead of erroring or dropping the data.
const CAPACITY_ADAPTER_CAPS = [
  { key: "vision", label: "Vision", icon: "visibility", desc: "Images" },
  { key: "pdf", label: "PDF", icon: "picture_as_pdf", desc: "PDF / documents" },
  { key: "audioInput", label: "Audio", icon: "graphic_eq", desc: "Audio input" },
  { key: "videoInput", label: "Video", icon: "videocam", desc: "Video input" },
];
const DEFAULT_FALLBACK_MODEL = "oc/mimo-v2.5-free";
const EMPTY_CAP_ENTRY = { enabled: true, roundRobin: false, models: [] };
const EMPTY_CAPACITY_ADAPTER = {
  vision: { ...EMPTY_CAP_ENTRY },
  pdf: { ...EMPTY_CAP_ENTRY },
  audioInput: { ...EMPTY_CAP_ENTRY },
  videoInput: { ...EMPTY_CAP_ENTRY },
};
// Backward-compat: legacy stored form was an array of {model, enabled}.
function normalizeCapEntry(entry) {
  if (Array.isArray(entry)) {
    return { enabled: true, roundRobin: false, models: entry.map((e) => e?.model || e).filter(Boolean) };
  }
  if (entry && typeof entry === "object") {
    return {
      enabled: entry.enabled !== false,
      roundRobin: !!entry.roundRobin,
      models: Array.isArray(entry.models) ? entry.models.filter(Boolean) : [],
    };
  }
  return { ...EMPTY_CAP_ENTRY };
}

export default function CombosPage() {
  const router = useRouter();
  const [combos, setCombos] = useState([]);
  const [listKindFilter, setListKindFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingCombo, setEditingCombo] = useState(null);
  const [activeProviders, setActiveProviders] = useState([]);
  const [comboStrategies, setComboStrategies] = useState({});
  const keyUsageFor = (excludeName) => countKeyComboUsage(combos, comboStrategies, activeProviders, excludeName);
  const [capacityAdapter, setCapacityAdapter] = useState(EMPTY_CAPACITY_ADAPTER);
  const { getCaps } = useModelCaps();
  const [confirmState, setConfirmState] = useState(null);
  const { copied, copy } = useCopyToClipboard();

  useEffect(() => {
    fetchData();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchData = async () => {
    try {
      const [combosRes, providersRes, settingsRes] = await Promise.all([
        fetch("/api/combos"),
        fetch("/api/providers"),
        fetch("/api/settings"),
      ]);
      const combosData = await combosRes.json();
      const providersData = await providersRes.json();
      const settingsData = settingsRes.ok ? await settingsRes.json() : {};
      
      if (combosRes.ok) setCombos(combosData.combos || []);
      if (providersRes.ok) {
        setActiveProviders(providersData.connections || []);
      }
      setComboStrategies(settingsData.comboStrategies || {});
      const rawAdapter = settingsData.capacityAdapter || {};
      const normalized = {};
      for (const cap of CAPACITY_ADAPTER_CAPS) {
        normalized[cap.key] = normalizeCapEntry(rawAdapter[cap.key]);
      }
      setCapacityAdapter(normalized);
    } catch (error) {
      console.log("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSetCapacityAdapter = async (next) => {
    setCapacityAdapter(next);
    try {
      await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ capacityAdapter: next }),
      });
    } catch (error) {
      console.log("Error updating capacity adapter:", error);
    }
  };

  const handleCreate = async (data) => {
    try {
      const { accountFilters, ...comboData } = data;
      const res = await fetch("/api/combos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(comboData),
      });
      if (res.ok) {
        const created = await res.json();
        if (accountFilters && Object.keys(accountFilters).length) {
          await handleSetComboStrategy(comboData.name, { accountFilters });
        }
        setShowCreateModal(false);
        if (comboData.kind) {
          // Non-chat combos are edited (providers, strategy, keys) on their own page.
          router.push(`/dashboard/media-providers/combo/${created.id}`);
          return;
        }
        await fetchData();
      } else {
        const err = await res.json();
        alert(err.error || "Failed to create combo");
      }
    } catch (error) {
      console.log("Error creating combo:", error);
    }
  };

  const handleUpdate = async (id, data) => {
    try {
      const { accountFilters, ...comboData } = data;
      const res = await fetch(`/api/combos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(comboData),
      });
      if (res.ok) {
        // Keys step lives in the same form now, so always sync it (including clearing it out).
        if (accountFilters !== undefined) {
          await handleSetComboStrategy(comboData.name, { accountFilters });
        }
        await fetchData();
        setEditingCombo(null);
      } else {
        const err = await res.json();
        alert(err.error || "Failed to update combo");
      }
    } catch (error) {
      console.log("Error updating combo:", error);
    }
  };

  const handleDelete = async (id) => {
    setConfirmState({
      title: "Delete Combo",
      message: "Delete this combo?",
      onConfirm: async () => {
        setConfirmState(null);
        try {
          const res = await fetch(`/api/combos/${id}`, { method: "DELETE" });
          if (res.ok) {
            setCombos(combos.filter(c => c.id !== id));
          }
        } catch (error) {
          console.log("Error deleting combo:", error);
        }
      }
    });
  };

  // Merge a per-combo strategy patch into settings.comboStrategies. Passing an empty
  // patch (strategy back to default "fallback") drops the entry entirely.
  const handleSetComboStrategy = async (comboName, patch) => {
    try {
      const updated = { ...comboStrategies };
      const next = { ...(updated[comboName] || {}), ...patch };
      // Normalize accountFilters: drop empty per-provider entries and the key itself if empty.
      if (next.accountFilters && typeof next.accountFilters === "object") {
        const af = {};
        for (const [k, v] of Object.entries(next.accountFilters)) {
          const groups = Array.isArray(v?.groups) ? v.groups.filter(Boolean) : [];
          const connectionIds = Array.isArray(v?.connectionIds) ? v.connectionIds.filter(Boolean) : [];
          if (groups.length || connectionIds.length) af[k] = { groups, connectionIds };
        }
        if (Object.keys(af).length) next.accountFilters = af;
        else delete next.accountFilters;
      }
      // Prune to keep settings clean: default fallback with nothing extra = no entry.
      const hasExtras = next.judgeModel || next.fusionTuning || next.accountFilters;
      if ((!next.fallbackStrategy || next.fallbackStrategy === "fallback") && !hasExtras) {
        delete updated[comboName];
      } else {
        updated[comboName] = next;
      }

      await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ comboStrategies: updated }),
      });

      setComboStrategies(updated);
    } catch (error) {
      console.log("Error updating combo strategy:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col gap-6">
        <CardSkeleton />
        <CardSkeleton />
      </div>
    );
  }

  const visibleCombos = listKindFilter === "all"
    ? combos
    : combos.filter((c) => (listKindFilter === "" ? (!c.kind || c.kind === "llm") : c.kind === listKindFilter));

  return (
    <div className="flex min-w-0 flex-col gap-6 px-1 sm:px-0">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-sm text-text-muted mt-1">
            Group models under one name, then pick a strategy per combo:
          </p>
          <ul className="text-sm text-text-muted mt-2 flex flex-col gap-1">
            <li><span className="font-medium text-text-main">Fallback</span> — tries models in order (next on failure)</li>
            <li><span className="font-medium text-text-main">Round Robin</span> — rotates models across requests to spread load</li>
            <li><span className="font-medium text-text-main">Fusion</span> — queries all models in parallel, then a judge synthesizes one answer. Best quality, but costs the most: every request bills all panel models + the judge (N+1 calls)</li>
          </ul>
        </div>
        <Button icon="add" onClick={() => setShowCreateModal(true)} className="w-full sm:w-auto whitespace-nowrap">
          Create Combo
        </Button>
      </div>

      {/* Kind filter */}
      {combos.length > 0 && (
        <div className="flex items-center gap-2">
          <label className="text-xs text-text-muted shrink-0">Filter:</label>
          <select
            value={listKindFilter}
            onChange={(e) => setListKindFilter(e.target.value)}
            className="py-1.5 px-2.5 text-xs text-text-main bg-surface-2 border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/30"
          >
            <option value="all">All kinds</option>
            {COMBO_KIND_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      )}

      {/* Combos List */}
      {combos.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
              <span className="material-symbols-outlined text-[32px]">layers</span>
            </div>
            <p className="text-text-main font-medium mb-1">No combos yet</p>
            <p className="text-sm text-text-muted mb-4">Create model combos with fallback support</p>
            <Button icon="add" onClick={() => setShowCreateModal(true)} className="w-full sm:w-auto">
              Create Combo
            </Button>
          </div>
        </Card>
      ) : visibleCombos.length === 0 ? (
        <Card>
          <p className="text-sm text-text-muted text-center py-6">No combos of this kind yet.</p>
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          {visibleCombos.map((combo) => (
            (!combo.kind || combo.kind === "llm") ? (
              <ComboCard
                key={combo.id}
                combo={combo}
                getCaps={getCaps}
                activeProviders={activeProviders}
                copied={copied}
                onCopy={copy}
                onEdit={() => setEditingCombo(combo)}
                onDelete={() => handleDelete(combo.id)}
                strategy={comboStrategies[combo.name] || {}}
                comboUsage={keyUsageFor(combo.name)}
                onSetStrategy={(patch) => handleSetComboStrategy(combo.name, patch)}
              />
            ) : (
              <MediaComboCard key={combo.id} combo={combo} onDelete={() => handleDelete(combo.id)} />
            )
          ))}
        </div>
      )}

      {/* Capacity Adapter */}
      <CapacityAdapterSection
        capacityAdapter={capacityAdapter}
        onChange={handleSetCapacityAdapter}
        activeProviders={activeProviders}
        getCaps={getCaps}
      />

      {/* Create Modal - Use key to force remount and reset state */}
      {showCreateModal && (
        <ComboFormModal
          key="create"
          isOpen={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          onSave={handleCreate}
          activeProviders={activeProviders}
          keyComboUsage={keyUsageFor(null)}
        />
      )}

      {editingCombo && (
        <ComboFormModal
          key={editingCombo.id}
          isOpen={!!editingCombo}
          combo={editingCombo}
          onClose={() => setEditingCombo(null)}
          onSave={(data) => handleUpdate(editingCombo.id, data)}
          activeProviders={activeProviders}
          initialAccountFilters={comboStrategies[editingCombo.name]?.accountFilters || {}}
          keyComboUsage={keyUsageFor(editingCombo.name)}
        />
      )}

      {/* Confirm Delete Modal */}
      <ConfirmModal
        isOpen={!!confirmState}
        onClose={() => setConfirmState(null)}
        onConfirm={confirmState?.onConfirm}
        title={confirmState?.title || "Confirm"}
        message={confirmState?.message}
        variant="danger"
      />
    </div>
  );
}

const STRATEGY_OPTIONS = [
  { value: "fallback", label: "Fallback — try in order" },
  { value: "round-robin", label: "Round Robin — rotate" },
  { value: "adaptive", label: "Adaptive — self-healing, prefers healthy models" },
  { value: "fusion", label: "Fusion — panel + judge" },
];

// Lightweight card for non-chat (media-provider) combos — full settings
// (round robin, providers, test example) live on their own detail page.
function MediaComboCard({ combo, onDelete }) {
  return (
    <Card>
      <div className="flex items-center justify-between gap-3">
        <Link
          href={`/dashboard/media-providers/combo/${combo.id}`}
          className="flex min-w-0 flex-1 items-center gap-3 min-h-0"
        >
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-primary shrink-0">
            {comboKindLabel(combo.kind)}
          </span>
          <code className="truncate font-mono text-sm font-medium">{combo.name}</code>
          <span className="text-xs text-text-muted shrink-0">
            {(combo.models || []).length} model{(combo.models || []).length === 1 ? "" : "s"}
          </span>
        </Link>
        <div className="flex items-center gap-1 shrink-0">
          <Link
            href={`/dashboard/media-providers/combo/${combo.id}`}
            className="p-1.5 rounded-lg text-text-muted hover:text-primary hover:bg-primary/10 transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">chevron_right</span>
          </Link>
          <button
            onClick={onDelete}
            className="p-1.5 rounded-lg text-text-muted hover:text-red-500 hover:bg-red-500/10 transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">delete</span>
          </button>
        </div>
      </div>
    </Card>
  );
}

function ComboCard({ comboUsage = {}, combo, getCaps, activeProviders = [], copied, onCopy, onEdit, onDelete, strategy = {}, onSetStrategy }) {
  const [showJudgeSelect, setShowJudgeSelect] = useState(false);
  const [showAccounts, setShowAccounts] = useState(false);
  const current = strategy.fallbackStrategy || "fallback";
  const judge = strategy.judgeModel || "";
  const isFusion = current === "fusion";
  const accountFilters = strategy.accountFilters || {};
  const filteredProviderCount = Object.keys(accountFilters).length;
  // Actual number of keys the restriction resolves to (a single group entry can
  // cover many keys) -- not just how many providers have a restriction set.
  const filteredKeyCount = Object.entries(accountFilters).reduce((sum, [provider, f]) => {
    const conns = activeProviders.filter((c) => c.provider === provider);
    const groups = new Set((f.groups || []).map((g) => String(g).trim()));
    const explicitIds = new Set(f.connectionIds || []);
    const matched = new Set(
      conns.filter((c) => groups.has((c.group || "").trim()) || explicitIds.has(c.id)).map((c) => c.id)
    );
    return sum + matched.size;
  }, 0);

  return (
    <Card padding="sm" className="group">
      <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-1 items-start gap-3 sm:items-center">
          <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-primary text-[18px]">layers</span>
          </div>
          <div className="min-w-0 flex-1">
            <code className="block truncate font-mono text-sm font-medium">{combo.name}</code>
            <div className="mt-1 flex min-w-0 flex-wrap items-center gap-1">
              {combo.models.length === 0 ? (
                <span className="text-xs text-text-muted italic">No models</span>
              ) : (
                combo.models.slice(0, 3).map((model, index) => (
                  <code key={index} className="inline-flex items-center gap-1 rounded bg-black/5 px-1.5 py-0.5 font-mono text-xs text-text-muted dark:bg-white/5">
                    <span>{model}</span>
                    <CapacityBadges caps={getCaps?.(model)} />
                  </code>
                ))
              )}
              {combo.models.length > 3 && (
                <span className="text-[10px] text-text-muted">+{combo.models.length - 3} more</span>
              )}
            </div>
            {/* Fusion: judge picker (Auto = first model) */}
            {isFusion && (
              <div className="mt-2 flex min-w-0 flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-medium text-text-muted">Judge</span>
                <button
                  onClick={() => setShowJudgeSelect(true)}
                  className="inline-flex max-w-full items-center gap-1 rounded border border-dashed border-primary/40 px-1.5 py-0.5 font-mono text-[11px] text-primary hover:border-primary hover:bg-primary/5 transition-colors"
                  title="Pick the model that fuses panel answers"
                >
                  <span className="material-symbols-outlined text-[13px]">gavel</span>
                  <span className="truncate">{judge || `Auto — ${combo.models[0] || "first model"}`}</span>
                </button>
                {judge && (
                  <button
                    onClick={() => onSetStrategy({ judgeModel: "" })}
                    className="p-0.5 rounded text-text-muted hover:text-red-500 hover:bg-red-500/10 transition-colors"
                    title="Reset judge to Auto"
                  >
                    <span className="material-symbols-outlined text-[13px]">close</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center sm:gap-3 sm:shrink-0">
          {/* Strategy selector — always visible */}
          <div className="w-full sm:w-[200px]">
            <Select
              options={STRATEGY_OPTIONS}
              value={current}
              onChange={(e) => onSetStrategy({ fallbackStrategy: e.target.value })}
              selectClassName="py-1.5 text-xs"
            />
          </div>

          <div className="grid grid-cols-4 gap-1 sm:flex">
            <button
              onClick={() => setShowAccounts(true)}
              className={`flex flex-col items-center rounded px-2 py-1 transition-colors hover:bg-black/5 dark:hover:bg-white/5 ${filteredProviderCount ? "text-primary" : "text-text-muted hover:text-primary"}`}
              title="Restrict which accounts / groups this combo uses"
            >
              <span className="material-symbols-outlined text-[18px]">{filteredProviderCount ? "filter_alt" : "groups"}</span>
              <span className="text-[10px] leading-tight">{filteredProviderCount ? `Keys (${filteredKeyCount})` : "Keys"}</span>
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onCopy(combo.name, `combo-${combo.id}`); }}
              className="flex flex-col items-center rounded px-2 py-1 text-text-muted transition-colors hover:bg-black/5 hover:text-primary dark:hover:bg-white/5"
              title="Copy combo name"
            >
              <span className="material-symbols-outlined text-[18px]">
                {copied === `combo-${combo.id}` ? "check" : "content_copy"}
              </span>
              <span className="text-[10px] leading-tight">Copy</span>
            </button>
            <button
              onClick={onEdit}
              className="flex flex-col items-center rounded px-2 py-1 text-text-muted transition-colors hover:bg-black/5 hover:text-primary dark:hover:bg-white/5"
              title="Edit"
            >
              <span className="material-symbols-outlined text-[18px]">edit</span>
              <span className="text-[10px] leading-tight">Edit</span>
            </button>
            <button
              onClick={onDelete}
              className="flex flex-col items-center rounded px-2 py-1 text-red-500 transition-colors hover:bg-red-500/10"
              title="Delete"
            >
              <span className="material-symbols-outlined text-[18px]">delete</span>
              <span className="text-[10px] leading-tight">Delete</span>
            </button>
          </div>
        </div>
      </div>

      {/* Judge model picker (single-select; combo members make natural judges too) */}
      {showJudgeSelect && (
        <ModelSelectModal
          isOpen={showJudgeSelect}
          onClose={() => setShowJudgeSelect(false)}
          onSelect={(m) => { onSetStrategy({ judgeModel: m?.value || "" }); setShowJudgeSelect(false); }}
          activeProviders={activeProviders}
          title="Select Judge Model"
          addedModelValues={judge ? [judge] : []}
          closeOnSelect={true}
        />
      )}

      {showAccounts && (
        <ComboAccountsModal
          isOpen={showAccounts}
          combo={combo}
          connections={activeProviders}
          accountFilters={accountFilters}
          comboUsage={comboUsage}
          onClose={() => setShowAccounts(false)}
          onSave={(next) => { onSetStrategy({ accountFilters: next }); setShowAccounts(false); }}
        />
      )}
    </Card>
  );
}

// How many combos each key is explicitly assigned to (directly or via a group
// in that combo's Keys filter). Combos with no filter for a provider (= "all keys")
// are not counted, so 0 means "not assigned to any combo". The combo being edited
// is excluded via excludeName so the number reads as "in OTHER combos".
function countKeyComboUsage(combos, comboStrategies, connections, excludeName) {
  const counts = {};
  for (const combo of combos) {
    if (combo.name === excludeName) continue;
    const filters = comboStrategies[combo.name]?.accountFilters || {};
    const seen = new Set();
    for (const [provider, f] of Object.entries(filters)) {
      const groups = new Set((f.groups || []).map((g) => String(g).trim()));
      const ids = new Set(f.connectionIds || []);
      for (const c of connections) {
        if (c.provider !== provider) continue;
        if (groups.has((c.group || "").trim()) || ids.has(c.id)) seen.add(c.id);
      }
    }
    for (const id of seen) counts[id] = (counts[id] || 0) + 1;
  }
  return counts;
}

// One provider's key-restriction fieldset: "All keys" checkbox + group checkboxes +
// individual-key checkboxes. Shared between the standalone Keys modal (ComboAccountsModal)
// and the inline Keys step inside ComboFormModal's create/edit flow.
function ProviderKeysField({ provider, connections, draft, onToggle, onSetAll, comboUsage = {} }) {
  const [keyFilterGroup, setKeyFilterGroup] = useState("");
  const [keySearch, setKeySearch] = useState("");
  const [usageMode, setUsageMode] = useState("any"); // any | eq | lte | gte
  const [usageN, setUsageN] = useState("0");
  const [usageSort, setUsageSort] = useState("none"); // none | asc | desc

  // Dead keys (failed health test) are not assignable — hide them from the picker
  // entirely. A group whose members are all dead therefore disappears here too.
  const conns = connections.filter((c) => c.provider === provider && !c.deadAt);
  const groups = [...new Set(conns.map((c) => (c.group || "").trim()).filter(Boolean))].sort();
  const hasUngrouped = conns.some((c) => !(c.group || "").trim());
  const d = draft || { groups: new Set(), connectionIds: new Set() };
  const restricted = d.groups.size > 0 || d.connectionIds.size > 0;
  const coveredIds = new Set(conns.filter((c) => d.groups.has((c.group || "").trim())).map((c) => c.id));

  const countOf = (id) => comboUsage[id] || 0;
  const groupUsage = (g) => conns.filter((c) => (c.group || "").trim() === g).reduce((s, c) => s + countOf(c.id), 0);
  const matchesUsage = (n) => {
    if (usageMode === "any") return true;
    const target = Number(usageN);
    if (usageN === "" || !Number.isFinite(target)) return true;
    return usageMode === "eq" ? n === target : usageMode === "lte" ? n <= target : n >= target;
  };

  // Display-only narrowing of the individual-key list; it does not touch
  // selection state, just makes a long list (dozens of keys) searchable.
  const query = keySearch.trim().toLowerCase();
  const visibleConns = conns.filter((c) => {
    const g = (c.group || "").trim();
    if (keyFilterGroup === "__ungrouped__" ? g : keyFilterGroup && g !== keyFilterGroup) return false;
    if (query) {
      const label = `${c.name || ""} ${c.email || ""} ${c.id}`.toLowerCase();
      if (!label.includes(query)) return false;
    }
    return matchesUsage(countOf(c.id));
  });
  // Sorting is display-only too — it reorders the shown list, never the
  // underlying priority order the combo actually uses.
  if (usageSort !== "none") {
    visibleConns.sort((a, b) => (usageSort === "asc" ? countOf(a.id) - countOf(b.id) : countOf(b.id) - countOf(a.id)));
  }
  // Keys the shown list can still add (not already picked directly or via a group).
  const shownSelectable = visibleConns.filter((c) => !coveredIds.has(c.id));
  const allShownSelected = shownSelectable.length > 0 && shownSelectable.every((c) => d.connectionIds.has(c.id));
  const handleSelectShown = () => {
    // onToggle flips membership, so only touch the keys that need to change.
    for (const c of shownSelectable) {
      if (allShownSelected === d.connectionIds.has(c.id)) onToggle("connectionIds", c.id);
    }
  };
  // A selected group always stays visible so it cannot silently vanish from the picker.
  const visibleGroups = groups.filter((g) => d.groups.has(g) || matchesUsage(groupUsage(g)));

  return (
    <div className="rounded-lg border border-black/10 p-3 dark:border-white/10">
      <div className="mb-2 flex items-center justify-between">
        <code className="font-mono text-sm font-medium">{provider}</code>
        <label className="flex cursor-pointer items-center gap-1.5 text-xs text-text-muted select-none">
          <input type="checkbox" checked={!restricted} onChange={() => { if (restricted) onSetAll(); }} />
          All keys ({conns.length})
        </label>
      </div>
      {conns.length === 0 && <p className="text-xs text-text-muted">No active connections for this provider.</p>}
      {groups.length > 0 && (
        <div className="mb-2">
          <p className="mb-1 text-[11px] uppercase tracking-wide text-text-muted">Groups</p>
          <div className="flex flex-wrap gap-1.5">
            {visibleGroups.map((g) => (
              <label key={g} className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs ${d.groups.has(g) ? "border-primary text-primary" : "border-black/10 text-text-muted dark:border-white/10"}`}>
                <input type="checkbox" className="hidden" checked={d.groups.has(g)} onChange={() => onToggle("groups", g)} />
                {g} <span className="opacity-60">({conns.filter((c) => (c.group || "").trim() === g).length})</span>
                <span className="opacity-60" title="Total combo assignments across this group's keys">· {groupUsage(g)}x</span>
              </label>
            ))}
            {visibleGroups.length === 0 && <span className="text-xs italic text-text-muted">No groups match the usage filter.</span>}
          </div>
        </div>
      )}
      {conns.length > 0 && (
        <div>
          <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
            <p className="text-[11px] uppercase tracking-wide text-text-muted">Individual keys</p>
            {(groups.length > 0 || hasUngrouped) && (
              <select
                value={keyFilterGroup}
                onChange={(e) => setKeyFilterGroup(e.target.value)}
                className="ml-auto rounded border border-black/10 bg-transparent px-1.5 py-0.5 text-[11px] text-text-muted dark:border-white/10"
                title="Filter this list by group"
              >
                <option value="">All groups</option>
                {groups.map((g) => <option key={g} value={g}>{g}</option>)}
                {hasUngrouped && <option value="__ungrouped__">Ungrouped</option>}
              </select>
            )}
          </div>
          <div className="relative mb-1.5">
            <span className="material-symbols-outlined absolute left-2 top-1/2 -translate-y-1/2 text-text-muted text-[14px]">search</span>
            <input
              type="text"
              value={keySearch}
              onChange={(e) => setKeySearch(e.target.value)}
              placeholder="Search keys..."
              className="w-full rounded border border-black/10 bg-transparent py-1 pl-7 pr-2 text-[11px] placeholder-text-muted/70 focus:border-primary/40 focus:outline-none dark:border-white/10"
            />
          </div>
          <div className="mb-1.5 flex flex-wrap items-center gap-1.5 text-[11px] text-text-muted">
            <span className="material-symbols-outlined text-[14px]">bar_chart</span>
            <span>Used in</span>
            <select value={usageMode} onChange={(e) => setUsageMode(e.target.value)} className="rounded border border-black/10 bg-transparent px-1.5 py-0.5 dark:border-white/10" title="Filter keys by how many other combos they are assigned to">
              <option value="any">any number of times</option>
              <option value="eq">exactly</option>
              <option value="lte">at most</option>
              <option value="gte">at least</option>
            </select>
            {usageMode !== "any" && (
              <>
                <input type="number" min="0" value={usageN} onChange={(e) => setUsageN(e.target.value)} className="w-14 rounded border border-black/10 bg-transparent px-1.5 py-0.5 dark:border-white/10" />
                <span>x</span>
              </>
            )}
            <span>combos</span>
            <div className="ml-auto flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setUsageSort((s) => (s === "desc" ? "asc" : s === "asc" ? "none" : "desc"))}
                className={`flex items-center gap-0.5 rounded-full border px-2 py-0.5 ${usageSort !== "none" ? "border-primary text-primary" : "border-black/10 hover:border-primary hover:text-primary dark:border-white/10"}`}
                title="Sort keys by usage"
              >
                <span className="material-symbols-outlined text-[14px]">
                  {usageSort === "asc" ? "arrow_upward" : usageSort === "desc" ? "arrow_downward" : "swap_vert"}
                </span>
                Sort by usage
              </button>
              {shownSelectable.length > 0 && (usageMode !== "any" || query || keyFilterGroup) && (
                <button type="button" onClick={handleSelectShown} className="rounded-full border border-black/10 px-2 py-0.5 hover:border-primary hover:text-primary dark:border-white/10">
                  {allShownSelected ? "Deselect" : "Select"} shown ({shownSelectable.length})
                </button>
              )}
            </div>
          </div>
          <div className="flex max-h-44 flex-col gap-1 overflow-auto">
            {visibleConns.length === 0 && <p className="text-xs italic text-text-muted">No keys match.</p>}
            {visibleConns.map((c) => {
              const viaGroup = coveredIds.has(c.id);
              return (
                <label key={c.id} className={`flex items-center gap-2 text-xs ${viaGroup ? "opacity-50" : ""}`}>
                  <input
                    type="checkbox"
                    checked={viaGroup || d.connectionIds.has(c.id)}
                    disabled={viaGroup}
                    onChange={() => onToggle("connectionIds", c.id)}
                  />
                  <span className="truncate">{c.name || c.email || c.id.slice(0, 8)}</span>
                  {c.group && <span className="rounded bg-black/5 px-1 text-[10px] text-text-muted dark:bg-white/10">{c.group}</span>}
                  {viaGroup && <span className="text-[10px] text-primary">via group</span>}
                  <span className="ml-auto shrink-0 text-[10px] text-text-muted" title="Assigned to this many other combos">{countOf(c.id)} combo</span>
                </label>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// Builds the {[provider]: {groups, connectionIds}} save payload from a draft map,
// dropping individual keys already covered by a checked group and empty entries.
function buildAccountFiltersPayload(providers, draft, connections) {
  const next = {};
  for (const p of providers) {
    const d = draft[p] || { groups: new Set(), connectionIds: new Set() };
    const groups = [...d.groups];
    const conns = connections.filter((c) => c.provider === p);
    const covered = new Set(conns.filter((c) => groups.includes((c.group || "").trim())).map((c) => c.id));
    const connectionIds = [...d.connectionIds].filter((id) => !covered.has(id));
    if (groups.length || connectionIds.length) next[p] = { groups, connectionIds };
  }
  return next;
}

// Standalone "Keys" modal, opened from the combo card for a quick edit without
// reopening the full Create/Edit Combo form.
function ComboAccountsModal({ isOpen, combo, connections = [], accountFilters = {}, comboUsage = {}, onClose, onSave }) {
  const providers = [...new Set((combo.models || []).map((m) => (m.includes("/") ? m.slice(0, m.indexOf("/")) : m)))];

  const [draft, setDraft] = useState(() => {
    const d = {};
    for (const p of providers) {
      const f = accountFilters[p] || {};
      d[p] = {
        groups: new Set(Array.isArray(f.groups) ? f.groups : []),
        connectionIds: new Set(Array.isArray(f.connectionIds) ? f.connectionIds : []),
      };
    }
    return d;
  });

  const toggle = (p, kind, value) => {
    setDraft((prev) => {
      const cur = prev[p] || { groups: new Set(), connectionIds: new Set() };
      const set = new Set(cur[kind]);
      set.has(value) ? set.delete(value) : set.add(value);
      return { ...prev, [p]: { ...cur, [kind]: set } };
    });
  };
  const setAll = (p) => setDraft((prev) => ({ ...prev, [p]: { groups: new Set(), connectionIds: new Set() } }));

  const handleSave = () => onSave(buildAccountFiltersPayload(providers, draft, connections));

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Accounts for "${combo.name}"`}
      size="xl"
      footer={
        <>
          <Button onClick={onClose} variant="ghost" fullWidth>Cancel</Button>
          <Button onClick={handleSave} fullWidth>Save</Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <p className="text-xs text-text-muted">
          Pick which keys each provider in this combo may use. Leave a provider untouched to use <span className="font-medium text-text-main">all</span> its keys. A checked group includes every key in it.
        </p>
        {providers.map((p) => (
          <ProviderKeysField
            key={p}
            provider={p}
            connections={connections}
            draft={draft[p]}
            onToggle={(kind, value) => toggle(p, kind, value)}
            onSetAll={() => setAll(p)}
            comboUsage={comboUsage}
          />
        ))}
      </div>
    </Modal>
  );
}


function CapacityAdapterSection({ capacityAdapter, onChange, activeProviders, getCaps }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-medium">Vision Adapter</p>
          <p className="text-xs text-text-muted mt-0.5">
            Your model can&apos;t read image/audio? Auto-switches to a model in the pool below.
          </p>
          <ul className="mt-1.5 text-[11px] text-text-muted flex flex-col gap-0.5">
            <li><span className="font-medium text-text-main">Vision</span> — images (png, jpg, webp, …)</li>
            <li><span className="font-medium text-text-main">Audio</span> — audio input</li>
          </ul>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        {CAPACITY_ADAPTER_CAPS.map((cap) => (
          <CapacityAdapterCap
            key={cap.key}
            cap={cap}
            entry={capacityAdapter[cap.key] || EMPTY_CAP_ENTRY}
            onChange={(entry) => onChange({ ...capacityAdapter, [cap.key]: entry })}
            activeProviders={activeProviders}
            getCaps={getCaps}
          />
        ))}
      </div>
    </div>
  );
}

function CapacityAdapterCap({ cap, entry, onChange, activeProviders, getCaps }) {
  const [showModelSelect, setShowModelSelect] = useState(false);
  const { enabled, roundRobin, models } = entry;

  const patch = (p) => onChange({ ...entry, ...p });

  // `entry` is a prop, so it stays stale across synchronous calls in the same batch
  // (e.g. the select-all checkbox looping onSelect). Mirror it in a ref — synced
  // post-render via effect, since refs must not be written during render — and
  // mutate that ref directly inside handleAdd so each call accumulates onto the
  // previous one instead of clobbering it; the last patch() call carries the full list.
  const modelsRef = useRef(models);
  useEffect(() => { modelsRef.current = models; }, [models]);

  const handleAdd = (model) => {
    if (modelsRef.current.includes(model.value)) return;
    const next = [...modelsRef.current, model.value];
    modelsRef.current = next;
    patch({ models: next });
  };

  const handleRemove = (index) => {
    const next = models.filter((_, i) => i !== index);
    patch({ models: next.length === 0 ? [DEFAULT_FALLBACK_MODEL] : next });
  };

  const handleMove = (index, delta) => {
    const target = index + delta;
    if (target < 0 || target >= models.length) return;
    const next = [...models];
    [next[index], next[target]] = [next[target], next[index]];
    patch({ models: next });
  };

  return (
    <Card padding="sm" className={`group ${!enabled ? "opacity-50" : ""}`}>
      <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Master toggle + icon + label + chips */}
        <div className="flex min-w-0 flex-1 items-start gap-2.5 sm:items-center">
          <Toggle
            checked={enabled}
            onChange={(v) => patch({ enabled: v })}
            aria-label={`Enable ${cap.label} adapter`}
          />
          <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-primary text-[18px]">{cap.icon}</span>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <code className="font-mono text-sm font-medium">{cap.label}</code>
              <span className="text-[10px] text-text-muted">— {cap.desc}</span>
            </div>
            <div className="mt-1 flex min-w-0 flex-wrap items-center gap-1">
              {models.length === 0 ? (
                <span className="text-xs text-text-muted italic">No models</span>
              ) : (
                models.slice(0, 3).map((model, index) => (
                  <code
                    key={`${model}-${index}`}
                    className="group/chip inline-flex items-center gap-1 rounded bg-black/5 px-1.5 py-0.5 font-mono text-xs text-text-muted dark:bg-white/5"
                  >
                    <span>{model}</span>
                    <CapacityBadges caps={getCaps?.(model)} />
                    <button onClick={() => handleMove(index, -1)} disabled={index === 0} className={`leading-none opacity-0 group-hover/chip:opacity-100 ${index === 0 ? "text-text-muted/20" : "text-text-muted hover:text-primary"}`}>
                      <span className="material-symbols-outlined text-[12px]">arrow_upward</span>
                    </button>
                    <button onClick={() => handleMove(index, 1)} disabled={index === models.length - 1} className={`leading-none opacity-0 group-hover/chip:opacity-100 ${index === models.length - 1 ? "text-text-muted/20" : "text-text-muted hover:text-primary"}`}>
                      <span className="material-symbols-outlined text-[12px]">arrow_downward</span>
                    </button>
                    <button onClick={() => handleRemove(index)} className="leading-none opacity-0 group-hover/chip:opacity-100 text-text-muted hover:text-red-500">
                      <span className="material-symbols-outlined text-[12px]">close</span>
                    </button>
                  </code>
                ))
              )}
              {models.length > 3 && (
                <span className="text-[10px] text-text-muted">+{models.length - 3} more</span>
              )}
            </div>
          </div>
        </div>

        {/* Actions: Round-robin toggle + Add Model */}
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center sm:gap-3 sm:shrink-0">
          <label className="flex items-center gap-1.5 text-xs text-text-muted cursor-pointer select-none">
            <Toggle
              checked={roundRobin}
              onChange={(v) => patch({ roundRobin: v })}
              disabled={!enabled}
              aria-label={`Round-robin ${cap.label} adapter`}
            />
            <span>Round</span>
          </label>
          <Button
            icon="add"
            variant="ghost"
            size="sm"
            onClick={() => setShowModelSelect(true)}
            disabled={!enabled}
            title={`Add ${cap.label} model`}
          >
            Add Model
          </Button>
        </div>
      </div>

      {showModelSelect && (
        <ModelSelectModal
          isOpen={showModelSelect}
          onClose={() => setShowModelSelect(false)}
          onSelect={handleAdd}
          activeProviders={activeProviders}
          title={`Add ${cap.label} Model`}
          addedModelValues={models}
          capFilter={cap.key}
          closeOnSelect={false}
        />
      )}
    </Card>
  );
}

function ModelItem({ id, index, model, isFirst, isLast, onEdit, onMoveUp, onMoveDown, onRemove }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useSortable({ id });
  const style = {
    transform: CSS.Transform.toString(transform),
    // no transition — prevents the CSS settle animation fighting React's re-render on drop
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 999 : undefined,
  };
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(model);
  const commit = () => {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== model) onEdit(trimmed);
    else setDraft(model);
    setEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") commit();
    if (e.key === "Escape") { setDraft(model); setEditing(false); }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group flex min-w-0 items-center gap-1.5 rounded-md px-2 py-1 bg-black/[0.02] hover:bg-black/[0.04] dark:bg-white/[0.02] dark:hover:bg-white/[0.04] transition-colors ${isDragging ? "shadow-md ring-1 ring-primary/30" : ""}`}
    >
      {/* Drag handle */}
      <button
        {...attributes}
        {...listeners}
        type="button"
        className="cursor-grab touch-none p-0.5 rounded text-text-muted hover:text-primary active:cursor-grabbing shrink-0"
        title="Drag to reorder"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="9" cy="4" r="2"/><circle cx="15" cy="4" r="2"/>
          <circle cx="9" cy="12" r="2"/><circle cx="15" cy="12" r="2"/>
          <circle cx="9" cy="20" r="2"/><circle cx="15" cy="20" r="2"/>
        </svg>
      </button>

      {/* Index badge */}
      <span className="text-[10px] font-medium text-text-muted w-3 text-center shrink-0">{index + 1}</span>

      {/* Inline editable model value */}
      {editing ? (
        <input
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={handleKeyDown}
          className="min-w-0 flex-1 rounded border border-primary/40 bg-white px-1.5 py-0.5 font-mono text-xs text-text-main outline-none dark:bg-black/20"
        />
      ) : (
        <div
          className="min-w-0 flex-1 cursor-text truncate rounded px-1.5 py-0.5 font-mono text-xs text-text-main hover:bg-black/5 dark:hover:bg-white/5"
          onClick={() => setEditing(true)}
          title="Click to edit"
        >
          {model}
        </div>
      )}

      {/* Priority arrows */}
      <div className="flex shrink-0 items-center gap-0.5">
        <button
          onClick={onMoveUp}
          disabled={isFirst}
          className={`p-0.5 rounded ${isFirst ? "text-text-muted/20 cursor-not-allowed" : "text-text-muted hover:text-primary hover:bg-black/5 dark:hover:bg-white/5"}`}
          title="Move up"
        >
          <span className="material-symbols-outlined text-[12px]">arrow_upward</span>
        </button>
        <button
          onClick={onMoveDown}
          disabled={isLast}
          className={`p-0.5 rounded ${isLast ? "text-text-muted/20 cursor-not-allowed" : "text-text-muted hover:text-primary hover:bg-black/5 dark:hover:bg-white/5"}`}
          title="Move down"
        >
          <span className="material-symbols-outlined text-[12px]">arrow_downward</span>
        </button>
      </div>

      {/* Remove */}
      <button
        onClick={onRemove}
        className="p-0.5 hover:bg-red-500/10 rounded text-text-muted hover:text-red-500 transition-all"
        title="Remove"
      >
        <span className="material-symbols-outlined text-[12px]">close</span>
      </button>
    </div>
  );
}

function ComboFormModal({ isOpen, combo, onClose, onSave, activeProviders, initialAccountFilters = {}, keyComboUsage = {} }) {
  // Initialize state with combo values - key prop on parent handles reset on remount
  const [name, setName] = useState(combo?.name || "");
  const [models, setModels] = useState(combo?.models || []);
  // Kind picked at creation time; locked once the combo exists (changing kind
  // would orphan its models - editing is done on the kind's own detail page instead).
  const [comboKind, setComboKind] = useState(combo?.kind && combo.kind !== "llm" ? combo.kind : "");
  const [showModelSelect, setShowModelSelect] = useState(false);
  const [saving, setSaving] = useState(false);
  const [nameError, setNameError] = useState("");
  const [modelAliases, setModelAliases] = useState({});

  // Keys step (per-provider account allow-list) — draft keyed by provider,
  // seeded from the combo's saved accountFilters when editing.
  const [accountDraft, setAccountDraft] = useState(() => {
    const d = {};
    for (const p of new Set((combo?.models || []).map((m) => (m.includes("/") ? m.slice(0, m.indexOf("/")) : m)))) {
      const f = initialAccountFilters[p] || {};
      d[p] = {
        groups: new Set(Array.isArray(f.groups) ? f.groups : []),
        connectionIds: new Set(Array.isArray(f.connectionIds) ? f.connectionIds : []),
      };
    }
    return d;
  });
  const toggleAccount = (p, kind, value) => {
    setAccountDraft((prev) => {
      const cur = prev[p] || { groups: new Set(), connectionIds: new Set() };
      const set = new Set(cur[kind]);
      set.has(value) ? set.delete(value) : set.add(value);
      return { ...prev, [p]: { ...cur, [kind]: set } };
    });
  };
  const setAllAccounts = (p) => setAccountDraft((prev) => ({ ...prev, [p]: { groups: new Set(), connectionIds: new Set() } }));

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  // Use stable index-based IDs so duplicates and similar names are handled correctly
  const modelItems = models.map((model, i) => ({ uid: `item-${i}`, model }));

  // Providers currently in this combo — drives which Keys fieldsets to show.
  // Recomputed live as models are added/removed (accountDraft entries are created lazily).
  const providers = useMemo(
    () => [...new Set(models.map((m) => (m.includes("/") ? m.slice(0, m.indexOf("/")) : m)))],
    [models]
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = modelItems.findIndex((m) => m.uid === active.id);
      const newIndex = modelItems.findIndex((m) => m.uid === over.id);
      if (oldIndex !== -1 && newIndex !== -1) {
        setModels((prev) => arrayMove(prev, oldIndex, newIndex));
      }
    }
  };

  const fetchModalData = async () => {
    try {
      const aliasesRes = await fetch("/api/models/alias");
      if (!aliasesRes.ok) return;
      const aliasesData = await aliasesRes.json();
      setModelAliases(aliasesData.aliases || {});
    } catch (error) {
      console.error("Error fetching modal data:", error);
    }
  };

  useEffect(() => {
    if (isOpen) fetchModalData();
  }, [isOpen]);

  const validateName = (value) => {
    if (!value.trim()) {
      setNameError("Name is required");
      return false;
    }
    if (!VALID_NAME_REGEX.test(value)) {
      setNameError("Only letters, numbers, -, _ and . allowed");
      return false;
    }
    setNameError("");
    return true;
  };

  const handleNameChange = (e) => {
    const value = e.target.value;
    setName(value);
    if (value) validateName(value);
    else setNameError("");
  };

  // Functional updates — required so the select-all checkbox (which fires several
  // onSelect calls synchronously in one loop) accumulates correctly instead of each
  // call reading the same stale `models` closure and clobbering the previous one.
  const handleAddModel = (model) => {
    setModels((prev) => (prev.includes(model.value) ? prev : [...prev, model.value]));
  };

  const handleDeselectModel = (model) => {
    setModels((prev) => prev.filter((m) => m !== model.value));
  };

  const handleRemoveModel = (index) => {
    setModels(models.filter((_, i) => i !== index));
  };

  const handleMoveUp = (index) => {
    if (index === 0) return;
    const newModels = [...models];
    [newModels[index - 1], newModels[index]] = [newModels[index], newModels[index - 1]];
    setModels(newModels);
  };

  const handleMoveDown = (index) => {
    if (index === models.length - 1) return;
    const newModels = [...models];
    [newModels[index], newModels[index + 1]] = [newModels[index + 1], newModels[index]];
    setModels(newModels);
  };

  const handleSave = async () => {
    if (!validateName(name)) return;
    setSaving(true);
    await onSave({
      name: name.trim(),
      models,
      kind: comboKind || null,
      accountFilters: buildAccountFiltersPayload(providers, accountDraft, activeProviders),
    });
    setSaving(false);
  };

  const isEdit = !!combo;

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title={isEdit ? "Edit Combo" : "Create Combo"}
        size="xl"
        footer={
          <>
            <Button onClick={onClose} variant="ghost" fullWidth size="sm">
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              fullWidth
              size="sm"
              disabled={!name.trim() || !!nameError || saving}
            >
              {saving ? "Saving..." : isEdit ? "Save" : "Create"}
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-3">
          {/* Name */}
          <div>
            <Input
              label="Combo Name"
              value={name}
              onChange={handleNameChange}
              placeholder="my-combo"
              error={nameError}
            />
            <p className="text-[10px] text-text-muted mt-0.5">
              Only letters, numbers, -, _ and . allowed
            </p>
          </div>

          {/* Kind — locked after creation, since changing it would orphan the models below */}
          {isEdit ? (
            comboKind && (
              <p className="text-xs text-text-muted">
                Type: <span className="font-medium text-text-main">{comboKindLabel(comboKind)}</span>
              </p>
            )
          ) : (
            <div>
              <label className="text-sm font-medium mb-1.5 block">Combo Type</label>
              <select
                value={comboKind}
                onChange={(e) => { setComboKind(e.target.value); setModels([]); }}
                className="w-full py-2.5 px-3 text-sm text-text-main bg-surface-2 border border-transparent rounded-[10px] focus:outline-none focus:ring-2 focus:ring-brand-500/30"
              >
                {COMBO_KIND_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
              <p className="text-[10px] text-text-muted mt-0.5">
                What this combo groups. Can&apos;t be changed after creating.
              </p>
            </div>
          )}

          {/* Models */}
          <div>
            <label className="text-sm font-medium mb-1.5 block">Models</label>

            {models.length === 0 ? (
              <div className="text-center py-4 border border-dashed border-black/10 dark:border-white/10 rounded-lg bg-black/[0.01] dark:bg-white/[0.01]">
                <span className="material-symbols-outlined text-text-muted text-xl mb-1">layers</span>
                <p className="text-xs text-text-muted">No models added yet</p>
              </div>
            ) : (
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd} modifiers={[restrictToVerticalAxis, restrictToParentElement]}>
              <SortableContext items={modelItems.map((m) => m.uid)} strategy={verticalListSortingStrategy}>
                <div className="flex max-h-[55vh] min-w-0 flex-col gap-1 overflow-y-auto sm:max-h-[350px]">
                  {modelItems.map(({ uid, model }, index) => (
                    <ModelItem
                      key={uid}
                      id={uid}
                      index={index}
                      model={model}
                      isFirst={index === 0}
                      isLast={index === modelItems.length - 1}
                      onEdit={(newVal) => {
                        const updated = [...models];
                        updated[index] = newVal;
                        setModels(updated);
                      }}
                      onMoveUp={() => handleMoveUp(index)}
                      onMoveDown={() => handleMoveDown(index)}
                      onRemove={() => handleRemoveModel(index)}
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
            )}

            {/* Add Model button */}
            <button
              onClick={() => setShowModelSelect(true)}
              className="w-full mt-2 py-2 border border-dashed border-black/10 dark:border-white/10 rounded-lg text-xs text-primary font-medium hover:text-primary hover:border-primary/50 transition-colors flex items-center justify-center gap-1"
            >
              <span className="material-symbols-outlined text-[16px]">add</span>
              Add Model
            </button>
          </div>

          {/* Keys — per-provider account allow-list (LLM combos only) */}
          {!comboKind && (
            <div>
              <label className="text-sm font-medium mb-1.5 block">Keys</label>
              <p className="text-[10px] text-text-muted mb-2">
                Optional: restrict which keys each provider above may use. Leave a provider untouched to use all its keys.
              </p>
              {providers.length === 0 ? (
                <div className="text-center py-4 border border-dashed border-black/10 dark:border-white/10 rounded-lg bg-black/[0.01] dark:bg-white/[0.01]">
                  <p className="text-xs text-text-muted">Add a model first to configure keys</p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {providers.map((p) => (
                    <ProviderKeysField
                      key={p}
                      provider={p}
                      connections={activeProviders}
                      draft={accountDraft[p]}
                      onToggle={(kind, value) => toggleAccount(p, kind, value)}
                      onSetAll={() => setAllAccounts(p)}
                      comboUsage={keyComboUsage}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </Modal>

      {/* Model Select Modal */}
      {showModelSelect && (
        <ModelSelectModal
          isOpen={showModelSelect}
          onClose={() => setShowModelSelect(false)}
          onSelect={handleAddModel}
          onDeselect={handleDeselectModel}
          activeProviders={activeProviders}
          modelAliases={modelAliases}
          title="Add Model to Combo"
          kindFilter={comboKind || null}
          addedModelValues={models}
          closeOnSelect={false}
          showDoneButtons
        />
      )}
    </>
  );
}
