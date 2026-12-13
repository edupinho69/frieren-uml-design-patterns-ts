import type { Character } from "./Character.js";

export interface CombatStrategy {
  attack(attacker: Character, target: Character): void;
}