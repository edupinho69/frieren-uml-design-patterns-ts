import { Character } from "./Character.js";
export class Demon extends Character {
    demonRank;
    peopleKilled;
    constructor(name, age, mana, strategy, terraNatal, demonRank, peopleKilled) {
        super(name, age, mana, strategy, terraNatal);
        this.demonRank = demonRank;
        this.peopleKilled = peopleKilled;
    }
}
//# sourceMappingURL=Demon.js.map