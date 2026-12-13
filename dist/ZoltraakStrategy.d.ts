import type { Character } from "./Character.js";
import type { CombatStrategy } from "./CombatStrategy.js";
export declare class ZoltraakStrategy implements CombatStrategy {
    manaCost: number;
    constructor(manaCost: number);
    attack(attacker: Character, target: Character): void;
}
//# sourceMappingURL=ZoltraakStrategy.d.ts.map