export class Browser {
    browserName;
    browserVersion;
    constructor() {
        this.browserName = "Chrome";
        this.browserVersion = 43;
    }
    openURL() {
        console.log(`The opened browser is ${this.browserName} of version ${this.browserVersion}`);
    }
    closeBrowser() {
        console.log(`The  ${this.browserName} browser of version ${this.browserVersion} is closed`);
    }
    navigateBack() {
        console.log(`The  ${this.browserName} browser back to home page`);
    }
}
const sobj = new Browser;
sobj.openURL();
sobj.navigateBack();
sobj.closeBrowser();
