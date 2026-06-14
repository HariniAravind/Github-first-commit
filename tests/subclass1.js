import { Browser } from "./supeclassha1.js";
export class Chrome extends Browser {
    openIncognito() {
        console.log("opened in ingocnito");
    }
    clearCache() {
        console.log("cache cleared");
    }
}
const subobj1 = new Chrome;
subobj1.openURL();
subobj1.openIncognito();
subobj1.clearCache();
