import type { Character } from "./Character.js";
import type { CombatStrategy } from "./CombatStrategy.js";

export class BarrierStrategy implements CombatStrategy {
  public constructor(
    public durability: number) {}

  attack(attacker: Character, target: Character){
    if (this.durability <= 0) {
      return;
    }
    console.log("Barrier has " + this.durability + " before attack.");
    this.durability -= 1;
    console.log("Barrier has " + this.durability + " after attack.");
    }
}