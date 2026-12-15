import * as authService from "../services/auth.service.js";

const COOKIE_NAME = "refreshToken";

const cookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.COOKIE_SAME_SITE || "lax",
  path: "/api/auth",
});

const setRefreshCookie = (res, token, expiresAt) => {
  res.cookie(COOKIE_NAME, token, {
    ...cookieOptions(),
    expires: expiresAt,
  });
};

const clearRefreshCookie = (res) => {
  res.clearCookie(COOKIE_NAME, cookieOptions());
};

// SIGNUP
export const signup = async (req, res, next) => {
  try {
    const user = await authService.signup(req.body);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    next(error);
  }
};

// LOGIN
export const login = async (req, res, next) => {
  try {
    const result = await authService.login(req.body.email, req.body.password);

    setRefreshCookie(res, result.refreshToken, result.refreshExpiresAt);

    res.status(200).json({
      success: true,
      message: "Login successful",
      user: result.user,
      accessToken: result.accessToken,
    });
  } catch (error) {
    next(error);
  }
};

// REFRESH
export const refresh = async (req, res, next) => {
  try {
    const result = await authService.refresh(req.cookies?.[COOKIE_NAME]);

    setRefreshCookie(res, result.refreshToken, result.refreshExpiresAt);

    res.status(200).json({
      success: true,
      accessToken: result.accessToken,
      user: result.user,
    });
  } catch (error) {
    clearRefreshCookie(res);
    next(error);
  }
};

// LOGOUT
export const logout = async (req, res, next) => {
  try {
    await authService.logout(req.cookies?.[COOKIE_NAME]);

    clearRefreshCookie(res);

    res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    next(error);
  }
};

// LOGOUT ALL DEVICES
export const logoutAll = async (req, res, next) => {
  try {
    await authService.logoutAll(req.userId);

    clearRefreshCookie(res);

    res.status(200).json({
      success: true,
      message: "Logged out from all devices",
    });
  } catch (error) {
    next(error);
  }
};

// CURRENT USER
export const getMe = async (req, res, next) => {
  try {
    const user = await authService.getMe(req.userId);

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
};
