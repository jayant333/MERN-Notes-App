import useRestoreSession from "./features/auth/hooks/useRestoreSession";
import AppRoutes from "./routes/AppRoutes";

function App() {
  useRestoreSession();
  return <AppRoutes />;
}

export default App;
