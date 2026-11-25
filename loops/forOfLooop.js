// Getting total of cart prices


// const cartPrices = [2000, 4000, 50000];
// let total = 0;

// for (const cart of cartPrices) {
//     total += cart;
// }
// console.log("Your total Cart Price is:", total)


// const products = [
//     { name: "Mobile", price: 50000 },
//     { name: "Laptop", price: 120000 },
//     { name: "Headphones", price: 5000 }
// ];


// for (const product of products) {
//     console.log("Product name is", product.name, "and it's price is:", product.price)
// }

// const products = [
//     { name: "Mobile", stock: 10 },
//     { name: "Laptop", stock: 0 },
//     { name: "Headphones", stock: 5 }
// ];

// for (const product of products) {
//     if (product.stock === 0) {
//         console.log("Product which has no stock", product.name)
//     } else {
//         console.log("Product which has stock", product.name)
//     }
// }

// const products = [
//     { name: "Mobile", stock: 10 },
//     { name: "Laptop", stock: 0 },
//     { name: "Headphones", stock: 5 }
// ];

// for (const product of products) {
//     if (product.stock === 0) {
//         console.log(`product is out of stock ${product.name}`);
//         break;
//     }
// }

// const formValue = ['', 'test@gmail', "test2@gmail"];

// const missfiled = [];

// for (const value of formValue) {
//     if (value === "") {
//         missfiled.push("this field is empty")
//     }
// }

// console.log(missfiled)

// const orgPrice = [1000, 2000, 30000];
// const discountValue = [];

// for (const price of orgPrice) {
//     const disco = price * 0.05;
//     discountValue.push(disco)
// }
// console.log(discountValue)


// const originalPrices = [1000, 2000, 3000];
// const discountedPrices = [];

// for (const price of originalPrices) {
//     const discountedPrice = price * 0.8; // 20% discount
//     discountedPrices.push(discountedPrice);
// }

// console.log(discountedPrices);

// [800, 1600, 2400]

// const userRoles = new Map([
//     ["ali", "admin"],
//     ["sara", "user"]
// ]);

// for (const [username, role] of userRoles) {
//     console.log(`${username}: ${role}`);
// }

// const user = { name: "Ali", age: 20 };

// Wrong: plain object is not directly iterable
// for (const value of user) {}

// Correct:
// for (const [key, value] of Object.entries(user)) {
//   console.log(key, value);
// }

// for (const [key, value] of Object.entries(user)) {
//     console.log(key, value)
// }