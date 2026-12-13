import { HaError, callWS } from "./ws";
import type { HomeAssistant } from "./hass";

// `stat_rate` is a power sensor. HA's signs: grid is positive for import, battery is positive for discharge.
interface PowerSource<T extends string> {
  type: T;
  stat_rate?: string;
  name?: string;
}

interface BatterySource extends PowerSource<"battery"> {
  stat_soc?: string;
  // Usable capacity in kWh, or a sensor with it.
  capacity?: number;
  entity_capacity?: string;
}

export type EnergySource =
  | PowerSource<"solar">
  | PowerSource<"grid">
  | PowerSource<"home">
  | PowerSource<"gas">
  | PowerSource<"water">
  | BatterySource;

export interface DeviceConsumption {
  stat_rate?: string;
  name?: string;
  // Set when the device is part of another device.
  included_in_stat?: string;
}

export interface EnergyPrefs {
  energy_sources: EnergySource[];
  device_consumption: DeviceConsumption[];
}

export const sourcesOf = <T extends EnergySource["type"]>(
  prefs: EnergyPrefs | undefined,
  type: T,
): Extract<EnergySource, { type: T }>[] =>
  (prefs?.energy_sources ?? []).filter(
    (s): s is Extract<EnergySource, { type: T }> => s.type === type,
  );

// The energy dashboard settings, empty if it isn't set up, or null if the request failed.
export const fetchEnergyPrefs = async (hass: HomeAssistant): Promise<EnergyPrefs | null> => {
  try {
    return await callWS<EnergyPrefs>(hass, { type: "energy/get_prefs" });
  } catch (err) {
    if (err instanceof HaError && err.code === "not_found")
      return { energy_sources: [], device_consumption: [] };
    return null;
  }
};
