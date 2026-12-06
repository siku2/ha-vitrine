import { PowerFlowCard } from "./cards/power-flow/card";
import { PowerFlowCardEditor } from "./cards/power-flow/editor";
import { registerCard, registerElement } from "./ha/register";

registerElement("vitrine-power-flow-card-editor", PowerFlowCardEditor);

registerCard("vitrine-power-flow-card", PowerFlowCard, {
  name: "Vitrine Power Flow",
  description: "Power flow between producers, grid, battery and consumers.",
  preview: true,
});
