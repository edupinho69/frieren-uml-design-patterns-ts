import type { Artifact } from "./Artifact.js";
import type { CombatStrategy } from "./CombatStrategy.js";
import type { Spell } from "./Spell.js";
import type { Territory } from "./Territory.js";
export declare abstract class Character {
    name: string;
    age: number;
    mana: number;
    strategy: CombatStrategy;
    terraNatal: Territory;
    artifacts: Artifact[];
    spells: Spell[];
    constructor(name: string, age: number, mana: number, strategy: CombatStrategy, terraNatal: Territory);
    attack(target: Character): void;
    addArtifact(artifact: Artifact): void;
    addSpell(spell: Spell): void;
}
//# sourceMappingURL=Character.d.ts.map