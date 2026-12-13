import type { Journey } from "./Journey.js";


export interface JourneyState {
  handleState(journey: Journey): void;
}