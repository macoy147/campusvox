import mongoose, { Schema, Document } from 'mongoose';

export interface IStatusHistory extends Document {
  submissionId: mongoose.Types.ObjectId;
  adminId?: mongoose.Types.ObjectId;
  previousStatus: string;
  newStatus: string;
  comment?: string;
  createdAt: Date;
}

const StatusHistorySchema: Schema = new Schema({
  submissionId: {
    type: Schema.Types.ObjectId,
    ref: 'Submission',
    required: true,
  },
  adminId: {
    type: Schema.Types.ObjectId,
    ref: 'Administrator',
  },
  previousStatus: {
    type: String,
    required: true,
  },
  newStatus: {
    type: String,
    required: true,
  },
  comment: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

StatusHistorySchema.index({ submissionId: 1 });
StatusHistorySchema.index({ createdAt: -1 });

export default mongoose.model<IStatusHistory>('StatusHistory', StatusHistorySchema);
