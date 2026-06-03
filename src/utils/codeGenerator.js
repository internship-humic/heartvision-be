/**
 * Generate a random integer between min (inclusive) and max (inclusive).
 */
const randomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

/**
 * Generate random uppercase letters of specified length.
 */
const randomLetters = (length) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

/**
 * Generate a scan code.
 * Format: VX-DDDD (e.g., 'VX-9902')
 */
const generateScanCode = () => {
  const digits = randomInt(1000, 9999);
  return `VX-${digits}`;
};

/**
 * Generate a referral code.
 * Format: REF-DDDDD-LL (e.g., 'REF-99281-XC')
 */
const generateRefCode = () => {
  const digits = randomInt(10000, 99999);
  const letters = randomLetters(2);
  return `REF-${digits}-${letters}`;
};

/**
 * Generate a VTS code.
 * Format: VTS-YYYY-DDDD (e.g., 'VTS-2024-0982')
 */
const generateVtsCode = () => {
  const year = new Date().getFullYear();
  const digits = randomInt(0, 9999).toString().padStart(4, '0');
  return `VTS-${year}-${digits}`;
};

/**
 * Generate a doctor ID.
 * Format: #VAI-DDDDDD-LL (e.g., '#VAI-123456-XC')
 */
const generateDoctorId = () => {
  const digits = randomInt(100000, 999999);
  const letters = randomLetters(2);
  return `#VAI-${digits}-${letters}`;
};

module.exports = {
  generateScanCode,
  generateRefCode,
  generateVtsCode,
  generateDoctorId,
};
