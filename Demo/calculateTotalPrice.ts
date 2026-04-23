function CalculateTotalPrice(product: { name: string, unitPrice: number },
    quantity: number,
    discount: number) {
    let priceWithoutDiscount = product.unitPrice * quantity;
    let discountAmount = priceWithoutDiscount * discount;
    return priceWithoutDiscount - discountAmount;
}

CalculateTotalPrice({ name: "Laptop", unitPrice: 1000 }, 2, 0.1);