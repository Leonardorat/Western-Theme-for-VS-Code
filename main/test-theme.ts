
//import { readFileSync } from "node:fs";

interface Gunslinger {
  name: string;
  level: number;
  alive: boolean;
  weapons: string[];
}

type MissionStatus = "active" | "completed" | "failed";

enum Weather {
  Sunny = "sunny",
  Stormy = "stormy",
  Foggy = "foggy"
}

const MAX_HEALTH: number = 100;
const DAMAGE_MULTIPLIER = 1.75;
const isNight = false;

// Welcome to the Wild West!
/*
 * Western Theme
 * Syntax Highlighting Test
 */

class Outlaw implements Gunslinger {
  public name: string;
  public level: number = 1;
  public alive: boolean = true;
  public weapons: string[] = ["Revolver", "Rifle"];

  private health: number = MAX_HEALTH;

  constructor(name: string, level: number) {
    this.name = name;
    this.level = level;
  }

  public takeDamage(amount: number): void {
    const damage = amount * DAMAGE_MULTIPLIER;
    this.health = Math.max(0, this.health - damage);

    if (this.health <= 0) {
      this.alive = false;
      console.warn(`${this.name} has been defeated!`);
    } else {
      console.log(`Health: ${this.health}`);
    }
  }

  public getStatus(): string {
    return this.alive ? "Alive" : "Defeated";
  }
}


const arthur = new Outlaw("Arthur Morgan", 25);

const inventory = {
  money: 1250.50,
  ammo: 48,
  items: ["Coffee", "Map", "Gold"],
  wanted: true,
  location: null
};

const rewards: number[] = [50, 100, 250, 500];

const doubleReward = (value: number): number => {
  return value * 2;
};

for (const reward of rewards) {
  if (reward >= 250 && !isNight) {
    console.log(`High reward: $${reward}`);
  } else {
    console.log("Regular reward");
  }
}

arthur.takeDamage(15);
console.log(arthur.getStatus());
console.log(doubleReward(100));


