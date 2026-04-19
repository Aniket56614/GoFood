import express from 'express';
import connectDB from '../db.js';
import User from '../models/User.js';
import { requireAuth } from '../middleware/auth.js';
import {
  createAuthToken,
  createPasswordResetToken,
  getSafeUser,
  hashPassword,
  hashToken,
  verifyPassword,
} from '../utils/auth.js';

const router = express.Router();

const isValidEmail = (email) => /\S+@\S+\.\S+/.test(email);

router.post('/register', async (req, res) => {
  try {
    const db = await connectDB();

    if (!db) {
      return res.status(503).json({ message: 'MongoDB is unavailable. Please try again later.' });
    }

    const name = req.body?.name?.trim();
    const email = req.body?.email?.trim()?.toLowerCase();
    const password = req.body?.password;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: 'Please enter a valid email address.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long.' });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }

    const user = await User.create({
      name,
      email,
      passwordHash: hashPassword(password),
    });

    res.status(201).json({
      token: createAuthToken(user),
      user: getSafeUser(user),
    });
  } catch (error) {
    res.status(500).json({ message: 'Unable to create your account right now.' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const db = await connectDB();

    if (!db) {
      return res.status(503).json({ message: 'MongoDB is unavailable. Please try again later.' });
    }

    const email = req.body?.email?.trim()?.toLowerCase();
    const password = req.body?.password;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email });

    if (!user || !verifyPassword(password, user.passwordHash)) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    res.json({
      token: createAuthToken(user),
      user: getSafeUser(user),
    });
  } catch (error) {
    res.status(500).json({ message: 'Unable to log you in right now.' });
  }
});

router.post('/forgot-password', async (req, res) => {
  try {
    const db = await connectDB();

    if (!db) {
      return res.status(503).json({ message: 'MongoDB is unavailable. Please try again later.' });
    }

    const email = req.body?.email?.trim()?.toLowerCase();

    if (!email || !isValidEmail(email)) {
      return res.status(400).json({ message: 'Please enter a valid email address.' });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.json({
        message: 'If an account exists with that email, a reset link is ready.',
      });
    }

    const { token, tokenHash, expiresAt } = createPasswordResetToken();

    user.passwordResetTokenHash = tokenHash;
    user.passwordResetExpiresAt = expiresAt;
    await user.save();

    const resetPath = `/reset-password?token=${encodeURIComponent(token)}&email=${encodeURIComponent(email)}`;

    res.json({
      message: 'Password reset link created successfully.',
      resetToken: token,
      resetPath,
      expiresAt,
    });
  } catch (error) {
    res.status(500).json({ message: 'Unable to start password reset right now.' });
  }
});

router.post('/reset-password', async (req, res) => {
  try {
    const db = await connectDB();

    if (!db) {
      return res.status(503).json({ message: 'MongoDB is unavailable. Please try again later.' });
    }

    const email = req.body?.email?.trim()?.toLowerCase();
    const token = req.body?.token?.trim();
    const password = req.body?.password;

    if (!email || !token || !password) {
      return res.status(400).json({ message: 'Email, token, and new password are required.' });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: 'Please enter a valid email address.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long.' });
    }

    const user = await User.findOne({ email });

    if (
      !user ||
      !user.passwordResetTokenHash ||
      user.passwordResetTokenHash !== hashToken(token) ||
      !user.passwordResetExpiresAt ||
      user.passwordResetExpiresAt.getTime() < Date.now()
    ) {
      return res.status(400).json({ message: 'This reset link is invalid or has expired.' });
    }

    user.passwordHash = hashPassword(password);
    user.passwordResetTokenHash = null;
    user.passwordResetExpiresAt = null;
    await user.save();

    res.json({
      message: 'Password updated successfully.',
      token: createAuthToken(user),
      user: getSafeUser(user),
    });
  } catch (error) {
    res.status(500).json({ message: 'Unable to reset your password right now.' });
  }
});

router.get('/me', requireAuth, async (req, res) => {
  res.json({ user: getSafeUser(req.user) });
});

export default router;
