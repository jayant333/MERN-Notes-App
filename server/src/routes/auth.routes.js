import express from "express";

import {
  signup,
  login,
  refresh,
  logout,
  logoutAll,
  getMe,
} from "../controllers/auth.controller.js";

import protect from "../middleware/auth.middleware.js";
import requireTrustedOrigin from "../middleware/trusted-origin.middleware.js";

const router = express.Router();

router.post("/signup", requireTrustedOrigin, signup);
router.post("/login", requireTrustedOrigin, login);

router.post("/refresh", requireTrustedOrigin, refresh);
router.post("/logout", requireTrustedOrigin, logout);

router.post("/logout-all", requireTrustedOrigin, protect, logoutAll);

router.get("/me", protect, getMe);

export default router;
