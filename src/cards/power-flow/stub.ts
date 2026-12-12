import { fetchEnergyPrefs } from "~/ha/energy";
import type { HassEntityState, HomeAssistant } from "~/ha/hass";
import type { PowerFlowConfig } from "./config";

type Stub = Omit<PowerFlowConfig, "type">;

const byClass = (hass: HomeAssistant, deviceClass: string): HassEntityState[] =>
  Object.values(hass.states).filter(
    (e): e is HassEntityState =>
      !!e && e.entity_id.startsWith("sensor.") && e.attributes.device_class === deviceClass,
  );

// The card picker preview. The energy dashboard is the best source. Without it, sensor names are a guess.
export const stubConfig = async (hass: HomeAssistant): Promise<Stub> => {
  const prefs = await fetchEnergyPrefs(hass);
  if (
    prefs?.energy_sources.some((s) => ["solar", "grid", "battery"].includes(s.type) && s.stat_rate)
  )
    return {};

  const power = byClass(hass, "power");
  const find = (pattern: RegExp) => power.find((e) => pattern.test(e.entity_id))?.entity_id;
  const stub: Stub = {};
  const grid = find(/grid/);
  const battery = find(/battery/);
  const soc = byClass(hass, "battery").find((e) => /battery/.test(e.entity_id))?.entity_id;
  const producers = power.filter((e) => /solar|pv|photovoltaic/.test(e.entity_id)).slice(0, 3);
  if (grid) stub.grid = grid;
  if (battery) stub.battery = battery;
  if (battery && soc) stub.battery_level = soc;
  if (producers.length > 0) stub.producers = producers.map((e) => ({ entity: e.entity_id }));
  return stub;
};
