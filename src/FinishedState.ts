import type { Journey } from "./Journey.js";
import type { JourneyState } from "./JourneyState.js";

export class FinishedState implements JourneyState {
  public constructor(
    public duration: number) {}

  handleState(journey: Journey){
    journey.isActive = false;
    console.log("Journey ended. " + this.duration + " days of journey.");
  }
}