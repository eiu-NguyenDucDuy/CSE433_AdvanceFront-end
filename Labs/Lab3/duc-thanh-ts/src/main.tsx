import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import HomePage from "./GUI/Pages/HomePage";
// import ProductCategory from "./GUI/Pages/ProductCategoryPage";
import ProductCategoryManagementPage from "./GUI/Pages/ProductCategoryManagementPage";
// import AddProductCategoryPage from "./GUI/Pages/AddProductCategoryPage";
// import './index.css'
// import App from './App.tsx'

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* <App /> */}
    {/* <HomePage /> */}
    {/* <ProductCategory /> */}
    <ProductCategoryManagementPage />
    {/* <AddProductCategoryPage /> */}
  </StrictMode>,
);
