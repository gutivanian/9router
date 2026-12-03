import { NextResponse } from "next/server";
import { getProviderConnections } from "@/lib/db/index.js";
import { markConnectionsDead, reviveConnection, unassignDeadFromCombos } from "@/lib/deadKeys.js";

// POST /api/connections/dead
//   { ids: ["connId", ...] }            → mark those connections dead + unassign from combos
//   { keys: ["AIza...", ...] }          → resolve by API key string, then mark dead
//   { ids|keys, revive: true }          → clear dead flag + reactivate (no combo re-add)
//   { reconcile: true }                 → just re-run the combo unassigner against current dead keys
//
// Marking dead sets `deadAt` + `isActive=0` so the router never selects the key,
// drops it from every combo's individual (connectionIds) assignment, and drops a
// group from a combo once all of that group's keys are dead — leaving an emptied
// restriction explicitly blocked (combo resolves to no key) rather than "all keys".
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (body?.reconcile === true) {
    const res = await unassignDeadFromCombos();
    return NextResponse.json({ ok: true, ...res });
  }

  const ids = Array.isArray(body?.ids) ? body.ids.filter(Boolean) : [];
  const keys = Array.isArray(body?.keys) ? body.keys.filter(Boolean) : [];
  if (ids.length === 0 && keys.length === 0) {
    return NextResponse.json({ error: "Provide ids[] or keys[]" }, { status: 400 });
  }

  // Resolve API-key strings to connection ids.
  let resolvedIds = [...ids];
  let unmatchedKeys = [];
  if (keys.length) {
    const conns = await getProviderConnections();
    const keySet = new Set(keys.map((k) => String(k).trim()));
    const byKey = new Map();
    for (const c of conns) {
      const k = typeof c.apiKey === "string" ? c.apiKey.trim() : "";
      if (k && keySet.has(k)) byKey.set(k, c.id);
    }
    for (const k of keySet) {
      if (byKey.has(k)) resolvedIds.push(byKey.get(k));
      else unmatchedKeys.push(k.length > 12 ? `${k.slice(0, 6)}…${k.slice(-4)}` : k);
    }
  }
  resolvedIds = [...new Set(resolvedIds)];

  if (resolvedIds.length === 0) {
    return NextResponse.json({ error: "No matching connections", unmatchedKeys }, { status: 404 });
  }

  if (body?.revive === true) {
    let revived = 0;
    for (const id of resolvedIds) {
      const r = await reviveConnection(id);
      if (r) revived++;
    }
    return NextResponse.json({ ok: true, revived, unmatchedKeys });
  }

  const res = await markConnectionsDead(resolvedIds);
  return NextResponse.json({ ok: true, ...res, unmatchedKeys });
}
