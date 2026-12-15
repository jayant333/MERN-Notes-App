import User from "../models/user.model.js";
import Session from "../models/session.model.js";

import {
  generateAccessToken,
  generateRefreshToken,
  hashRefreshToken,
} from "../utils/token.utils.js";

const REFRESH_TOKEN_DAYS = 7;
const REFRESH_TOKEN_MS = REFRESH_TOKEN_DAYS * 24 * 60 * 60 * 1000;

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const getSafeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
});

// SIGNUP
export const signup = async (userData) => {
  const { name, email, password } = userData;

  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = await User.findOne({
    email: normalizedEmail,
  });

  if (existingUser) {
    throw createError("Email already registered", 409);
  }

  const user = await User.create({
    name,
    email: normalizedEmail,
    password,
  });

  return getSafeUser(user);
};

// LOGIN
export const login = async (email, password) => {
  const normalizedEmail = email.trim().toLowerCase();

  const user = await User.findOne({
    email: normalizedEmail,
  }).select("+password");

  if (!user || !(await user.comparePassword(password))) {
    throw createError("Invalid email or password", 401);
  }

  const accessToken = generateAccessToken(user._id);

  const refreshToken = generateRefreshToken();
  const tokenHash = hashRefreshToken(refreshToken);

  const expiresAt = new Date(Date.now() + REFRESH_TOKEN_MS);

  await Session.create({
    userId: user._id,
    tokenHash,
    expiresAt,
  });

  return {
    user: getSafeUser(user),
    accessToken,
    refreshToken,
    refreshExpiresAt: expiresAt,
  };
};

// REFRESH ACCESS TOKEN
export const refresh = async (refreshToken) => {
  if (!refreshToken) {
    throw createError("Refresh token required", 401);
  }

  const oldHash = hashRefreshToken(refreshToken);
  const now = new Date();

  // Find session using the current refresh token
  const session = await Session.findOne({
    tokenHash: oldHash,
  }).select("+tokenHash +usedTokenHashes");

  // Token was already rotated: possible token theft/reuse
  if (!session) {
    const reusedSession = await Session.findOne({
      usedTokenHashes: oldHash,
    }).select("+usedTokenHashes");

    if (reusedSession) {
      await Session.updateOne(
        { _id: reusedSession._id },
        { $set: { revokedAt: now } },
      );

      throw createError(
        "Refresh token reuse detected. Please log in again.",
        401,
      );
    }

    throw createError("Invalid refresh token", 401);
  }

  if (session.revokedAt) {
    throw createError("Session has been revoked", 401);
  }

  if (session.expiresAt <= now) {
    await Session.updateOne(
      { _id: session._id, revokedAt: null },
      { $set: { revokedAt: now } },
    );

    throw createError("Refresh token expired", 401);
  }

  const user = await User.findById(session.userId);

  if (!user) {
    await Session.updateOne({ _id: session._id }, { $set: { revokedAt: now } });

    throw createError("User no longer exists", 401);
  }

  // Generate replacement token
  const newRefreshToken = generateRefreshToken();
  const newHash = hashRefreshToken(newRefreshToken);

  // Atomic rotation: only one request can replace this token
  const updatedSession = await Session.findOneAndUpdate(
    {
      _id: session._id,
      tokenHash: oldHash,
      revokedAt: null,
      expiresAt: { $gt: now },
    },
    {
      $set: { tokenHash: newHash },
      $addToSet: { usedTokenHashes: oldHash },
    },
    {
      new: true,
      runValidators: true,
    },
  );

  if (!updatedSession) {
    // Another request may have rotated this token first
    const latestSession = await Session.findById(session._id).select(
      "+tokenHash +usedTokenHashes",
    );

    if (latestSession?.usedTokenHashes?.includes(oldHash)) {
      await Session.updateOne(
        { _id: session._id },
        { $set: { revokedAt: new Date() } },
      );

      throw createError(
        "Refresh token reuse detected. Please log in again.",
        401,
      );
    }

    throw createError("Session is no longer valid", 401);
  }

  const accessToken = generateAccessToken(user._id);

  return {
    user: getSafeUser(user),
    accessToken,
    refreshToken: newRefreshToken,
    refreshExpiresAt: session.expiresAt,
  };
};

// LOGOUT CURRENT DEVICE
export const logout = async (refreshToken) => {
  if (!refreshToken) return;

  const tokenHash = hashRefreshToken(refreshToken);
  const now = new Date();

  const session = await Session.findOneAndUpdate(
    {
      tokenHash,
      revokedAt: null,
    },
    { $set: { revokedAt: now } },
  );

  if (!session) {
    // Also revoke if the cookie contains a previously rotated token
    const previousSession = await Session.findOne({
      usedTokenHashes: tokenHash,
      revokedAt: null,
    });

    if (previousSession) {
      await Session.updateOne(
        { _id: previousSession._id },
        { $set: { revokedAt: now } },
      );
    }
  }
};

// LOGOUT ALL DEVICES
export const logoutAll = async (userId) => {
  await Session.updateMany(
    {
      userId,
      revokedAt: null,
    },
    {
      $set: { revokedAt: new Date() },
    },
  );
};

// CURRENT USER
export const getMe = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    throw createError("User not found", 404);
  }

  return getSafeUser(user);
};
