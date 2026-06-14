"use strict";
class CanaraBank {
    cashOnDelivery() {
        console.log("pay done on delivery");
    }
    upiPayments() {
        console.log("pay done with UPI");
    }
    cardPayments() {
        console.log("pay done with debit card");
    }
    internetBanking() {
        console.log("pay done with internet banking");
    }
}
class Amazon extends CanaraBank {
    recordPaymentDetails() {
        console.log("Payment details recorded");
    }
}
const objn5 = new Amazon;
objn5.cardPayments();
objn5.cashOnDelivery();
objn5.internetBanking();
objn5.recordPaymentDetails();
objn5.upiPayments();
