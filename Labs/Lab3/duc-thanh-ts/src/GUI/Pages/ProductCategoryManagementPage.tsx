import { useEffect, useState } from "react";
import Footer from "../Components/Footer";
import Header from "../Components/Header";
import Navigation from "../Components/Nav";
import type { ProductCategoryData } from "../../models/ProductCategoryData";
import { getCategoryList } from "../../DAL/CategoryService";

export default function ProductCategoryManagementPage() {
  const [categories, setCategories] = useState<ProductCategoryData[]>([]);

  useEffect(() => {
    getCategoryList().then(setCategories);
  }, []);

  return (
    <div>
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap@4.5.3/dist/css/bootstrap.min.css"
        integrity="sha384-TX8t27EcRE3e/ihU7zmQxVncDAy5uIKz4rEkgIXeMed4M0jlfIDPvg6uqKI2xXr2"
        crossOrigin="anonymous"
      />
      <link
        rel="stylesheet"
        href="https://stackpath.bootstrapcdn.com/font-awesome/4.7.0/css/font-awesome.min.css"
        integrity="sha384-wvfXpqpZZVQGK6TAh5PVlGOfQNHSoD2xbE+QkPxCAFlNEevoEH3Sl0sibVcOQVnN"
        crossOrigin="anonymous"
      />
      <link
        rel="stylesheet"
        id="blankslate-style-css"
        href="/assests/style.css"
        type="text/css"
        media="all"
      />

      <Header />
      <Navigation />

      <main className="container mt-4 mb-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3>Product Category Management</h3>

          <a href="#" className="btn btn-primary">
            + Add New Product Category
          </a>
        </div>

        <table className="table table-bordered table-hover">
          <thead className="thead-dark">
            <tr>
              <th>ID</th>
              <th>Category Name</th>
              <th>Description</th>
              <th>Created At</th>
              <th>Created By</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.categoryName}</td>
                <td>{c.description}</td>
                <td>{c.createdAt}</td>
                <td>{c.createdById}</td>
                <td>
                  <button className="btn btn-sm btn-warning mr-2">Edit</button>
                  <button className="btn btn-sm btn-danger">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>

      <Footer />
    </div>
  );
}
