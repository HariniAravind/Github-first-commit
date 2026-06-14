const org="madama"
let rev = ""
function reverse()
{
let l=org.length
  for(let i=l-1;i>=0;i--)  
  {
    rev= rev+org.charAt(i)

  }
  if(org===rev)
{
    console.log("its a palindrome")
}
else{
    console.log("its not a palindrome")
}
}


reverse()

