export interface Device {
  entity: string;
  name?: string;
  power: number;
}

// Picks up to `max` devices that draw at least `threshold` W and updates `shown` in place.
// A shown device stays until it drops below half the threshold, or until one that draws clearly more replaces it.
// This keeps the list from flickering.
export const selectConsumers = (
  all: Device[],
  shown: Set<string>,
  threshold: number,
  max: number,
): Device[] => {
  const byId = new Map(all.map((d) => [d.entity, d]));

  for (const id of shown) {
    const device = byId.get(id);
    if (!device || device.power < threshold / 2) shown.delete(id);
  }
  const weakestFirst = [...shown].sort(
    (a, b) => (byId.get(a)?.power ?? 0) - (byId.get(b)?.power ?? 0),
  );
  while (shown.size > max) shown.delete(weakestFirst.shift()!);

  const candidates = all
    .filter((d) => !shown.has(d.entity) && d.power >= threshold)
    .sort((a, b) => b.power - a.power);
  for (const d of candidates) {
    if (shown.size < max) {
      shown.add(d.entity);
      continue;
    }
    const weakest = [...shown]
      .map((id) => byId.get(id))
      .filter((w): w is Device => w !== undefined)
      .sort((a, b) => a.power - b.power)[0];
    if (weakest && d.power > weakest.power * 1.5 + 20) {
      shown.delete(weakest.entity);
      shown.add(d.entity);
    }
  }

  return all.filter((d) => shown.has(d.entity));
};
