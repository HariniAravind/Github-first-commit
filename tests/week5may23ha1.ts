 

function factorial(num: number) :number

{
        if(num<0)
{
console.log("The given number is negative")
}
let fact : number=1

   for(let i=2;i<=num;i++)
    {

      fact*=i
    }
 return fact


}
 console.log(factorial(2));

