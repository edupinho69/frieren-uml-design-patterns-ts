export class BarrierStrategy {
    durability;
    constructor(durability) {
        this.durability = durability;
    }
    attack(attacker, target) {
        if (this.durability <= 0) {
            return;
        }
        console.log("Barrier has " + this.durability + " before attack");
        this.durability -= 1;
        console.log("Barrier has " + this.durability + " after attack");
    }
}
//# sourceMappingURL=BarrierStrategy.js.map