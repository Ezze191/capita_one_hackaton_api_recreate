const mongoose = require('mongoose');

const loanSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['home', 'auto', 'personal', 'business'],
    required: true
  },
  creation_date: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['pending', 'cancelled', 'approved', 'denied'],
    default: 'pending'
  },
  credit_score: {
    type: Number,
    required: true
  },
  monthly_payment: {
    type: Number,
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  account_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Account',
    required: true
  },
  description: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Loan', loanSchema);

