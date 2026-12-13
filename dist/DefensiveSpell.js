import { Spell } from "./Spell.js";
export class DefensiveSpell extends Spell {
    defense;
    constructor(name, effect, defense) {
        super(name, effect);
        this.defense = defense;
    }
}
//# sourceMappingURL=DefensiveSpell.js.map