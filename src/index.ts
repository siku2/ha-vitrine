import { PowerFlowCard } from "./cards/power-flow/card";
import { SpotlightCard } from "./cards/spotlight/card";
import { registerCard } from "./ha/register";

registerCard("vitrine-power-flow-card", PowerFlowCard);
registerCard("vitrine-spotlight-card", SpotlightCard);
