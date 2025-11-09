function calculateCartTotals(cart) {
  const totals = {
    clothesSubtotal: 0,
    electronicsSubtotal: 0,
    cartTotal: 0
  };

  for (const item of cart) {
    const itemTotal = item.price * item.quantity;
    totals.cartTotal += itemTotal;

    if (item.category === "clothes") {
      totals.clothesSubtotal += itemTotal;
    } else if (item.category === "electronics") {
      totals.electronicsSubtotal += itemTotal;
    }
  }

  return totals;
}

function evaluateSingleCoupon(cart, couponCode) {
  const totals = calculateCartTotals(cart);
  const { cartTotal, clothesSubtotal } = totals;
  let discount = 0;
  let message = "";
  let success = true;

  switch (couponCode) {
    case "PERCENT10":
      if (cartTotal >= 1000) {
        discount = Math.min(cartTotal * 0.1, 200);
        message = "PERCENT10 applied successfully";
      } else {
        success = false;
        message = "PERCENT10 not applicable — min total ₹1000 required";
      }
      break;

    case "FLAT150":
      if (cartTotal >= 800) {
        discount = 150;
        message = "FLAT150 applied successfully";
      } else {
        success = false;
        message = "FLAT150 not applicable — min total ₹800 required";
      }
      break;

    case "CLOTHES20":
      if (clothesSubtotal >= 1000) {
        discount = clothesSubtotal * 0.2;
        message = "CLOTHES20 applied successfully";
      } else {
        success = false;
        message = "CLOTHES20 not applicable — min clothes subtotal ₹1000 required";
      }
      break;

    case "BOGO-CHEAPEST-CLOTHES":
      const clothes = cart.filter(i => i.category === "clothes");
      const totalClothesQty = clothes.reduce((sum, i) => sum + i.quantity, 0);
      if (totalClothesQty >= 2) {
        const cheapest = Math.min(...clothes.map(i => i.price));
        discount = cheapest;
        message = "BOGO-CHEAPEST-CLOTHES applied successfully";
      } else {
        success = false;
        message = "BOGO-CHEAPEST-CLOTHES not applicable — need at least 2 clothes items";
      }
      break;

    default:
      success = false;
      message = "Invalid coupon code";
  }

  const finalTotal = success ? cartTotal - discount : cartTotal;

  return {
    success,
    couponCode,
    cartTotal,
    discount,
    finalTotal,
    breakdown: {
      clothesSubtotal,
      electronicsSubtotal: totals.electronicsSubtotal
    },
    message
  };
}

function findBestCoupon(cart) {
  const coupons = ["PERCENT10", "FLAT150", "CLOTHES20", "BOGO-CHEAPEST-CLOTHES"];
  const results = coupons
    .map(c => evaluateSingleCoupon(cart, c))
    .filter(r => r.success);

  if (results.length === 0) {
    return { success: false, message: "No applicable coupons found" };
  }

  const best = results.reduce((prev, curr) => (curr.discount > prev.discount ? curr : prev));
  best.message = `AUTO applied best coupon: ${best.couponCode}`;
  return best;
}

module.exports = { calculateCartTotals, evaluateSingleCoupon, findBestCoupon };
