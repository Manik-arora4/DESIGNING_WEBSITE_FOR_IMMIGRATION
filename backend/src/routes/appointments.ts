import express, { Router } from 'express';
import authMiddleware from '../middleware/auth';
import Appointment from '../models/Appointment';

const router: Router = express.Router();

// Get appointments
router.get('/', authMiddleware, async (req: any, res) => {
  try {
    const appointments = await Appointment.find({ userId: req.user.id });
    res.json(appointments);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

// Create appointment
router.post('/', authMiddleware, async (req: any, res) => {
  try {
    const appointment = await Appointment.create({
      userId: req.user.id,
      ...req.body,
    });
    res.status(201).json(appointment);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
