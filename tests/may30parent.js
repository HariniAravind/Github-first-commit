export class BankAccount {
    accountHolder;
    static bankName;
    accountNumber;
    balance;
    constructor() {
        this.accountHolder = "harini";
        BankAccount.bankName = "axis";
        this.accountNumber = 12345;
        this.balance = 100000;
    }
    displayAccount() {
        console.log(`The acc details of ${this.accountHolder} is ${this.accountNumber}  ${this.balance}  ${BankAccount.bankName}`);
    }
    get checkBalance() {
        return this.balance;
    }
    set updateBalance(newBalance) {
        this.balance = newBalance;
    }
}
