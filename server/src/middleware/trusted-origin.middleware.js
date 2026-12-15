const requireTrustedOrigin = (req, res, next) => {
  const origin = req.get("Origin");

  const allowedOrigins = (
    process.env.CLIENT_URLS ||
    process.env.CLIENT_URL ||
    ""
  )
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  if (!origin || !allowedOrigins.includes(origin)) {
    return res.status(403).json({
      success: false,
      message: "Untrusted request origin",
    });
  }

  next();
};

export default requireTrustedOrigin;
