import mongoose, { Schema, Document } from 'mongoose';

export interface ISubmission extends Document {
  trackingCode: string;
  userId?: mongoose.Types.ObjectId;
  content: string;
  category: 'suggestion' | 'report';
  urgencyLevel: 'low' | 'medium' | 'high' | 'critical';
  urgencyConfidence: number;
  status: 'received' | 'under_review' | 'in_progress' | 'resolved' | 'closed';
  isAnonymous: boolean;
  isSpam: boolean;
  aiService?: 'gemini' | 'groq' | 'default';
  createdAt: Date;
  updatedAt: Date;
}

const SubmissionSchema: Schema = new Schema({
  trackingCode: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
  },
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
  },
  content: {
    type: String,
    required: true,
    minlength: 10,
  },
  category: {
    type: String,
    required: true,
    enum: ['suggestion', 'report'],
  },
  urgencyLevel: {
    type: String,
    required: true,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium',
  },
  urgencyConfidence: {
    type: Number,
    min: 0,
    max: 100,
  },
  status: {
    type: String,
    required: true,
    enum: ['received', 'under_review', 'in_progress', 'resolved', 'closed'],
    default: 'received',
  },
  isAnonymous: {
    type: Boolean,
    default: false,
  },
  isSpam: {
    type: Boolean,
    default: false,
  },
  aiService: {
    type: String,
    enum: ['gemini', 'groq', 'default'],
  },
}, {
  timestamps: true, // Automatically adds createdAt and updatedAt
});

// Indexes for faster queries
SubmissionSchema.index({ trackingCode: 1 });
SubmissionSchema.index({ userId: 1 });
SubmissionSchema.index({ status: 1 });
SubmissionSchema.index({ urgencyLevel: 1 });
SubmissionSchema.index({ createdAt: -1 });

// Text index for search functionality
SubmissionSchema.index({ content: 'text' });

export default mongoose.model<ISubmission>('Submission', SubmissionSchema);
