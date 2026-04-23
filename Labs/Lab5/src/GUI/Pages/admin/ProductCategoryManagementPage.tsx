import { useEffect, useState } from "react";
import type { ProductCategoryData } from "../../../models/ProductCategoryData";
import { getCategoryList } from "../../../DAL/CategoryService";
import "./style.css";

export default function ProductCategoryManagementPage() {
  const [categories, setCategories] = useState<ProductCategoryData[]>([]);

  useEffect(() => {
    getCategoryList().then(setCategories);
  }, []);

  return (
    <>
      <h3 className="mb-4">Main Content</h3>
      {/* Table */}
      <div className="table-responsive">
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
      </div>
    </>
  );
}
