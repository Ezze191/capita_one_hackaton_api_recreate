const mongoose = require('mongoose');

const depositSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['p2p', 'account'],
    default: 'account'
  },
  transaction_date: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['pending', 'cancelled', 'completed'],
    default: 'pending'
  },
  payee_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Account',
    required: true
  },
  medium: {
    type: String,
    enum: ['balance', 'rewards'],
    default: 'balance'
  },
  amount: {
    type: Number,
    required: true
  },
  description: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Deposit', depositSchema);

