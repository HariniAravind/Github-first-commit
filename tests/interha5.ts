interface Payments{
     cashOnDelivery():void
upiPayments():void
cardPayments():void
 internetBanking() :void
}
abstract class CanaraBank implements Payments
{
  cashOnDelivery():void
  
   {
    console.log("pay done on delivery")
  }
   
  upiPayments():void
  {
    console.log("pay done with UPI")
  }
  cardPayments():void
  {
    console.log("pay done with debit card")
  }
  internetBanking():void
  {
    console.log("pay done with internet banking")
  } 
  
  abstract recordPaymentDetails():void
  }
class Amazon extends CanaraBank{
   recordPaymentDetails():void
  {
   console.log("Payment details recorded") 
  }
}
const objn5=new Amazon
objn5.cardPayments()
objn5.cashOnDelivery()
objn5.internetBanking()
objn5.recordPaymentDetails()
objn5.upiPayments()
