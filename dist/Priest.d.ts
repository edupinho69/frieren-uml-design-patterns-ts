import { Character } from "./Character.js";
import type { CombatStrategy } from "./CombatStrategy.js";
import type { Territory } from "./Territory.js";
export declare class Priest extends Character {
    faith: number;
    constructor(name: string, age: number, mana: number, strategy: CombatStrategy, terraNatal: Territory, faith: number);
    heal(character: Character): void;
}
//# sourceMappingURL=Priest.d.ts.map