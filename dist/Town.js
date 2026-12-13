import { Territory } from "./Territory.js";
export class Town extends Territory {
    population;
    isDestroyed;
    constructor(name, area, population, isDestroyed) {
        super(name, area);
        this.population = population;
        this.isDestroyed = isDestroyed;
    }
}
//# sourceMappingURL=Town.js.map