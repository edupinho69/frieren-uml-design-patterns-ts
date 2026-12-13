import type { Artifact } from "./Artifact.js";
import type { CombatStrategy } from "./CombatStrategy.js";
import type { Spell } from "./Spell.js";
import type { Territory } from "./Territory.js";

export abstract class Character {
  public artifacts: Artifact[] = [];
  public spells: Spell[] = [];

  public constructor(
    public name: string,
    public age: number,
    public mana: number,
    public strategy: CombatStrategy,
    public terraNatal: Territory
  ) {}

  attack(target: Character): void {
    this.strategy.attack(this, target);
  }

  addArtifact(artifact: Artifact): void {
    this.artifacts.push(artifact);
    console.log(this.name + " received " + artifact.name + ".");
  }

  addSpell(spell: Spell): void {
    this.spells.push(spell);
    console.log(this.name + " learned " + spell.name + ".");
  }
}