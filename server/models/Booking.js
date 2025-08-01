import { Schema, model } from 'mongoose';

const bookingSchema = new Schema({
  member: {
    type: Schema.Types.ObjectId,
    ref: 'Member',
    required: true
  },
  horse: {
    type: Schema.Types.ObjectId,
    ref: 'Horse',
    required: true
  },
  type: {
    type: String,
    enum: ['Lesson', 'Trail Ride', 'Advanced Training', 'Competition Prep'],
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  duration: {
    type: Number,
    required: true,
    min: 30,
    max: 240
  },
  instructor: {
    type: String,
    required: true,
    trim: true
  },
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled'],
    default: 'Pending'
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  notes: {
    type: String,
    default: ''
  },
  paymentStatus: {
    type: String,
    enum: ['Pending', 'Paid', 'Refunded'],
    default: 'Pending'
  }
}, {
  timestamps: true
});

// Index for efficient queries
bookingSchema.index({ date: 1, time: 1 });
bookingSchema.index({ member: 1, date: 1 });
bookingSchema.index({ horse: 1, date: 1 });

export default model('Booking', bookingSchema);