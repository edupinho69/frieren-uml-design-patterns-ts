import type { Character } from "./Character.js";
import type { JourneyState } from "./JourneyState.js";
export declare class Journey {
    objective: string;
    yearsAfterHimmel: number;
    isActive: boolean;
    state: JourneyState;
    members: Character[];
    constructor(objective: string, yearsAfterHimmel: number, isActive: boolean, state: JourneyState);
    start(): void;
    setState(state: JourneyState): void;
    update(): void;
    addMember(member: Character): void;
}
//# sourceMappingURL=Journey.d.ts.map