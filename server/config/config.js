const requireEnv = (name) => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} environment variable is required`);
  }

  return value;
};

export const config = {
  port: process.env.PORT || 5000,
  jwtsecret: requireEnv("JWT_SECRET"),
};
