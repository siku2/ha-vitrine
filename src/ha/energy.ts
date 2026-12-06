import type { HomeAssistant } from "./hass";

// `stat_rate` is a power sensor. HA's signs: grid is positive for import, battery is positive for discharge.
interface PowerSource<T extends string> {
  type: T;
  stat_rate?: string;
  name?: string;
}

interface BatterySource extends PowerSource<"battery"> {
  stat_soc?: string;
  // Usable capacity in kWh.
  capacity?: number;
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
  (prefs?.energy_sources ?? []).filter((s): s is Extract<EnergySource, { type: T }> => s.type === type);

// The energy dashboard settings, or null if the request failed or the energy integration isn't set up.
export const fetchEnergyPrefs = async (hass: HomeAssistant): Promise<EnergyPrefs | null> => {
  try {
    return await hass.callWS<EnergyPrefs>({ type: "energy/get_prefs" });
  } catch {
    return null;
  }
};
