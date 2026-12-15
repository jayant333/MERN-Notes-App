import { Outlet, useNavigate } from "react-router";
import useAuthStore from "../store/auth.store";
import { logoutUser } from "../features/auth/services/auth.api";

export default function DashboardLayout() {
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutUser();
    } finally {
      navigate("/login", { replace: true });
    }
  };
  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="flex items-center justify-between border-b bg-white px-8 py-4">
        <h1 className="text-xl font-bold">NotesApp</h1>

        <button
          onClick={handleLogout}
          className="rounded-lg bg-red-500 px-4 py-2 text-white"
        >
          Logout
        </button>
      </nav>

      <main className="p-8">
        <Outlet />
      </main>
    </div>
  );
}
