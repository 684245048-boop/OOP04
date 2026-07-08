class House{
    constructor(public room:number,public bathroom:number,public area:number,public price:number){
    }
     
    show():void{
        console.log(`House - ${this.room} bedrooms, ${this.bathroom} bathrooms, ${this.area} sqm, Price: ${this.price} Baht`);
    }

    chgPrice(newPrice:number):void{
        this.price=newPrice;
    }
}
const house1 = new House(4,3,150,1200000);
house1.show();
house1.chgPrice(1500000);
house1.show();