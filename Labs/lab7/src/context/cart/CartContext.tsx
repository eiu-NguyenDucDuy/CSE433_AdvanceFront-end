import { createContext, type Dispatch } from "react";
import type { ProductData } from "../../models/ProductData";

export interface CartItem {
  product: ProductData;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
}

export type CartAction =
  | { type: "ADD"; payload: ProductData }
  | { type: "REMOVE"; payload: string };

export const CartContext = createContext<{
  state: CartState;
  dispatch: Dispatch<CartAction>;
} | null>(null);
