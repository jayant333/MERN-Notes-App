import useAuthStore from "../store/auth.store";

export default function Dashboard() {
  const user = useAuthStore((state) => state.user);

  return (
    <div>
      <h1 className="text-3xl font-bold">
        Welcome, {user?.name}!
      </h1>

      <p className="mt-2 text-gray-500">
        Manage all your notes from here.
      </p>
    </div>
  );
}