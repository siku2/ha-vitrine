import { type ConfigForm, configForm } from "~/ha/form";
import { localize as t } from "~/i18n";
import { parseConfig } from "./config";

// HA's form can't edit a list of different layers. HA shows the code editor when the check fails.
export const compassForm = (): ConfigForm =>
  configForm([], (config) => {
    parseConfig(config);
    throw new Error(t("config.layers_code"));
  });
