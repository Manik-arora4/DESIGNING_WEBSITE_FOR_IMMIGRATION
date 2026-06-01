import express, { Router } from 'express';
import authMiddleware from '../middleware/auth';
import Application from '../models/Application';

const router: Router = express.Router();

// Get all applications for user
router.get('/', authMiddleware, async (req: any, res) => {
  try {
    const applications = await Application.find({ userId: req.user.id });
    res.json(applications);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

// Create application
router.post('/', authMiddleware, async (req: any, res) => {
  try {
    const application = await Application.create({
      userId: req.user.id,
      ...req.body,
    });
    res.status(201).json(application);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

// Get single application
router.get('/:id', authMiddleware, async (req: any, res) => {
  try {
    const application = await Application.findById(req.params.id);
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }
    res.json(application);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

// Update application
router.put('/:id', authMiddleware, async (req: any, res) => {
  try {
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(application);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
