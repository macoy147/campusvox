import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
    email: string;
    name: string;
    profilePicture?: string;
    notificationsEnabled: boolean;
    createdAt: Date;
    lastLoginAt: Date;
}

const UserSchema: Schema = new Schema({
    email: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    profilePicture: { type: String, required: false },
    notificationsEnabled: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now },
    lastLoginAt: { type: Date, default: Date.now }
});

// Update the lastLoginAt attribute whenever the user is modified and we want it to simulate logins, 
// though we usually do it explicitly in the service logic.

export default mongoose.model<IUser>('User', UserSchema);
