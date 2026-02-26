import mongoose, { Schema, Document } from 'mongoose';

export interface IAdminResponse extends Document {
  submissionId: mongoose.Types.ObjectId;
  adminId?: mongoose.Types.ObjectId;
  content: string;
  createdAt: Date;
}

const AdminResponseSchema: Schema = new Schema({
  submissionId: {
    type: Schema.Types.ObjectId,
    ref: 'Submission',
    required: true,
  },
  adminId: {
    type: Schema.Types.ObjectId,
    ref: 'Administrator',
  },
  content: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

AdminResponseSchema.index({ submissionId: 1 });
AdminResponseSchema.index({ createdAt: -1 });

export default mongoose.model<IAdminResponse>('AdminResponse', AdminResponseSchema);
