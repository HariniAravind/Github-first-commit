
import { Button } from "./button.js";
class TextInput extends Button
{
    
    value:string=""
    set enterText(text: string)
    {
        this.value=text
        console.log(`The message is ${text}`)
    }
}
function testComponents()
{
    const objn1=new TextInput
    const objn2=new Button
    objn1.enterText="please enter"
    objn2.click()
}
testComponents()