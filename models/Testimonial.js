import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required']
  },
  role: {
    type: String,
    required: [true, 'Role/Designation is required']
  },
  institution: {
    type: String,
    required: [true, 'Institution is required']
  },
  year: {
    type: Number,
    required: [true, 'Year is required']
  },
  feedback: {
    type: String,
    required: [true, 'Feedback text is required']
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    default: 5
  },
  imageUrl: {
    type: String,
    default: ''
  },
  isActive: {
    type: Boolean,
    default: true
  },
  order: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Testimonial = mongoose.model('Testimonial', testimonialSchema);

export default Testimonial;
