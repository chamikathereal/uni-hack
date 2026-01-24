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
    unique: true,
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
    select: false,
  },
  university: {
    type: String,
    required: [true, 'University is required'],
    enum: [
      // State Universities
      'University of Colombo',
      'University of Peradeniya',
      'University of Moratuwa',
      'University of Sri Jayewardenepura',
      'University of Kelaniya',
      'University of Ruhuna',
      'University of Jaffna',
      'Eastern University, Sri Lanka',
      'South Eastern University of Sri Lanka',
      'Rajarata University of Sri Lanka',
      'Sabaragamuwa University of Sri Lanka',
      'Wayamba University of Sri Lanka',
      'Uva Wellassa University',
      'University of the Visual and Performing Arts',
      'Gampaha Wickramarachchi University of Indigenous Medicine',
      'University of Vavuniya',
      'The Open University of Sri Lanka',

      // Other Government & Semi-Government Institutes
      'General Sir John Kotelawala Defence University (KDU)',
      'University of Vocational Technology (UNIVOTEC)',
      'Ocean University of Sri Lanka',
      'Buddhist and Pali University of Sri Lanka',
      'Bhiksu University of Sri Lanka',

      // Non-State Degree Awarding Institutes
      'Sri Lanka Institute of Information Technology (SLIIT)',
      'National School of Business Management (NSBM Green University)',
      'Colombo International Nautical and Engineering College (CINEC Campus)',
      'Horizon Campus',
      'Sri Lanka Technological Campus (SLTC Research University)',
      'KAATSU International University (KIU)',
      'SANASA Campus',
      'Aquinas College of Higher Studies',
      'Institute of Surveying and Mapping',
      'National Institute of Social Development (NISD)',
      'National Institute of Business Management (NIBM)',
      'Saegis Campus',
      'Esoft Metro Campus',

      // Recognized Private Institutes (Foreign Degrees)
      'Java Institute for Advanced Technology',
      'Informatics Institute of Technology (IIT)',
      'Asia Pacific Institute of Information Technology (APIIT)',
      'International College of Business and Technology (ICBT)',
      'Australian College of Business and Technology (ACBT)',
      'Royal Institute of Colombo (RIC)',
      'Universal College Lanka (UCL)',
      'Sri Lanka Institute of Marketing (SLIM)',
      'Nawaloka College of Higher Studies (NCHS)',
      'ANC Education',

      // Fallback
      'Other'
    ],
  },
  degreeStream: {
    type: String,
    required: [true, 'Degree stream is required'],
    enum: [
      'Computer Science',
      'Software Engineering',
      'Information Technology (IT)',
      'Medicine',
      'Engineering',
      'Arts',
      'Management / Commerce',
      'Physical Science',
      'Biological Science',
      'Law',
      'Other'
    ],
  },
  universityYear: {
    type: String,
    enum: ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Final Year'],
    required: [true, 'University year is required'],
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  verificationCode: {
    type: String,
    select: false,
  },
  verificationCodeExpires: {
    type: Date,
    select: false,
  },
  resetPasswordToken: String,
  resetPasswordExpire: Date,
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
  timestamps: true
});

// Encryption Middleware
UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Helper Method
UserSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);