import type { Character } from "./Character.js";
import type { CombatStrategy } from "./CombatStrategy.js";


export class ZoltraakStrategy implements CombatStrategy {
  public constructor(
    public manaCost: number) {}

  attack(attacker: Character, target: Character){
    if (attacker.mana < this.manaCost) {
      return;
    }
    console.log(attacker.name + " has " + attacker.mana + " of mana before attack.");
    console.log(target.name + " has " + target.mana + " of mana before attack.");
    attacker.mana -= this.manaCost;
    target.mana = Math.max(0, target.mana - 2*this.manaCost);
    console.log(attacker.name + " has " + attacker.mana + " of mana after attack.");
    console.log(target.name + " has " + target.mana + " of mana after attack.");
  }
}