import { Spell } from "./Spell.js";


export class OffensiveSpell extends Spell {
  public constructor(
    name: string, 
    effect: string, 
    public damage: number, 
    public range: number) 
    {
    super(name, effect);
  }
}