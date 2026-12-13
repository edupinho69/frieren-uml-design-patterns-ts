import { Character } from "./Character.js";
export class Warrior extends Character {
    weapon;
    strength;
    constructor(name, age, mana, strategy, terraNatal, weapon, strength) {
        super(name, age, mana, strategy, terraNatal);
        this.weapon = weapon;
        this.strength = strength;
    }
}
//# sourceMappingURL=Warrior.js.map