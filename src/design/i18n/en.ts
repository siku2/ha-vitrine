import type { Lists } from "./list";

// The config option that a message is about.
interface Option {
  option: string;
}

export const en = {
  "card.power-flow.name": "Vitrine Power Flow",
  "card.power-flow.description": "Power flow between producers, grid, battery and consumers.",
  grid: "Grid",
  battery: "Battery",
  house: "House",
  other: "Other",
  autarky: "Autarky",
  production: "Production",
  charging: "Charging",
  discharging: "Discharging",
  importing: "Importing",
  exporting: "Exporting",
  consumption: "Consumption",
  "editor.producers": "Producers",
  "editor.producers_helper": "Default: solar from the energy dashboard.",
  "editor.entity": "Power sensor",
  "editor.name": "Name",
  "editor.icon": "Icon",
  "editor.color": "Color",
  "editor.grid": "Grid power",
  "editor.grid_helper": "Positive for import. Default: energy dashboard.",
  "editor.battery": "Battery power",
  "editor.battery_helper": "Positive for charging. Default: energy dashboard.",
  "editor.battery_soc": "Battery charge",
  "editor.battery_soc_helper": "Default: energy dashboard.",
  "editor.house": "Home power",
  "editor.house_helper": "Default: energy dashboard, or calculated from the other sensors.",
  "editor.autarky": "Autarky sensor",
  "editor.autarky_helper": "Default: calculated.",
  "editor.display": "Display",
  "editor.lines": "Lines",
  "editor.lines_curved": "Curved",
  "editor.lines_busbar": "Busbar",
  "editor.max_consumers": "Devices",
  "editor.max_consumers_helper": "Number of devices from the energy dashboard. The rest is shown as one tile.",
  "editor.threshold": "Threshold",
  "editor.threshold_helper": "Lines below this power show no dots.",
  "editor.colors": "Colors",
  "editor.color_solar": "Solar",
  "editor.color_grid": "Grid",
  "editor.color_battery": "Battery",
  "editor.color_consumer": "Consumers",
  "config.invalid": "Invalid configuration",
  "config.string": ({ option }: Option) => `${option} must be text`,
  "config.number": ({ option }: Option) => `${option} must be a number`,
  "config.list": ({ option }: Option) => `${option} must be a list`,
  "config.mapping": ({ option }: Option) => `${option} must be a mapping`,
  "config.required": ({ option }: Option) => `${option} is required`,
  "config.unknown": ({ option }: Option) => `${option} is not a known option`,
  "config.one_of": ({ option, options }: Option & { options: readonly string[] }, { or }: Lists) =>
    `${option} must be ${or(options)}`,
};

// Every other language must define exactly these keys. `tsc` reports missing or unknown ones.
export type Strings = typeof en;
