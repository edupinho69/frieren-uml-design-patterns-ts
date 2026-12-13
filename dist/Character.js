export class Character {
    name;
    age;
    mana;
    strategy;
    terraNatal;
    artifacts = [];
    spells = [];
    constructor(name, age, mana, strategy, terraNatal) {
        this.name = name;
        this.age = age;
        this.mana = mana;
        this.strategy = strategy;
        this.terraNatal = terraNatal;
    }
    attack(target) {
        this.strategy.attack(this, target);
    }
    addArtifact(artifact) {
        this.artifacts.push(artifact);
        console.log(this.name + " received " + artifact.name + ".");
    }
    addSpell(spell) {
        this.spells.push(spell);
        console.log(this.name + " learned " + spell.name + ".");
    }
}
//# sourceMappingURL=Character.js.map