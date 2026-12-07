import { PowerFlowCard } from "./cards/power-flow/card";
import { registerCard } from "./ha/register";

registerCard("vitrine-power-flow-card", PowerFlowCard);
