"use strict";
class Dbc {
    connect() {
        console.log("connected to DB");
    }
    disconnect() {
        console.log("DB diaconnected");
    }
    executeUpdate() {
        console.log("Excecuted");
    }
}
const objn6 = new Dbc;
objn6.connect();
objn6.disconnect();
objn6.executeUpdate();
