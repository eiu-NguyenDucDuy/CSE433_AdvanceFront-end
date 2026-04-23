export type Product = {
  id: number;
  name: string;
  price: number;
};

export type CartItem = Product & {
  quantity: number;
};

export type Action =
  | { type: "Add"; product: Product }
  | { type: "Increase"; id: number }
  | { type: "Decrease"; id: number }
  | { type: "Remove"; id: number }
  | { type: "Clear" };
