import { Character } from "./Character.js";
import type { CombatStrategy } from "./CombatStrategy.js";
import type { Grimoire } from "./Grimoire.js";
import type { Territory } from "./Territory.js";
export declare class Mage extends Character {
    mageRank: string;
    mentor: Mage | null;
    grimoires: Grimoire[];
    constructor(name: string, age: number, mana: number, strategy: CombatStrategy, terraNatal: Territory, mageRank: string, mentor: Mage | null);
    addGrimoire(grimoire: Grimoire): void;
}
//# sourceMappingURL=Mage.d.ts.map