const Deposit = require('../models/Deposit');
const Account = require('../models/Account');

// GET /accounts/:id/deposits - Get all deposits for an account
exports.getDepositsByAccountId = async (req, res) => {
  try {
    const deposits = await Deposit.find({ payee_id: req.params.id });
    res.json(deposits);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'account not found',
      fields: error.message
    });
  }
};

// GET /deposits/:id - Get deposit by id
exports.getDepositById = async (req, res) => {
  try {
    const deposit = await Deposit.findById(req.params.id);
    
    if (!deposit) {
      return res.status(404).json({
        code: 404,
        message: 'deposit id does not exist',
        fields: req.params.id
      });
    }
    
    res.json(deposit);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'deposit id does not exist',
      fields: error.message
    });
  }
};

// POST /accounts/:id/deposits - Create a deposit
exports.createDeposit = async (req, res) => {
  try {
    const account = await Account.findById(req.params.id);
    
    if (!account) {
      return res.status(404).json({
        code: 404,
        message: 'account not found',
        fields: req.params.id
      });
    }
    
    const depositData = {
      ...req.body,
      payee_id: req.params.id,
      type: 'account'
    };
    
    const deposit = new Deposit(depositData);
    await deposit.save();
    
    res.status(201).json({
      code: 201,
      message: 'Deposit created successfully',
      objectCreated: deposit
    });
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'account not found',
      fields: error.message
    });
  }
};

// PUT /deposits/:id - Update deposit
exports.updateDeposit = async (req, res) => {
  try {
    const deposit = await Deposit.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!deposit) {
      return res.status(404).json({
        code: 404,
        message: 'deposit id does not exist',
        fields: req.params.id
      });
    }
    
    res.status(202).json({
      code: 202,
      message: 'Deposit updated successfully',
      fields: ''
    });
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'deposit id does not exist',
      fields: error.message
    });
  }
};

// DELETE /deposits/:id - Delete deposit
exports.deleteDeposit = async (req, res) => {
  try {
    const deposit = await Deposit.findByIdAndDelete(req.params.id);
    
    if (!deposit) {
      return res.status(404).json({
        code: 404,
        message: 'deposit id does not exist',
        fields: req.params.id
      });
    }
    
    res.status(204).send();
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'deposit id does not exist',
      fields: error.message
    });
  }
};

