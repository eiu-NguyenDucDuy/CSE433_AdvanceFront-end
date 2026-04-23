import { createBrowserRouter, RouterProvider } from "react-router-dom";

import UserLayout from "./GUI/Layouts/UserLayout";
import HomePage from "./GUI/Pages/public/HomePage";
import ProductCategoryPage from "./GUI/Pages/public/ProductCategoryPage";
import ProductDetailPage from "./GUI/Pages/public/ProductDetailsPage";
import NewsCategoryPage from "./GUI/Pages/public/NewsCategoryPage";
import NewsDetailPage from "./GUI/Pages/public/NewsDetailsPage";
import SearchPage from "./GUI/Pages/public/SearchPage";
import ErrorPage from "./GUI/Pages/public/ErrorPage";

import AdminLayout from "./GUI/Layouts/AdminLayout";
import AdminLoginPage from "./GUI/Pages/admin/AdminLoginPage";
import RequireAdmin from "./GUI/Components/RequireAdmin";
import DashboardPage from "./GUI/Pages/admin/DashboardPage";
// import ProductCategoryManagementPage from "./GUI/Pages/admin/ProductCategoryManagementPage";
//import AddProductCategoryPage from "./GUI/Pages/admin/AddProductCategoryPage";

const routers = createBrowserRouter([
  {
    path: "/",
    element: <UserLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "products",
        element: <ProductCategoryPage />,
      },
      {
        path: "products/:id",
        element: <ProductDetailPage />,
      },
      {
        path: "news",
        element: <NewsCategoryPage />,
      },
      {
        path: "news/:id",
        element: <NewsDetailPage />,
      },
      {
        path: "search",
        element: <SearchPage />,
      },
    ],
  },
  {
    path: "/admin/login",
    element: <AdminLoginPage />,
  },
  {
    path: "/admin",
    element: (
      <RequireAdmin>
        <AdminLayout />
      </RequireAdmin>
    ),
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: "categories",
        lazy: async () => {
          const module =
            await import("./GUI/Pages/admin/AddProductCategoryPage");
          return { Component: module.default };
        },
      },
      {
        path: "products",
        lazy: async () => {
          const module =
            await import("./GUI/Pages/admin/ProductCategoryManagementPage");
          return { Component: module.default };
        },
      },
    ],
  },
]);

export default function Routes() {
  return <RouterProvider router={routers} />;
}
