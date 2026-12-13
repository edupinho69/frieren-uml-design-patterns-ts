import { Artifact } from "./Artifact.js";
import { BarrierStrategy } from "./BarrierStrategy.js";
import { DefensiveSpell } from "./DefensiveSpell.js";
import { Demon } from "./Demon.js";
import { FinishedState } from "./FinishedState.js";
import { Grimoire } from "./Grimoire.js";
import { Journey } from "./Journey.js";
import { Mage } from "./Mage.js";
import { OffensiveSpell } from "./OffensiveSpell.js";
import { Priest } from "./Priest.js";
import { Region } from "./Region.js";
import { RestingState } from "./RestingState.js";
import { Town } from "./Town.js";
import { TravelingState } from "./TravelingState.js";
import { Warrior } from "./Warrior.js";
import { ZoltraakStrategy } from "./ZoltraakStrategy.js";

let a1 = new Artifact("Scales of Obedience", "Rare", false);

let s1 = new OffensiveSpell("Vollzanbel", "Fire Wave that burns everything in its way", 20, 5);
let s2 = new DefensiveSpell("Basic Defense Magic", "Hexagonal barrier that protect the user from other spells", 15);

let t1 = new Town("Weise", 1000, 0, true);

let r1 = new Region("Klee", 1000, 2, 27);

let z1 = new ZoltraakStrategy(10000);

let b1 = new BarrierStrategy(15);

let g1 = new Grimoire("Great Mage Flamme's Grimoire", "Flamme", s1);

let m1 = new Mage("Flamme", 2000, 20000, z1, t1, "Doesn't have class", null);

let m2 = new Mage("Frieren", 1000, 15000, z1, t1, "First Class Mage", m1);

let w1 = new Warrior("Stark", 19, 100, z1, r1, "Axe", 100);

let d1 = new Demon("Aura", 500, 10000, z1, t1, "Seven Sages of Destruction", 7000);

let p1 = new Priest("Heiter", 50, 200, b1, t1, 100);

let jt1 = new TravelingState(10);

let j1 = new Journey("Exterminate the demons", 29, true, jt1);

j1.addMember(m2);
j1.addMember(w1);
j1.addMember(p1);

j1.start();

j1.update();

m2.addGrimoire(g1);
m2.addSpell(s2);

m2.attack(d1);

m2.addArtifact(a1);

j1.state = new RestingState(t1);

j1.update();

j1.state = new FinishedState(12540);

j1.update();

