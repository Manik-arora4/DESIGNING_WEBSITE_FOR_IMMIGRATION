import express, { Router } from 'express';
import authMiddleware from '../middleware/auth';
import Application from '../models/Application';

const router: Router = express.Router();

// Get all applications (admin only)
router.get('/applications', authMiddleware, async (req: any, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }
    const applications = await Application.find().populate('userId');
    res.json(applications);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

// Update application status (admin only)
router.put('/applications/:id', authMiddleware, async (req: any, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status, officerComments: req.body.comments },
      { new: true }
    );
    res.json(application);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
