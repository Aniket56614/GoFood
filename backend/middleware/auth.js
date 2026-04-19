import connectDB from '../db.js';
import User from '../models/User.js';
import { verifyAuthToken } from '../utils/auth.js';

const getBearerToken = (authorizationHeader = '') => {
  if (!authorizationHeader.startsWith('Bearer ')) {
    return null;
  }

  return authorizationHeader.slice(7).trim();
};

export const requireAuth = async (req, res, next) => {
  try {
    const db = await connectDB();

    if (!db) {
      return res.status(503).json({ message: 'MongoDB is unavailable. Please try again later.' });
    }

    const token = getBearerToken(req.headers.authorization);

    if (!token) {
      return res.status(401).json({ message: 'Authentication required.' });
    }

    const payload = verifyAuthToken(token);

    if (!payload) {
      return res.status(401).json({ message: 'Session expired. Please log in again.' });
    }

    const user = await User.findById(payload.userId);

    if (!user) {
      return res.status(401).json({ message: 'Account not found. Please log in again.' });
    }

    req.user = user;
    req.auth = payload;
    next();
  } catch (error) {
    res.status(500).json({ message: 'Unable to validate your session right now.' });
  }
};
