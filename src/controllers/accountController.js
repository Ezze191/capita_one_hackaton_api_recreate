const Account = require('../models/Account');
const Customer = require('../models/Customer');

// GET /accounts - Get all accounts
exports.getAllAccounts = async (req, res) => {
  try {
    const { type } = req.query;
    const filter = type ? { type } : {};
    
    const accounts = await Account.find(filter).populate('customer_id');
    res.json(accounts);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'error fetching accounts',
      fields: error.message
    });
  }
};

// GET /accounts/:id - Get account by id
exports.getAccountById = async (req, res) => {
  try {
    const account = await Account.findById(req.params.id).populate('customer_id');
    
    if (!account) {
      return res.status(404).json({
        code: 404,
        message: 'account id does not exist',
        fields: req.params.id
      });
    }
    
    res.json(account);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'account id does not exist',
      fields: error.message
    });
  }
};

// GET /customers/:id/accounts - Get accounts by customer id
exports.getAccountsByCustomerId = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    
    if (!customer) {
      return res.status(404).json({
        code: 404,
        message: 'customer id does not exist',
        fields: req.params.id
      });
    }
    
    const accounts = await Account.find({ customer_id: req.params.id });
    res.json(accounts);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'customer id does not exist',
      fields: error.message
    });
  }
};

// POST /customers/:id/accounts - Create an account
exports.createAccount = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    
    if (!customer) {
      return res.status(404).json({
        code: 404,
        message: 'customer not found',
        fields: req.params.id
      });
    }
    
    const accountData = {
      ...req.body,
      customer_id: req.params.id
    };
    
    const account = new Account(accountData);
    await account.save();
    
    res.status(201).json({
      code: 201,
      message: 'Account created successfully',
      objectCreated: account
    });
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'customer not found',
      fields: error.message
    });
  }
};

// PUT /accounts/:id - Update account
exports.updateAccount = async (req, res) => {
  try {
    const account = await Account.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!account) {
      return res.status(404).json({
        code: 404,
        message: 'account id does not exist',
        fields: req.params.id
      });
    }
    
    res.status(202).json({
      code: 202,
      message: 'Account updated successfully',
      fields: ''
    });
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'account id does not exist',
      fields: error.message
    });
  }
};

// DELETE /accounts/:id - Delete account
exports.deleteAccount = async (req, res) => {
  try {
    const account = await Account.findByIdAndDelete(req.params.id);
    
    if (!account) {
      return res.status(404).json({
        code: 404,
        message: 'account id does not exist',
        fields: req.params.id
      });
    }
    
    res.status(204).send();
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'account id does not exist',
      fields: error.message
    });
  }
};

