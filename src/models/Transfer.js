const mongoose = require('mongoose');

const transferSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['p2p', 'account'],
    default: 'p2p'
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
  medium: {
    type: String,
    enum: ['balance', 'rewards'],
    default: 'balance'
  },
  payer_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Account',
    required: true
  },
  payee_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Account',
    required: true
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

module.exports = mongoose.model('Transfer', transferSchema);

