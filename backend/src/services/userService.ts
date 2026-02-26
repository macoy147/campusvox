import User, { IUser } from '../models/User';

export const findOrCreateUser = async (
  email: string,
  name: string,
  profilePicture?: string
): Promise<IUser> => {
  // Check if user exists
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    // Update last login
    existingUser.lastLoginAt = new Date();
    await existingUser.save();
    return existingUser;
  }

  // Create new user
  const newUser = new User({
    email,
    name,
    profilePicture,
    notificationsEnabled: true
  });

  await newUser.save();
  return newUser;
};

export const getUserById = async (userId: string): Promise<IUser | null> => {
  return await User.findById(userId);
};
