import { BarometerCard } from "./cards/barometer/card";
import { CameraCard } from "./cards/camera/card";
import { CameraWallCard } from "./cards/camera-wall/card";
import { CompassCard } from "./cards/compass/card";
import { PowerFlowCard } from "./cards/power-flow/card";
import { SpotlightCard } from "./cards/spotlight/card";
import { patchMoreInfo } from "./ha/more-info";
import { registerCard } from "./ha/register";

registerCard("vitrine-barometer-card", BarometerCard);
registerCard("vitrine-camera-card", CameraCard);
registerCard("vitrine-camera-wall-card", CameraWallCard);
registerCard("vitrine-compass-card", CompassCard);
registerCard("vitrine-power-flow-card", PowerFlowCard);
registerCard("vitrine-spotlight-card", SpotlightCard);

patchMoreInfo();
