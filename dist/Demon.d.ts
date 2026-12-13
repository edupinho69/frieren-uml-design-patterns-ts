import { Character } from "./Character.js";
import type { CombatStrategy } from "./CombatStrategy.js";
import type { Territory } from "./Territory.js";
export declare class Demon extends Character {
    demonRank: string;
    peopleKilled: number;
    constructor(name: string, age: number, mana: number, strategy: CombatStrategy, terraNatal: Territory, demonRank: string, peopleKilled: number);
}
//# sourceMappingURL=Demon.d.ts.map