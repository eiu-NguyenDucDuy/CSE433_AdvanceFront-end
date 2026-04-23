import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { getCategoryList } from "../../../DAL/CategoryService";
import type { ProductCategoryData } from "../../../models/ProductCategoryData";
import "./style.css";
import axios from "axios";

type CategoryFormData = {
  categoryName: string;
  description: string;
};

export default function ProductCategoryManagementPage() {
  const [categories, setCategories] = useState<ProductCategoryData[]>([]);
  const [showModal, setShowModal] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CategoryFormData>();

  useEffect(() => {
    getCategoryList().then(setCategories);
  }, []);

  const generateId = () => {
    if (categories.length === 0) return 1;
    return Math.max(...categories.map((c) => Number(c.id))) + 1;
  };

  const onSubmit = async (data: CategoryFormData) => {
    try {
      const newCategory = {
        id: generateId(),
        categoryName: data.categoryName,
        description: data.description,
        createdAt: new Date().toISOString().split("T")[0],
        createdById: "admin",
      };

      const response = await fetch(`http://localhost:3001/categories`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newCategory),
      });

      const saved = await response.json();

      setCategories((prev) => [...prev, saved]);

      reset();
      setShowModal(false);
    } catch (error) {
      console.error(error);
      alert("Failed to create caegory");
    }
  };

  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?",
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:3001/categories/${id}`);
      setCategories((prev) => prev.filter((c) => c.id !== id));
    } catch (error) {
      console.error(error);
      alert("Delete failed");
    }
  };

  return (
    <>
      <h3 className="mb-4">Product Category Management</h3>

      <button
        className="btn btn-success mb-3"
        onClick={() => setShowModal(true)}
      >
        + Add Category
      </button>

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
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(c.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div
          className="modal d-block"
          style={{ background: "rgba(0, 0, 0, 0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Add New Category</h5>
                <button className="close" onClick={() => setShowModal(false)}>
                  x
                </button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="modal-body">
                  {/* Category Name */}
                  <div className="form-group">
                    <label>Category Name</label>
                    <input
                      className="form-control"
                      {...register("categoryName", {
                        required: "Category name is required",
                      })}
                    />
                    {errors.categoryName && (
                      <small className="text-danger">
                        {errors.categoryName.message}
                      </small>
                    )}
                  </div>

                  {/* Description */}
                  <div className="form-group mt-3">
                    <label>Description</label>
                    <textarea
                      className="form-control"
                      rows={3}
                      {...register("description")}
                    />
                  </div>
                </div>

                <div className="modal-footer">
                  <button type="submit" className="btn btn-success">
                    Save
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
