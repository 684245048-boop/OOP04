class Rectangle {
    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }

    show(): void {
        console.log(`Area: ${this.width * this.height}`);
        console.log(`Perimeter: ${2 * (this.width + this.height)}`);
    }
}

const rect = new Rectangle(5, 10);
rect.show();