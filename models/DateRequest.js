const mongoose = require('mongoose');

const dateRequestSchema = new mongoose.Schema({
  girlfriend_name: {
    type: String,
    required: true,
    trim: true
  },
  selected_date: {
    type: Date,
    required: true
  },
  selected_time: {
    type: String,
    required: true
  },
  food_preference: {
    type: String,
    required: true
  },
  date_type: {
    type: String,
    required: true
  },
  mood: {
    type: String,
    required: true
  },
  special_message: {
    type: String,
    default: ''
  },
  image_url: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['PENDING', 'APPROVED', 'REJECTED'],
    default: 'PENDING'
  }
}, {
  timestamps: true
});

const DateRequest = mongoose.model('DateRequest', dateRequestSchema);

module.exports = DateRequest;
