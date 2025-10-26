const mongoose = require('mongoose');

const billSchema = new mongoose.Schema({
  status: {
    type: String,
    enum: ['pending', 'cancelled', 'completed', 'recurring'],
    default: 'pending'
  },
  payee: {
    type: String,
    required: true
  },
  nickname: {
    type: String,
    required: true
  },
  creation_date: {
    type: Date,
    default: Date.now
  },
  payment_date: {
    type: Date,
    required: true
  },
  recurring_date: {
    type: Number,
    default: 0
  },
  upcoming_payment_date: {
    type: Date
  },
  account_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Account',
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Bill', billSchema);

