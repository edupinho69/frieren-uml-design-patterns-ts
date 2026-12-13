import type { Journey } from "./Journey.js";
import type { JourneyState } from "./JourneyState.js";
export declare class FinishedState implements JourneyState {
    duration: number;
    constructor(duration: number);
    handleState(journey: Journey): void;
}
//# sourceMappingURL=FinishedState.d.ts.map