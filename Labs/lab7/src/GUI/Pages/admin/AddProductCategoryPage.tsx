import { useForm } from "react-hook-form";
import "./style.css";

type CategoryFormData = {
  categoryName: string;
  description: string;
};

export default function AddProductCategoryPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CategoryFormData>();

  const onSubmit = (data: CategoryFormData) => {
    console.log("Category submitted:", data);
  };

  return (
    <>
      <main className="container mt-4 mb-5">
        <h3 className="mb-4">Add New Product Category</h3>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label>Category Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter category name"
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

          <div className="form-group mt-3">
            <label>Description</label>
            <textarea
              className="form-control"
              rows={4}
              placeholder="Enter description"
              {...register("description")}
            />
          </div>

          <div className="mt-4">
            <button type="submit" className="btn btn-success mr-2">
              Save
            </button>

            <button type="reset" className="btn btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      </main>
    </>
  );
}
