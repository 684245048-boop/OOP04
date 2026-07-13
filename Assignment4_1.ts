class Student {
    name: string;
    id: number;
    scores: number[];

    constructor(name: string, id: number) {
        this.name = name;
        this.id = id;
        this.scores = [];
    }

    addScore(score: number): void {
        this.scores.push(score);
    }

    getAverage(): number {
        let sum = 0;

        for (let score of this.scores) {
            sum += score;
        }

        return sum / this.scores.length;
    }
}

const student1 = new Student("John", 101);

student1.addScore(80);
student1.addScore(90);
student1.addScore(100);

console.log(`Student: ${student1.name}`);
console.log(`Average Score: ${student1.getAverage()}`);