import { Character } from "./Character.js";
import type { CombatStrategy } from "./CombatStrategy.js";
import type { Territory } from "./Territory.js";


export class Warrior extends Character {
  public constructor(
    name: string, 
    age: number, 
    mana: number, 
    strategy: CombatStrategy, 
    terraNatal: Territory,
    public weapon: string, 
    public strength: number) 
    {
    super(name, age, mana, strategy, terraNatal);
  }
}