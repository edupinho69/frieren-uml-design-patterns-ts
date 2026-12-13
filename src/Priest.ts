import { Character } from "./Character.js";
import type { CombatStrategy } from "./CombatStrategy.js";
import type { Territory } from "./Territory.js";

export class Priest extends Character {
  public constructor(
    name: string, 
    age: number, 
    mana: number, 
    strategy: CombatStrategy, 
    terraNatal: Territory,
    public faith: number) 
    {
    super(name, age, mana, strategy, terraNatal);
  }

  heal(character: Character){
    console.log(character.name + "has " + character.mana + " mana.");
    character.mana += this.faith;
    console.log(character.name + "has " + character.mana + " mana after healing.");
  }
}