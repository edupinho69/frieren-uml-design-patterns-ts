import type { Journey } from "./Journey.js";
import type { JourneyState } from "./JourneyState.js";


export class TravelingState implements JourneyState {
  public constructor(
    public speed: number) {}

  handleState(journey: Journey): void {
    journey.isActive = true;
    journey.yearsAfterHimmel += 1*this.speed;
    console.log("Traveling state happened. " + "Year after Himmel's death: " + journey.yearsAfterHimmel + ".");
  }
}