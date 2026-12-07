import { PowerFlowCard } from "./cards/power-flow/card";
import { PowerFlowCardEditor } from "./cards/power-flow/editor";
import { SpotlightCard } from "./cards/spotlight/card";
import { SpotlightCardEditor } from "./cards/spotlight/editor";
import { registerCard, registerElement } from "./ha/register";

registerElement("vitrine-power-flow-card-editor", PowerFlowCardEditor);
registerElement("vitrine-spotlight-card-editor", SpotlightCardEditor);

registerCard("vitrine-power-flow-card", PowerFlowCard, {
  name: "Vitrine Power Flow",
  description: "Power flow between producers, grid, battery and consumers.",
  preview: true,
});

registerCard("vitrine-spotlight-card", SpotlightCard, {
  name: "Vitrine Spotlight",
  description: "One sensor with its graph, plus related readings, colored by thresholds.",
  preview: true,
});
