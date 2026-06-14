"use strict";
class poly {
    reportStep(msg, status, snap) {
        if (snap) {
            console.log("Snap captured");
        }
        else {
            console.log(`The message is ${msg}`);
            console.log(`The status is ${status}`);
        }
    }
}
function callPoly() {
    const objn3 = new poly;
    objn3.reportStep("Hi", "Pass");
}
callPoly();
