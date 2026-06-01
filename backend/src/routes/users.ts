import express, { Router } from 'express';
import authMiddleware from '../middleware/auth';
import User from '../models/User';

const router: Router = express.Router();

// Get user profile
router.get('/profile', authMiddleware, async (req: any, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json(user);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

// Update user profile
router.put('/profile', authMiddleware, async (req: any, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user.id,
      req.body,
      { new: true }
    );
    res.json(user);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
