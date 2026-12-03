// Pure combo-reconciliation logic for dead keys (no DB / no side effects, so it
// is unit-testable in isolation). See src/lib/deadKeys.js for the DB-backed wrapper.

const providerOf = (key) => (key.includes("/") ? key.slice(0, key.indexOf("/")) : key);
const isDead = (c) => !!c?.deadAt;
const groupOf = (c) => (typeof c?.group === "string" ? c.group.trim() : "");

// Given the full connection list and the current comboStrategies map, return a new
// comboStrategies with dead keys unassigned:
//   - dead ids removed from each entry's connectionIds;
//   - a group removed from an entry once no NON-dead connection of that entry's
//     provider carries the group;
//   - an entry that WAS restricted and becomes empty this way is left as an
//     explicit { groups: [], connectionIds: [], blocked: true } sentinel.
// Does not mutate the input. Returns { strategies, changed, combos }.
export function reconcileComboStrategies(connections, strategies) {
  const conns = Array.isArray(connections) ? connections : [];
  const deadIds = new Set(conns.filter(isDead).map((c) => c.id));
  const groupHasLiveMember = (provider, group) =>
    conns.some((c) => c.provider === provider && groupOf(c) === group && !isDead(c));

  const src = strategies && typeof strategies === "object" ? strategies : {};
  const out = {};
  let changed = false;
  const combos = [];

  for (const [comboName, strat] of Object.entries(src)) {
    const af = strat?.accountFilters;
    if (!af || typeof af !== "object") { out[comboName] = strat; continue; }

    const nextAf = {};
    let comboChanged = false;
    for (const [entryKey, filter] of Object.entries(af)) {
      if (!filter || typeof filter !== "object") { nextAf[entryKey] = filter; continue; }
      const provider = providerOf(entryKey);
      const origGroups = Array.isArray(filter.groups) ? filter.groups.filter(Boolean) : [];
      const origConnIds = Array.isArray(filter.connectionIds) ? filter.connectionIds.filter(Boolean) : [];
      const wasRestricted = origGroups.length > 0 || origConnIds.length > 0 || filter.blocked === true;

      const nextConnIds = origConnIds.filter((id) => !deadIds.has(id));
      const nextGroups = origGroups.filter((g) => groupHasLiveMember(provider, g));
      const nowEmpty = nextGroups.length === 0 && nextConnIds.length === 0;

      const next = nowEmpty && wasRestricted
        ? { groups: [], connectionIds: [], blocked: true }
        : { groups: nextGroups, connectionIds: nextConnIds };

      if (JSON.stringify(filter) !== JSON.stringify(next)) comboChanged = true;
      nextAf[entryKey] = next;
    }

    out[comboName] = comboChanged ? { ...strat, accountFilters: nextAf } : strat;
    if (comboChanged) { changed = true; combos.push(comboName); }
  }

  return { strategies: out, changed, combos };
}
