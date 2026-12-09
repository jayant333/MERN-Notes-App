import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../schemas/auth.schema";
import { loginUser } from "../services/auth.api";
import useAuthStore from "../../../store/auth.store";
import { useNavigate, Link } from "react-router";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function LoginForm() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);
  const [serverError, setServerError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (formData) => {
    try {
      setServerError("");

      const response = await loginUser(formData);

      setAuth(response.user, response.token);

      navigate("/dashboard", { replace: true });
    } catch (error) {
      setServerError(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label className="block mb-2">Email</label>
        <input
          {...register("email")}
          type="email"
          placeholder="Enter your email"
          className="w-full rounded-lg border p-3"
        />
        <p className="text-red-500 text-sm">{errors.email?.message}</p>
      </div>

      <div>
        <label className="block mb-2">Password</label>
        <div className="relative">
          <input
            {...register("password")}
             type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            className="w-full rounded-lg border p-3"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        <p className="text-red-500 text-sm">{errors.password?.message}</p>
      </div>

      {serverError && <p className="text-red-500">{serverError}</p>}

      <button
        disabled={isSubmitting}
        className="w-full rounded-lg bg-blue-600 p-3 text-white disabled:opacity-50"
      >
        {isSubmitting ? "Logging in..." : "Login"}
      </button>

      <p className="text-center text-sm">
        Don't have an account? <Link to="/signup">Sign up</Link>
      </p>
    </form>
  );
}
