import type { Journey } from "./Journey.js";
import type { JourneyState } from "./JourneyState.js";
import type { Territory } from "./Territory.js";
import { Town } from "./Town.js";

export class RestingState implements JourneyState {
  public constructor(
    public territory: Territory) {}

  handleState(journey: Journey){
    journey.isActive = true;
    console.log("Resting state happened. " + this.territory.name + " is the resting town. ");
  }
}