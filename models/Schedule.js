import mongoose from 'mongoose';

const scheduleWeekSchema = new mongoose.Schema({
  week: {
    type: Number,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  objective: {
    type: String,
    required: true
  },
  speakers: [{
    type: String
  }],
  days: [{
    day: Number,
    theory: {
      title: String,
      topics: [String]
    },
    practical: {
      title: String,
      topics: [String]
    }
  }]
});

const scheduleSchema = new mongoose.Schema({
  // Fixed header info - always displayed
  schoolName: {
    type: String,
    default: '2nd Summer School on Deep Learning'
  },
  tagline: {
    type: String,
    default: 'Shaping the Future of Artificial Intelligence'
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  duration: {
    type: String,
    default: '4 Weeks (5 Days/Week)'
  },
  dailyHours: {
    type: String,
    default: '3 Hours (Theory) + 3 Hours (Practical)'
  },
  
  // Dynamic weekly schedule
  weeks: [scheduleWeekSchema],
  
  // Status
  isActive: {
    type: Boolean,
    default: true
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

scheduleSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

const Schedule = mongoose.model('Schedule', scheduleSchema);

export default Schedule;
