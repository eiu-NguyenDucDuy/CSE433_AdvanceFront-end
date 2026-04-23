import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Routes from "./Routes";
import { AuthProvider } from "./context/auth/AuthProvider";
import { CartProvider } from "./context/cart/CartProvider";
//import "bootstrap/dist/css/bootstrap.min.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthProvider>
      <CartProvider>
        <Routes />
      </CartProvider>
    </AuthProvider>
  </StrictMode>,
);
