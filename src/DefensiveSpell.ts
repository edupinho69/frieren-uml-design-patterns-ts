import { Spell } from "./Spell.js";

export class DefensiveSpell extends Spell {
  public constructor(
    name: string, 
    effect: string, 
    public defense: number) 
    {
    super(name, effect);
  }
}