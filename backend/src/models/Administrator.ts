import mongoose, { Schema, Document } from 'mongoose';

export interface IAdministrator extends Document {
  email: string;
  name: string;
  role: 'admin' | 'super_admin';
  createdAt: Date;
  lastLoginAt: Date;
}

const AdministratorSchema: Schema = new Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  name: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    required: true,
    enum: ['admin', 'super_admin'],
    default: 'admin',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  lastLoginAt: {
    type: Date,
    default: Date.now,
  },
});

AdministratorSchema.index({ email: 1 });

export default mongoose.model<IAdministrator>('Administrator', AdministratorSchema);
