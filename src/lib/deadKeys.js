// Dead-key handling.
//
// A "dead" provider connection is one that failed its health test (e.g. the
// external key tester marked it as 10× consecutive failures). Marking a key dead:
//   1. sets `deadAt` (ISO) on the connection and forces `isActive = 0`, so the
//      router never selects it (getProviderCredentials fetches isActive:true only);
//   2. unassigns it from every combo's account filter —
//        - an individually-assigned key (`connectionIds`) is dropped;
//        - a group is dropped from a combo once ALL of that group's keys (for the
//          entry's provider) are dead;
//        - if a combo's restriction for a provider becomes empty THIS way, it is
//          left as an explicit `{ groups: [], connectionIds: [], blocked: true }`
//          sentinel so the combo resolves to NO key (routing returns no account),
//          instead of silently reverting to "all keys".
//
// Reviving a key (`reviveConnection`) clears `deadAt` and reactivates it, but does
// NOT re-add it to any combo — reassignment is a deliberate user action.

import {
  getProviderConnections,
  updateProviderConnection,
  getSettings,
  updateSettings,
} from "@/lib/db/index.js";
import { reconcileComboStrategies } from "@/lib/deadKeysCore.js";

// Recompute every combo's accountFilters against the current set of dead keys and
// persist the result. Returns a summary of what changed. Safe to call repeatedly.
export async function unassignDeadFromCombos() {
  const conns = await getProviderConnections(); // all, including inactive/dead
  const settings = await getSettings();
  const { strategies, changed, combos } = reconcileComboStrategies(conns, settings.comboStrategies || {});
  if (changed) await updateSettings({ comboStrategies: strategies });
  return { changed, combos, deadCount: conns.filter((c) => c.deadAt).length };
}

// Mark one or more connections dead (idempotent), then reconcile combos.
export async function markConnectionsDead(ids) {
  const list = Array.isArray(ids) ? ids : [ids];
  const now = new Date().toISOString();
  let marked = 0;
  for (const id of list) {
    const res = await updateProviderConnection(id, { isActive: false, deadAt: now });
    if (res) marked++;
  }
  const unassign = await unassignDeadFromCombos();
  return { marked, ...unassign };
}

// Clear the dead flag and reactivate. Does NOT re-add to any combo.
export async function reviveConnection(id) {
  return updateProviderConnection(id, { isActive: true, deadAt: null });
}
