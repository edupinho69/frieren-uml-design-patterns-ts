import { Character } from "./Character.js";
import type { CombatStrategy } from "./CombatStrategy.js";
import type { Grimoire } from "./Grimoire.js";
import type { Territory } from "./Territory.js";


export class Mage extends Character {
  public grimoires: Grimoire[] = [];

  public constructor(
    name: string, 
    age: number, 
    mana: number, 
    strategy: CombatStrategy, 
    terraNatal: Territory,
    public mageRank: string, 
    public mentor: Mage | null) 
    {
    super(name, age, mana, strategy, terraNatal);
  }

  addGrimoire(grimoire: Grimoire){
    this.grimoires.push(grimoire);
    console.log(this.name + " found " + grimoire.title + ".");
  }
}