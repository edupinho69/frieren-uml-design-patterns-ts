import { Character } from "./Character.js";
import type { CombatStrategy } from "./CombatStrategy.js";
import type { Territory } from "./Territory.js";

export class Demon extends Character {
  public constructor(
    name: string, 
    age: number, 
    mana: number, 
    strategy: CombatStrategy, 
    terraNatal: Territory,
    public demonRank: string, 
    public peopleKilled: number)
    {
    super(name, age, mana, strategy, terraNatal);
  }
}