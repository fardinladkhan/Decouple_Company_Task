const { evaluateSingleCoupon, findBestCoupon } = require("./discountEngine");

const cart = [
  { id: 1, name: "T-Shirt", category: "clothes", price: 500, quantity: 2 },
  { id: 2, name: "Jeans", category: "clothes", price: 1200, quantity: 1 },
  { id: 3, name: "Headphones", category: "electronics", price: 2000, quantity: 1 },
];

console.log("Testing Individual Coupons:\n");
console.log(evaluateSingleCoupon(cart, "PERCENT10"));
console.log(evaluateSingleCoupon(cart, "FLAT150"));
console.log(evaluateSingleCoupon(cart, "CLOTHES20"));
console.log(evaluateSingleCoupon(cart, "BOGO-CHEAPEST-CLOTHES"));

console.log("\nTesting AUTO mode (best coupon):\n");
console.log(findBestCoupon(cart));
