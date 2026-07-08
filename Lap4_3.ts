class BankAccount {
    ownerName: string;
    balance: number;

    constructor(ownerName: string, balance: number) {
        this.ownerName = ownerName;
        this.balance = balance;
    }

    displayBalance(): void {
        console.log(`Account: ${this.ownerName}, Balance: $${this.balance}`);
    }

    deposit(amount: number): void {
        this.balance += amount;
        console.log(`${this.ownerName} deposited $${amount}`);
    }

    withdraw(amount: number): void {
        if (amount <= this.balance) {
            this.balance -= amount;
            console.log(`${this.ownerName} withdrew $${amount}`);
        } else {
            console.log("Insufficient funds");
        }
    }
}

const account = new BankAccount("John", 1000);
account.displayBalance();
account.deposit(200);
account.displayBalance();
account.withdraw(1000);
account.displayBalance();
account.withdraw(500);

