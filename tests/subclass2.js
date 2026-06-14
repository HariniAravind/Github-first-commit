import { Chrome } from "./subclass1.js";
export class Edge extends Chrome {
    takeSnap() {
        console.log("snap taken");
    }
    clearCookies() {
        console.log("cookies cleared");
    }
}
const subobj2 = new Edge;
subobj2.openURL();
subobj2.openIncognito();
subobj2.clearCache();
subobj2.clearCookies();
subobj2.takeSnap();
