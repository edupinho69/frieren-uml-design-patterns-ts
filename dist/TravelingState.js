export class TravelingState {
    speed;
    constructor(speed) {
        this.speed = speed;
    }
    handleState(journey) {
        journey.isActive = true;
        journey.yearsAfterHimmel += 1 * this.speed;
        console.log("Traveling state happened. " + "Year after Himmel's death: " + journey.yearsAfterHimmel + ".");
    }
}
//# sourceMappingURL=TravelingState.js.map