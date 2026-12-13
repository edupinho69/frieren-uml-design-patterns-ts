import { Territory } from "./Territory.js";
export class Region extends Territory {
    dangerLevel;
    temperature;
    constructor(name, area, dangerLevel, temperature) {
        super(name, area);
        this.dangerLevel = dangerLevel;
        this.temperature = temperature;
    }
}
//# sourceMappingURL=Region.js.map