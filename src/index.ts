import { PowerFlowCard } from "./cards/power-flow/card";
import { registerCard } from "./ha/register";

registerCard("vitrine-power-flow-card", PowerFlowCard, {
  name: "Vitrine Power Flow",
  description: "Power flow between producers, grid, battery and consumers.",
  preview: true,
});
