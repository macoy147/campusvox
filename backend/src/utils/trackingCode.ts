import { randomBytes } from 'crypto';

/**
 * Generates a unique alphanumeric tracking code
 * Format: 8-12 characters, uppercase letters and numbers
 */
export const generateTrackingCode = (): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const length = 10;
  const bytes = randomBytes(length);
  
  let code = '';
  for (let i = 0; i < length; i++) {
    code += chars[bytes[i] % chars.length];
  }
  
  return code;
};
