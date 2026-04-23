import type { CartItem, Action } from "../types/cart";

export function cartReducer(state: CartItem[], action: Action): CartItem[] {
  switch (action.type) {
    case "Add":
      {
        const existing = state.find((item) => item.id === action.product.id);

        if (existing) {
          return state.map((item) =>
            item.id === action.product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          );
        }
      }

      return [...state, { ...action.product, quantity: 1 }];

    case "Increase":
      return state.map((item) =>
        item.id === action.id ? { ...item, quantity: item.quantity + 1 } : item,
      );

    case "Decrease":
      return state
        .map((item) =>
          item.id === action.id
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0);

    case "Remove":
      return state.filter((item) => item.id !== action.id);

    case "Clear":
      return [];

    default:
      return state;
  }
}
