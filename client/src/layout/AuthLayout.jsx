import { Outlet } from "react-router";

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-center text-3xl font-bold">NotesApp</h1>

        <p className="mb-8 text-center text-gray-500">
          Organize your thoughts in one place.
        </p>

        <Outlet />
      </div>
    </div>
  );
}
