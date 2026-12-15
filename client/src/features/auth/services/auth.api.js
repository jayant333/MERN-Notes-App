
import api from "../../../services/api";
import useAuthStore from "../../../store/auth.store";

export const signupUser = async (userData) => {
  const { data } = await api.post("/auth/signup", userData);
  return data;
};

export const loginUser = async (userData) => {
  const { data } = await api.post("/auth/login", userData);

  useAuthStore
    .getState()
    .setAuth(data.user, data.accessToken);

  return data;
};

// Shared promise also protects against duplicate startup effects
let restorePromise = null;

export const restoreSession = async () => {
  if (restorePromise) return restorePromise;

  restorePromise = api
    .post("/auth/refresh")
    .then(({ data }) => {
      useAuthStore
        .getState()
        .setAuth(data.user, data.accessToken);

      return data;
    })
    .catch(() => {
      useAuthStore.getState().clearAuth();
      return null;
    })
    .finally(() => {
      restorePromise = null;
    });

  return restorePromise;
};

export const logoutUser = async () => {
  try {
    await api.post("/auth/logout");
  } finally {
    useAuthStore.getState().clearAuth();
  }
};

export const logoutAllDevices = async () => {
  try {
    await api.post("/auth/logout-all");
  } finally {
    useAuthStore.getState().clearAuth();
  }
};

export const getCurrentUser = async () => {
  const { data } = await api.get("/auth/me");
  return data.user;
};
