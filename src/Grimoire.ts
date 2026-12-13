import type { Spell } from "./Spell.js";


export class Grimoire {
  public constructor(
    public title: string, 
    public author: string, 
    public spell: Spell) {}
}