class Product {

    constructor(

        public id: number,
        public name: string,
        public price: number,
        public quantity: number

    ) { }

}

class Hero {

    name: string;
    hp: number;
    inventory: Product[];

    constructor(name: string, hp: number) {

        this.name = name;
        this.hp = hp;
        this.inventory = [];

    }

    addItem(item: Product): void {

        this.inventory.push(item);

    }

    useItem(itemName: string): void {

        for (let i = 0; i < this.inventory.length; i++) {

            if (this.inventory[i].name === itemName) {

                this.inventory[i].quantity--;

                console.log(`${this.name} used ${itemName}. Remaining: ${this.inventory[i].quantity}`);

                if (this.inventory[i].quantity === 0) {

                    this.inventory.splice(i, 1);

                    console.log(`${itemName} removed from inventory.`);

                }

                return;

            }

        }

        console.log("Item not found.");

    }

    takeDamage(damage: number): void {

        this.hp -= damage;

        if (this.hp <= 0) {

            this.hp = 0;

            console.log(`Game Over: ${this.name} has fallen!`);

        } else {

            console.log(`${this.name} HP: ${this.hp}`);

        }

    }

}

const hero = new Hero("Knight", 100);

hero.addItem(new Product(1, "Potion", 50, 2));

hero.addItem(new Product(2, "Sword", 500, 1));

hero.useItem("Potion");

hero.useItem("Sword");

hero.takeDamage(30);

hero.takeDamage(80);