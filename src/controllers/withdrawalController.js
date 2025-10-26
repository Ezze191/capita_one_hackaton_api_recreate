const Withdrawal = require('../models/Withdrawal');
const Account = require('../models/Account');

// GET /accounts/:id/withdrawals - Get all withdrawals for an account
exports.getWithdrawalsByAccountId = async (req, res) => {
  try {
    const withdrawals = await Withdrawal.find({ payer_id: req.params.id });
    res.json(withdrawals);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'account not found',
      fields: error.message
    });
  }
};

// GET /withdrawals/:id - Get withdrawal by id
exports.getWithdrawalById = async (req, res) => {
  try {
    const withdrawal = await Withdrawal.findById(req.params.id);
    
    if (!withdrawal) {
      return res.status(404).json({
        code: 404,
        message: 'withdrawal id does not exist',
        fields: req.params.id
      });
    }
    
    res.json(withdrawal);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'withdrawal id does not exist',
      fields: error.message
    });
  }
};

// POST /accounts/:id/withdrawals - Create a withdrawal
exports.createWithdrawal = async (req, res) => {
  try {
    const account = await Account.findById(req.params.id);
    
    if (!account) {
      return res.status(404).json({
        code: 404,
        message: 'account not found',
        fields: req.params.id
      });
    }
    
    const withdrawalData = {
      ...req.body,
      payer_id: req.params.id,
      type: 'account'
    };
    
    const withdrawal = new Withdrawal(withdrawalData);
    await withdrawal.save();
    
    res.status(201).json({
      code: 201,
      message: 'Withdrawal created successfully',
      objectCreated: withdrawal
    });
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'account not found',
      fields: error.message
    });
  }
};

// PUT /withdrawals/:id - Update withdrawal
exports.updateWithdrawal = async (req, res) => {
  try {
    const withdrawal = await Withdrawal.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!withdrawal) {
      return res.status(404).json({
        code: 404,
        message: 'withdrawal id does not exist',
        fields: req.params.id
      });
    }
    
    res.status(202).json({
      code: 202,
      message: 'Withdrawal updated successfully',
      fields: ''
    });
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'withdrawal id does not exist',
      fields: error.message
    });
  }
};

// DELETE /withdrawals/:id - Delete withdrawal
exports.deleteWithdrawal = async (req, res) => {
  try {
    const withdrawal = await Withdrawal.findByIdAndDelete(req.params.id);
    
    if (!withdrawal) {
      return res.status(404).json({
        code: 404,
        message: 'withdrawal id does not exist',
        fields: req.params.id
      });
    }
    
    res.status(204).send();
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'withdrawal id does not exist',
      fields: error.message
    });
  }
};

