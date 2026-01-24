const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true,
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true, // Ensures no two users have the same email
    lowercase: true,
    trim: true,
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      'Please fill a valid email address',
    ],
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6,
    select: false, // Don't return password by default in queries
  },
  university: {
    type: String,
    required: [true, 'University is required'],
  },
  universityYear: {
    type: String,
    enum: ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Final Year'],
    required: [true, 'University year is required'],
  },
  isVerified: {
    type: Boolean,
    default: false, // Email verification status
  },
  verificationCode: {
    type: String, // Stores the 4-digit code temporarily
    select: false,
  },
  verificationCodeExpires: {
    type: Date,
    select: false,
  },
  resetPasswordToken: String,
  resetPasswordExpire: Date,
  // To track the "3 free tries" logic for logged-in users (optional)
  // Non-logged in users will be tracked by IP/Localstorage
  usageCount: {
    type: Number,
    default: 0,
  },
  role: {
    type: String,
    enum: ['student', 'admin'],
    default: 'student',
  },
}, {
  timestamps: true // Automatically adds createdAt and updatedAt
});

// Encryption Middleware: Hash password before saving
UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Helper Method: Match user entered password to hashed password in DB
UserSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);