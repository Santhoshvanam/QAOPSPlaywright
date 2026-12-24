let message1 = "Hello";
console.log();
message1 = "bye";
console.log();
let age1 = 4;
console.log(age1);
let isActive = false;
let numberArray = [1, 2, 3];
let data = "this could be anything";
data = 42;
function add1(a, b) {
    return a + b;
}
add1(3, 4);
let user = { name: "Bob", age: 34, location: "Delhi" };
user.location = "Hyderabad";
class CartPage {
    page;
    cartProducts;
    constructor(page) {
        this.page = page;
        this.cartProducts = page.locator("div li").first();
        this.productsText = page.locator(".card-body b");
        this.cart = page.locator("[routerlink*='cart']");
        this.orders = page.locator("button[routerlink*='myorders']");
        this.checkout = page.locator("text=Checkout");
    }
}
export {};
