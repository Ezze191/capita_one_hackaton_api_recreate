const mongoose = require('mongoose');

const purchaseSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['merchant', 'p2p'],
    default: 'merchant'
  },
  merchant_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Merchant'
  },
  payer_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Account',
    required: true
  },
  purchase_date: {
    type: Date,
    default: Date.now
  },
  amount: {
    type: Number,
    required: true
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
  description: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Purchase', purchaseSchema);

