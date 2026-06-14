class poly
{
    reportStep(msg:string,status:string):void
    reportStep(msg:string,status:string,snap:boolean):void

    reportStep(msg:string,status:string,snap?:boolean)
    {
if(snap)
{
    console.log("Snap captured")
}
else{
    console.log(`The message is ${msg}`)
    console.log(`The status is ${status}`)
}
    }

}
function callPoly()
{
    const objn3=new poly
    objn3.reportStep("Hi","Pass")
}
callPoly()