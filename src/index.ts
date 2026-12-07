import { PowerFlowCard } from "./cards/power-flow/card";
import { PowerFlowCardEditor } from "./cards/power-flow/editor";
import { registerCard } from "./ha/register";

registerCard({
  type: "vitrine-power-flow-card",
  card: PowerFlowCard,
  editor: PowerFlowCardEditor,
  strings: "power_flow",
  preview: true,
});
