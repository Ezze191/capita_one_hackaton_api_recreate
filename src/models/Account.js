const mongoose = require('mongoose');

const accountSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['Credit Card', 'Savings', 'Checking'],
    required: true
  },
  nickname: {
    type: String,
    required: true
  },
  rewards: {
    type: Number,
    default: 0
  },
  balance: {
    type: Number,
    default: 0
  },
  account_number: {
    type: String,
    required: true,
    unique: true
  },
  customer_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Account', accountSchema);

