function Cal(product, quantity, discount) {
    let priceWithoutDiscount = product.price * quantity;
    let discountAmount = priceWithoutDiscount * (discount / 100);
}