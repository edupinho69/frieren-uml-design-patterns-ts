import { Character } from "./Character.js";
import type { CombatStrategy } from "./CombatStrategy.js";
import type { Territory } from "./Territory.js";
export declare class Warrior extends Character {
    weapon: string;
    strength: number;
    constructor(name: string, age: number, mana: number, strategy: CombatStrategy, terraNatal: Territory, weapon: string, strength: number);
}
//# sourceMappingURL=Warrior.d.ts.map