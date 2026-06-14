type paymeth = "UPI" | "CreditCard" | "PayPal"


function payment(paytype1: paymeth, paytype2: paymeth) {


    if (paytype1 === "UPI" && paytype2==="CreditCard") {
        console.log("the pay meth choosen are upi and creditcard");
    } else {


        console.log("the pay meth not choosen");
    }


}


payment("UPI", "CreditCard")