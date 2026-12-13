import { Character } from "./Character.js";
export class Mage extends Character {
    mageRank;
    mentor;
    grimoires = [];
    constructor(name, age, mana, strategy, terraNatal, mageRank, mentor) {
        super(name, age, mana, strategy, terraNatal);
        this.mageRank = mageRank;
        this.mentor = mentor;
    }
    addGrimoire(grimoire) {
        this.grimoires.push(grimoire);
        console.log(this.name + " found " + grimoire.title + ".");
    }
}
//# sourceMappingURL=Mage.js.map