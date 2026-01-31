import mongoose from 'mongoose';

const registrationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  // Personal Information
  salutation: {
    type: String,
    required: [true, 'Salutation is required'],
    enum: ['Mr.', 'Ms.', 'Mrs.', 'Dr.', 'Prof.']
  },
  phone: {
    type: String,
    required: [true, 'Mobile number is required'],
    match: [/^[0-9]{10}$/, 'Please enter a valid 10-digit mobile number']
  },
  gender: {
    type: String,
    required: [true, 'Gender is required'],
    enum: ['Male', 'Female', 'Other']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['SC', 'ST', 'OBC', 'GEN', 'EWS']
  },
  
  // Address Information
  address: {
    type: String,
    required: [true, 'Address is required']
  },
  city: {
    type: String,
    required: [true, 'City is required']
  },
  state: {
    type: String,
    required: [true, 'State is required']
  },
  
  // Affiliation Information
  affiliation: {
    type: String,
    required: [true, 'Affiliation/Institute/Organization is required']
  },
  affiliationCity: {
    type: String,
    required: [true, 'City of affiliation is required']
  },
  designation: {
    type: String,
    required: [true, 'Designation is required'],
    enum: ['student', 'teacher', 'industry', 'other']
  },
  otherDesignation: {
    type: String,
    default: ''
  },
  
  // Areas of Interest
  areasOfInterest: [{
    type: String,
    enum: [
      'Computer Vision',
      'Natural Language Processing',
      'Reinforcement Learning',
      'Generative AI (GANs, Diffusion Models)',
      'Large Language Models (LLMs)',
      'AI for Healthcare',
      'AI for Remote Sensing',
      'Smart Agriculture',
      'Remote Sensing',
      'Other'
    ]
  }],
  otherAreaOfInterest: {
    type: String,
    default: ''
  },
  
  // Experience
  hasDeepLearningExperience: {
    type: Boolean,
    required: true
  },
  
  // Payment Information
  registrationFeeType: {
    type: String,
    required: [true, 'Registration fee type is required'],
    enum: ['student', 'faculty', 'industry']
  },
  registrationFeeAmount: {
    type: Number,
    default: 1000  // Will be calculated based on registrationFeeType in pre-save hook
  },
  transactionReferenceNumber: {
    type: String,
    required: [true, 'Transaction reference number is required']
  },
  
  // File Uploads
  paymentProofUrl: {
    type: String,
    required: [true, 'Payment proof is required']
  },
  identityProofUrl: {
    type: String,
    required: [true, 'Identity proof is required']
  },
  
  // Status
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  adminNotes: {
    type: String,
    default: ''
  },
  
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
registrationSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Calculate fee based on type
registrationSchema.pre('save', function(next) {
  if (this.registrationFeeType) {
    const feeMap = {
      'student': 1000,
      'faculty': 1200,
      'industry': 2000
    };
    this.registrationFeeAmount = feeMap[this.registrationFeeType] || 1000;
  }
  next();
});

const Registration = mongoose.model('Registration', registrationSchema);

export default Registration;
