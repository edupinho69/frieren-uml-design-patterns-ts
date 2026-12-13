import { Character } from "./Character.js";
export class Priest extends Character {
    faith;
    constructor(name, age, mana, strategy, terraNatal, faith) {
        super(name, age, mana, strategy, terraNatal);
        this.faith = faith;
    }
    heal(character) {
        console.log(character.name + "has " + character.mana + " mana.");
        character.mana += this.faith;
        console.log(character.name + "has " + character.mana + " mana after healing");
    }
}
//# sourceMappingURL=Priest.js.map