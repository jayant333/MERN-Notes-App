import api from "../../../services/api.js";

// Signup API
export const signupUser = async (userData) => {
  const { data } = await api.post("/auth/signup", userData);
  return data;
};

// Login API
export const loginUser = async (userData) => {
  const { data } = await api.post("/auth/login", userData);
  return data;
};
