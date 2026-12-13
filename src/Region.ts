import { Territory } from "./Territory.js";


export class Region extends Territory {
  public constructor(
    name: string, 
    area: number, 
    public dangerLevel: number, 
    public temperature: number) 
    {
    super(name, area);
  }
}