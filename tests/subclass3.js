import { Edge } from "./subclass2.js";
class Safari extends Edge {
    readerMode() {
        console.log("Broser is in reader mode");
    }
    fullScreenMode() {
        console.log("browser in full screen mode");
    }
}
const subobj3 = new Safari;
subobj3.openURL();
subobj3.openIncognito();
subobj3.clearCache();
subobj3.clearCookies();
subobj3.takeSnap();
subobj3.navigateBack();
subobj3.readerMode();
subobj3.fullScreenMode();
subobj3.closeBrowser();
