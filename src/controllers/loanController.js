const Loan = require('../models/Loan');
const Account = require('../models/Account');

// GET /accounts/:id/loans - Get all loans for an account
exports.getLoansByAccountId = async (req, res) => {
  try {
    const loans = await Loan.find({ account_id: req.params.id });
    res.json(loans);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'account not found',
      fields: error.message
    });
  }
};

// GET /loans/:id - Get loan by id
exports.getLoanById = async (req, res) => {
  try {
    const loan = await Loan.findById(req.params.id);
    
    if (!loan) {
      return res.status(404).json({
        code: 404,
        message: 'loan id does not exist',
        fields: req.params.id
      });
    }
    
    res.json(loan);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'loan id does not exist',
      fields: error.message
    });
  }
};

// POST /accounts/:id/loans - Create a loan
exports.createLoan = async (req, res) => {
  try {
    const account = await Account.findById(req.params.id);
    
    if (!account) {
      return res.status(404).json({
        code: 404,
        message: 'account not found',
        fields: req.params.id
      });
    }
    
    const loanData = {
      ...req.body,
      account_id: req.params.id,
      creation_date: new Date()
    };
    
    const loan = new Loan(loanData);
    await loan.save();
    
    res.status(201).json({
      code: 201,
      message: 'Loan created successfully',
      objectCreated: loan
    });
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'account not found',
      fields: error.message
    });
  }
};

// PUT /loans/:id - Update loan
exports.updateLoan = async (req, res) => {
  try {
    const loan = await Loan.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!loan) {
      return res.status(404).json({
        code: 404,
        message: 'loan id does not exist',
        fields: req.params.id
      });
    }
    
    res.status(202).json({
      code: 202,
      message: 'Loan updated successfully',
      fields: ''
    });
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'loan id does not exist',
      fields: error.message
    });
  }
};

// DELETE /loans/:id - Delete loan
exports.deleteLoan = async (req, res) => {
  try {
    const loan = await Loan.findByIdAndDelete(req.params.id);
    
    if (!loan) {
      return res.status(404).json({
        code: 404,
        message: 'loan id does not exist',
        fields: req.params.id
      });
    }
    
    res.status(204).send();
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'loan id does not exist',
      fields: error.message
    });
  }
};

