export class WebComponent {
    selector;
    constructor() {
        this.selector = "input text";
    }
    click() {
        console.log("simulating a click");
    }
    focus() {
        console.log("simulating focusing on the component");
    }
}
