import type { Journey } from "./Journey.js";
import type { JourneyState } from "./JourneyState.js";
import type { Territory } from "./Territory.js";
export declare class RestingState implements JourneyState {
    territory: Territory;
    constructor(territory: Territory);
    handleState(journey: Journey): void;
}
//# sourceMappingURL=RestingState.d.ts.map