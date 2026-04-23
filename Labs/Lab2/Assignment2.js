function calculateTax(price, taxRate) {
    if (taxRate === void 0) { taxRate = 0; }
    return price + (price * taxRate);
}
function getStatusMessage(status) {
    switch (status) {
        case "loading":
            return "The operation is currently loading.";
        case "success":
            return "The operation was successful.";
        case "error":
            return "There was an error during the operation.";
        default:
            return "Unknown status.";
    }
}
console.log(calculateTax(100)); // Default tax rate
console.log(calculateTax(100, 0.2)); // Custom tax rate
console.log(getStatusMessage("error"));
