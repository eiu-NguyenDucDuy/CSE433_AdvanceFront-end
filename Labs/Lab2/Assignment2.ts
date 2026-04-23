function calculateTax(price: number, taxRate: number = 0): number {
    return price + (price * taxRate);
}

type Status = "loading" | "success" | "error";

function getStatusMessage(status: Status): string {
    switch ( status){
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

console.log(calculateTax(100));
console.log(calculateTax(100, 0.2));
console.log(getStatusMessage("error"));