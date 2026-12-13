import { Spell } from "./Spell.js";
export class OffensiveSpell extends Spell {
    damage;
    range;
    constructor(name, effect, damage, range) {
        super(name, effect);
        this.damage = damage;
        this.range = range;
    }
}
//# sourceMappingURL=OffensiveSpell.js.map