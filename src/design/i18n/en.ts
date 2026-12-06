export const en = {
  grid: "Grid",
  battery: "Battery",
  house: "House",
  other: "Other",
  autarky: "Autarky",
  production: "Production",
  consumption: "Consumption",
  unavailable: "Unavailable",
};

// Every other language must define exactly these keys. `tsc` reports missing or unknown ones.
export type Strings = typeof en;
