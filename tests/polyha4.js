"use strict";
class APIClient {
    sendRequest(endpoint, requestBody, requestStatus) {
        if (requestStatus) {
            console.log(`The endpoint value is ${endpoint} and request body is ${requestBody} and status is ${requestStatus}`);
        }
        else {
            console.log("There is no status");
        }
    }
}
const objn4 = new APIClient;
objn4.sendRequest("HI", "Harini", true);
objn4.sendRequest("HII");
