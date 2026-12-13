import { Town } from "./Town.js";
export class RestingState {
    territory;
    constructor(territory) {
        this.territory = territory;
    }
    handleState(journey) {
        journey.isActive = true;
        console.log("Resting state happened. " + this.territory.name + " is the resting town. ");
    }
}
//# sourceMappingURL=RestingState.js.map