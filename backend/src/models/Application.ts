import mongoose, { Schema, Document } from 'mongoose';

export interface IApplication extends Document {
  userId: mongoose.Types.ObjectId;
  applicationType: string;
  visaType: string;
  status: 'draft' | 'submitted' | 'under_review' | 'approved' | 'rejected';
  submissionDate?: Date;
  documents: string[];
  personalInfo: {
    fullName: string;
    dateOfBirth: Date;
    nationality: string;
    passportNumber: string;
  };
  travelInfo: {
    destination: string;
    purposeOfVisit: string;
    departureDate: Date;
    returnDate: Date;
  };
  notes?: string;
  officerComments?: string;
  rejectionReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

const applicationSchema = new Schema<IApplication>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    applicationType: {
      type: String,
      enum: ['student', 'work', 'business', 'visit', 'settlement'],
      required: true,
    },
    visaType: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['draft', 'submitted', 'under_review', 'approved', 'rejected'],
      default: 'draft',
    },
    submissionDate: Date,
    documents: [String],
    personalInfo: {
      fullName: String,
      dateOfBirth: Date,
      nationality: String,
      passportNumber: String,
    },
    travelInfo: {
      destination: String,
      purposeOfVisit: String,
      departureDate: Date,
      returnDate: Date,
    },
    notes: String,
    officerComments: String,
    rejectionReason: String,
  },
  { timestamps: true }
);

export default mongoose.model<IApplication>('Application', applicationSchema);
