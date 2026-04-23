import { useEffect, useState } from "react";
import type { ProductCategoryData } from "../../../models/ProductCategoryData";
import type { ProductData } from "../../../models/ProductData";
import { DataTable, type Column } from "../../Components/DataTable";
import "./style.css";

export default function DashboardPage() {
  const [categories, setCategories] = useState<ProductCategoryData[]>([]);
  const [products, setProducts] = useState<ProductData[]>([]);

  useEffect(() => {
    fetch("http://localhost:3001/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data));

    fetch("http://localhost:3001/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const categoryColumns: Column<ProductCategoryData>[] = [
    { header: "ID", field: "id" },
    { header: "Name", field: "categoryName" },
    { header: "Description", field: "description" },
    { header: "Created At", field: "createdAt" },
    { header: "Created By", field: "createdById" },
  ];

  const productColumns: Column<ProductData>[] = [
    { header: "ID", field: "id" },
    { header: "Title", field: "title" },
    {
      header: "Thumbnail",
      field: "thumbnail",
      render: (value) => <img src={value} width={50} alt="product" />,
    },
    { header: "Price", field: "price" },
    { header: "Summary", field: "summary" },
    { header: "Description", field: "description" },
    { header: "Stock", field: "stock" },
    {
      header: "Category ID",
      field: "categoryId",
      render: (value) => {
        const category = categories.find((c) => c.id === value);
        return category ? category.categoryName : "N/A";
      },
    },
  ];

  return (
    <div className="dashboard">
      <h2>Category List</h2>
      <DataTable data={categories} columns={categoryColumns} />

      <h2>Product List</h2>
      <DataTable data={products} columns={productColumns} />
    </div>
  );
}
