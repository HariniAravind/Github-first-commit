import { BankAccount } from "./may30parent.js";
class PremiumAccount extends BankAccount {
    constructor() {
        super();
        this.accountHolder = "Harini Aravind";
        console.log(this.accountHolder);
    }
    displayAccount() {
        console.log(this.accountNumber);
    }
}
const obj = new PremiumAccount;
console.log(obj.checkBalance);
obj.updateBalance = 200000;
console.log(obj.checkBalance);
