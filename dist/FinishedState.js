export class FinishedState {
    duration;
    constructor(duration) {
        this.duration = duration;
    }
    handleState(journey) {
        journey.isActive = false;
        console.log("Journey ended. " + this.duration + " days of journey");
    }
}
//# sourceMappingURL=FinishedState.js.map