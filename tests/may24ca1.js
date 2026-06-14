"use strict";
class Order {
    productName = "mobile";
    orderId = 123;
    price = 10000;
    constructor(PN, OId, pr1) {
        PN = this.productName;
        OId = this.orderId;
        pr1 = this.price;
        console.log("Order created successfully for iPhone 16");
    }
    placeorder() {
        console.log("Order placed for iPhone 16 with order id ORD123 ");
    }
    cancelOrder() {
        console.log("Order cancelled for iPhone 16");
    }
}
const order1 = new Order("iPhone 16", 123, 85000);
order1.placeorder();
order1.cancelOrder();
