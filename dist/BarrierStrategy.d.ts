import type { Character } from "./Character.js";
import type { CombatStrategy } from "./CombatStrategy.js";
export declare class BarrierStrategy implements CombatStrategy {
    durability: number;
    constructor(durability: number);
    attack(attacker: Character, target: Character): void;
}
//# sourceMappingURL=BarrierStrategy.d.ts.map