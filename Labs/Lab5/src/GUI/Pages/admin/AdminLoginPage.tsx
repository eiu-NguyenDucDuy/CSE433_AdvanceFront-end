import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

type LoginFormData = {
  username: string;
  password: string;
};

export default function AdminLoginPage() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>();

  const onSubmit = (data: LoginFormData) => {
    if (data.username === "admin" && data.password === "123456") {
      localStorage.setItem("isAdmin", "true");
      navigate("/admin");
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: 400 }}>
      <h2 className="text-center mb-4">Admin Login</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
          <label className="form-label">Username</label>
          <input
            className="form-control"
            {...register("username", { required: "Username is required" })}
          />
          {errors.username && (
            <div className="text-danger">{errors.username.message}</div>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            {...register("password", { required: "Password is required" })}
          />
          {errors.password && (
            <div className="text-danger">{errors.password.message}</div>
          )}
        </div>

        <button className="btn btn-primary w-100">Login</button>
      </form>
    </div>
  );
}
