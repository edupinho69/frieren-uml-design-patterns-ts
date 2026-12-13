import type { Journey } from "./Journey.js";
import type { JourneyState } from "./JourneyState.js";
export declare class TravelingState implements JourneyState {
    speed: number;
    constructor(speed: number);
    handleState(journey: Journey): void;
}
//# sourceMappingURL=TravelingState.d.ts.map