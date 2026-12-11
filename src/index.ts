import { BarometerCard } from "./cards/barometer/card";
import { CompassCard } from "./cards/compass/card";
import { PowerFlowCard } from "./cards/power-flow/card";
import { SpotlightCard } from "./cards/spotlight/card";
import { WindCard } from "./cards/compass/wind-card";
import { registerCard } from "./ha/register";

registerCard("vitrine-barometer-card", BarometerCard);
registerCard("vitrine-compass-card", CompassCard);
registerCard("vitrine-power-flow-card", PowerFlowCard);
registerCard("vitrine-spotlight-card", SpotlightCard);
registerCard("vitrine-wind-card", WindCard);
