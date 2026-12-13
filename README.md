# Frieren: Beyond Journey's End — UML & Design Patterns in TypeScript

A Medieval Fantasy Object-Oriented Programming (OOP) project inspired by the anime/manga **Frieren: Beyond Journey's End** (*Sousou no Frieren*). Developed for an Object-Oriented Analysis and Design course at **UNIFEI**, this project models a 20-class UML diagram in **Dia** and implements it in **TypeScript** using two behavioral Design Patterns (**Strategy** and **State**).

---

## Project Architecture & Design Patterns

The system models characters, magic spells, grimoires, artifacts, territories, and the hero party's journey toward Aureole, structured into **20 classes and interfaces** written in English:

### 1. Behavioral Design Patterns
* **Strategy Pattern (`CombatStrategy`)**: Allows characters to dynamically switch combat styles at runtime.
  * `CombatStrategy` *(Interface)*
  * `ZoltraakStrategy` *(Concrete Strategy)*
  * `BarrierStrategy` *(Concrete Strategy)*
* **State Pattern (`JourneyState`)**: Encapsulates the lifecycle and behavior of a `Journey` as its state changes over time.
  * `JourneyState` *(Interface)*
  * `TravelingState` *(Concrete State)*
  * `RestingState` *(Concrete State)*
  * `FinishedState` *(Concrete State)*

### 2. Domain Entities (20 Total Entities)
* **Characters Hierarchy:** `Character` *(Abstract)*, `Mage`, `Warrior`, `Priest`, `Demon`
* **Magic & Relics:** `Spell` *(Abstract)*, `OffensiveSpell`, `DefensiveSpell`, `Grimoire`, `Artifact`
* **World & Territories:** `Territory` *(Abstract)*, `Town`, `Region`
* **Core Management:** `Journey`