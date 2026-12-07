import { PowerFlowCard } from "./cards/power-flow/card";
import { PowerFlowCardEditor } from "./cards/power-flow/editor";
import { SpotlightCard } from "./cards/spotlight/card";
import { SpotlightCardEditor } from "./cards/spotlight/editor";
import { registerCard } from "./ha/register";

registerCard({
  type: "vitrine-power-flow-card",
  card: PowerFlowCard,
  editor: PowerFlowCardEditor,
  strings: "power_flow",
  preview: true,
});

registerCard({
  type: "vitrine-spotlight-card",
  card: SpotlightCard,
  editor: SpotlightCardEditor,
  strings: "spotlight",
  preview: true,
});
