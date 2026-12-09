import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema } from "../schemas/auth.schema";
import { signupUser } from "../services/auth.api";
import { useNavigate, Link } from "react-router";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function SignupForm() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (formData) => {
    try {
      setServerError("");

      await signupUser(formData);

      navigate("/login", { replace: true });
    } catch (error) {
      setServerError(error.response?.data?.message || "Signup failed");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label className="block mb-2">Full Name</label>
        <input
          {...register("name")}
          placeholder="Enter your name"
          className="w-full rounded-lg border p-3"
        />
        <p className="text-sm text-red-500">{errors.name?.message}</p>
      </div>

      <div>
        <label className="block mb-2">Email</label>
        <input
          {...register("email")}
          type="email"
          placeholder="Enter your email"
          className="w-full rounded-lg border p-3"
        />
        <p className="text-sm text-red-500">{errors.email?.message}</p>
      </div>

      <div>
        <label className="block mb-2">Password</label>
        <div className="relative">
          <input
            {...register("password")}
            type={showPassword ? "text" : "password"}
            placeholder="Create a password"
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
        <p className="text-sm text-red-500">{errors.password?.message}</p>
      </div>

      {serverError && <p className="text-red-500 text-sm">{serverError}</p>}

      <button
        disabled={isSubmitting}
        className="w-full rounded-lg bg-blue-600 p-3 text-white disabled:opacity-50"
      >
        {isSubmitting ? "Creating account..." : "Create Account"}
      </button>

      <p className="text-center text-sm">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </form>
  );
}
