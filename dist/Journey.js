export class Journey {
    objective;
    yearsAfterHimmel;
    isActive;
    state;
    members = [];
    constructor(objective, yearsAfterHimmel, isActive, state) {
        this.objective = objective;
        this.yearsAfterHimmel = yearsAfterHimmel;
        this.isActive = isActive;
        this.state = state;
    }
    start() {
        console.log("Year after Himmel's death: " + this.yearsAfterHimmel + ".");
    }
    setState(state) {
        this.state = state;
    }
    update() {
        this.state.handleState(this);
    }
    addMember(member) {
        this.members.push(member);
        console.log(member.name + " added to the journey.");
    }
}
//# sourceMappingURL=Journey.js.map