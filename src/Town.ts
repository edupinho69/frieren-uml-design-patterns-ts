import { Territory } from "./Territory.js";


export class Town extends Territory {
  public constructor(
    name: string, 
    area: number, 
    public population: number, 
    public isDestroyed: boolean) 
    {
    super(name, area);
  }
}