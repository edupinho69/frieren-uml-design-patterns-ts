import type { Character } from "./Character.js";
import type { JourneyState } from "./JourneyState.js";


export class Journey {
  public members: Character[] = [];

  public constructor(
    public objective: string, 
    public yearsAfterHimmel: number,
    public isActive: boolean, 
    public _state: JourneyState) {}

  start(){
    console.log("Year after Himmel's death: " + this.yearsAfterHimmel + ".");
  }

  set state(state: JourneyState){
    this.state = state;
  }

  update(){
    this.state.handleState(this);
  }

  addMember(member: Character){
    this.members.push(member);
    console.log(member.name + " added to the journey.");
  }
}