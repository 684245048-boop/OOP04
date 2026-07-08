class Car {
    brand: string;
    model: string;
    type: string;
    doors: number;
    engine: number;

    constructor(brand: string,model: string,type: string,doors: number,engine: number){
        this.brand = brand;
        this.model = model;
        this.type = type;
        this.doors = doors;
        this.engine = engine;
    }

    show(): void {
        console.log(
            `Brand: ${this.brand}, Model: ${this.model}, Type: ${this.type}, Doors: ${this.doors}, Engine: ${this.engine} CC`
        );
    }
    chgEngine(newEngine: number):void{
        this.engine=newEngine;
        console.log(this.brand,this.model,":Engine changed to: ",this.engine);
    }
}

const car1 = new Car("Toyota", "Camry", "Sedan", 4, 2000);
const car2 = new Car("Isuzu", "MU-X", "Truck", 5, 2500);
car1.show();
car2.show();
car1.chgEngine(2500);
