"use strict";
function payment(paytype1, paytype2) {
    if (paytype1 === "UPI" && paytype2 === "CreditCard") {
        console.log("the pay meth choosen are upi and creditcard");
    }
    else {
        console.log("the pay meth not choosen");
    }
}
payment("UPI", "CreditCard");
