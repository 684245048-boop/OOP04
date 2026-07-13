class Product {

    readonly id: number;
    name: string;
    price: number;
    quantity: number;

    constructor(id: number, name: string, price: number, quantity: number) {

        this.id = id;
        this.name = name;
        this.price = price;
        this.quantity = quantity;

    }

    sell(amount: number): void {

        if (amount > this.quantity) {

            console.log(`Error: Not enough stock for ${this.name}`);

        } else {

            this.quantity -= amount;

            console.log(`${this.name} Remaining: ${this.quantity}`);

        }

    }

    restock(amount: number): void {

        this.quantity += amount;

        console.log(`${this.name} Quantity: ${this.quantity}`);

    }

}

const potion = new Product(1, "Potion", 50, 5);

potion.sell(2);

potion.restock(3);