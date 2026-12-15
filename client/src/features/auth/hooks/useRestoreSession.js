import { useEffect } from "react";
import { restoreSession } from "../services/auth.api";

const useRestoreSession = () => {
  useEffect(() => {
    restoreSession();
  }, []);
};

export default useRestoreSession;
