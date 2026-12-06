import type { HomeAssistant } from "./hass";

export interface EnergySource {
  type: string;
  stat_rate?: string;
  name?: string;
}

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

// The energy dashboard settings, or null if the request failed or the energy integration isn't set up.
export const fetchEnergyPrefs = async (hass: HomeAssistant): Promise<EnergyPrefs | null> => {
  try {
    return await hass.callWS<EnergyPrefs>({ type: "energy/get_prefs" });
  } catch {
    return null;
  }
};
