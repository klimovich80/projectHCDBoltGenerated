import { Schema, model } from 'mongoose';

const horseSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  breed: {
    type: String,
    required: true,
    trim: true
  },
  age: {
    type: Number,
    required: true,
    min: 1,
    max: 40
  },
  gender: {
    type: String,
    enum: ['Stallion', 'Mare', 'Gelding'],
    required: true
  },
  color: {
    type: String,
    required: true,
    trim: true
  },
  status: {
    type: String,
    enum: ['Available', 'Booked', 'Maintenance', 'Retired'],
    default: 'Available'
  },
  experienceLevel: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    required: true
  },
  image: {
    type: String,
    default: ''
  },
  lastVetCheck: {
    type: Date,
    required: true
  },
  nextVetCheck: {
    type: Date,
    required: true
  },
  medicalNotes: {
    type: String,
    default: ''
  },
  specialNeeds: {
    type: String,
    default: ''
  },
  temperament: {
    type: String,
    enum: ['Calm', 'Energetic', 'Gentle', 'Spirited'],
    default: 'Calm'
  }
}, {
  timestamps: true
});

// Index for search functionality
horseSchema.index({ name: 'text', breed: 'text' });

export default model('Horse', horseSchema);