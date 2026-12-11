import { CompassCard } from "./card";
import type { ConfigForm } from "~/ha/form";
import type { HomeAssistant } from "~/ha/hass";
import { type WindConfig, parseConfig } from "./wind-config";
import { windForm } from "./wind-form";
import { stubConfig } from "./wind-stub";

// A compass with only the wind, and a visual editor for it.
export class WindCard extends CompassCard {
  static getConfigForm(): ConfigForm {
    return windForm();
  }

  static getStubConfig(hass: HomeAssistant): Omit<WindConfig, "type"> {
    return stubConfig(hass);
  }

  setConfig(config: unknown): void {
    const { type, title, image, image_rotation, ...wind } = parseConfig(config);
    this.apply({
      type,
      ...(title === undefined ? {} : { title }),
      ...(image === undefined ? {} : { image }),
      ...(image_rotation === undefined ? {} : { image_rotation }),
      layers: [{ type: "wind", ...wind }],
    });
  }
}
