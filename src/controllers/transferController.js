const Transfer = require('../models/Transfer');
const Account = require('../models/Account');

// GET /accounts/:id/transfers - Get all transfers for an account
exports.getTransfersByAccountId = async (req, res) => {
  try {
    const { type } = req.query;
    let query = {};
    
    if (!type) {
      // Return transfers where account is payer OR payee
      query = {
        $or: [
          { payer_id: req.params.id },
          { payee_id: req.params.id }
        ]
      };
    } else if (type === 'payer') {
      query = { payer_id: req.params.id };
    } else if (type === 'payee') {
      query = { payee_id: req.params.id };
    }
    
    const transfers = await Transfer.find(query);
    res.json(transfers);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'account not found',
      fields: error.message
    });
  }
};

// GET /transfers/:transferId - Get transfer by id
exports.getTransferById = async (req, res) => {
  try {
    const transfer = await Transfer.findById(req.params.transferId);
    
    if (!transfer) {
      return res.status(404).json({
        code: 404,
        message: 'transfer id does not exist',
        fields: req.params.transferId
      });
    }
    
    res.json(transfer);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'transfer id does not exist',
      fields: error.message
    });
  }
};

// POST /accounts/:id/transfers - Create a transfer
exports.createTransfer = async (req, res) => {
  try {
    const account = await Account.findById(req.params.id);
    
    if (!account) {
      return res.status(404).json({
        code: 404,
        message: 'account not found',
        fields: req.params.id
      });
    }
    
    const transferData = {
      ...req.body,
      payer_id: req.params.id,
      type: 'p2p'
    };
    
    const transfer = new Transfer(transferData);
    await transfer.save();
    
    res.status(201).json({
      code: 201,
      message: 'Transfer created successfully',
      objectCreated: transfer
    });
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'account not found',
      fields: error.message
    });
  }
};

// PUT /transfers/:transferId - Update transfer
exports.updateTransfer = async (req, res) => {
  try {
    const transfer = await Transfer.findByIdAndUpdate(
      req.params.transferId,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!transfer) {
      return res.status(404).json({
        code: 404,
        message: 'transfer id does not exist',
        fields: req.params.transferId
      });
    }
    
    res.status(202).json({
      code: 202,
      message: 'Transfer updated successfully',
      fields: ''
    });
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'transfer id does not exist',
      fields: error.message
    });
  }
};

// DELETE /transfers/:transferId - Delete transfer
exports.deleteTransfer = async (req, res) => {
  try {
    const transfer = await Transfer.findByIdAndDelete(req.params.transferId);
    
    if (!transfer) {
      return res.status(404).json({
        code: 404,
        message: 'transfer id does not exist',
        fields: req.params.transferId
      });
    }
    
    res.status(204).send();
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'transfer id does not exist',
      fields: error.message
    });
  }
};

