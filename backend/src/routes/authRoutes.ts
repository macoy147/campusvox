import { Router, Request, Response } from 'express';
import { findOrCreateUser } from '../services/userService';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/jwt';
import Joi from 'joi';

const router = Router();

// Validation schema for Google ID token
const googleAuthSchema = Joi.object({
  idToken: Joi.string().required(),
  email: Joi.string().email().required(),
  name: Joi.string().required(),
  profilePicture: Joi.string().uri().optional(),
});

/**
 * POST /api/v1/auth/google
 * Authenticate with Google ID token
 */
router.post('/google', async (req: Request, res: Response): Promise<void> => {
  try {
    const { error, value } = googleAuthSchema.validate(req.body);
    
    if (error) {
      res.status(400).json({ error: error.details[0].message });
      return;
    }

    const { email, name, profilePicture } = value;

    // Find or create user
    const user = await findOrCreateUser(email, name, profilePicture);

    // Generate tokens
    const accessToken = generateAccessToken({ userId: user._id.toString(), email: user.email });
    const refreshToken = generateRefreshToken({ userId: user._id.toString(), email: user.email });

    res.json({
      accessToken,
      refreshToken,
      user: {
        id: user._id.toString(),
        email: user.email,
        name: user.name,
        profilePicture: user.profilePicture,
        notificationsEnabled: user.notificationsEnabled,
      },
    });
  } catch (err) {
    console.error('Authentication error:', err);
    res.status(500).json({ error: 'Authentication failed' });
  }
});

/**
 * POST /api/v1/auth/refresh
 * Refresh access token using refresh token
 */
router.post('/refresh', async (req: Request, res: Response): Promise<void> => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      res.status(400).json({ error: 'Refresh token required' });
      return;
    }

    const payload = verifyRefreshToken(refreshToken);
    const accessToken = generateAccessToken({ userId: payload.userId, email: payload.email });

    res.json({ accessToken });
  } catch (err) {
    res.status(403).json({ error: 'Invalid or expired refresh token' });
  }
});

/**
 * POST /api/v1/auth/logout
 * Logout user (client should delete tokens)
 */
router.post('/logout', (req: Request, res: Response): void => {
  res.json({ success: true, message: 'Logged out successfully' });
});

export default router;
