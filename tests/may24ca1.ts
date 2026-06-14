class Order
{
productName :string
orderId  :number
price  :number

constructor(PN: string,OId: number,pr1: number)
{
this.productName=PN
this.orderId=OId
this.price=pr1
console.log("Order created successfully for iPhone 16")
}
placeorder()
{
    console.log("Order placed for iPhone 16 with order id ORD123 ")
}
cancelOrder() 
{
    console.log("Order cancelled for iPhone 16")

}

}
const order1 = new Order("iPhone 16",123,85000)
order1.placeorder()
order1.cancelOrder()