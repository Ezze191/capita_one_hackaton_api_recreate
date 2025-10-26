const Customer = require('../models/Customer');
const Account = require('../models/Account');

// GET /customers - Get all customers
exports.getAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.find();
    res.json(customers);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'error fetching customers',
      fields: error.message
    });
  }
};

// GET /customers/:id - Get customer by id
exports.getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    
    if (!customer) {
      return res.status(404).json({
        code: 404,
        message: 'customer id does not exist',
        fields: req.params.id
      });
    }
    
    res.json(customer);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'customer id does not exist',
      fields: error.message
    });
  }
};

// GET /accounts/:id/customer - Get customer by account id
exports.getCustomerByAccountId = async (req, res) => {
  try {
    const account = await Account.findById(req.params.id).populate('customer_id');
    
    if (!account) {
      return res.status(404).json({
        code: 404,
        message: 'error fetching accounts',
        fields: req.params.id
      });
    }
    
    res.json(account.customer_id);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'error fetching accounts',
      fields: error.message
    });
  }
};

// POST /customers - Create customer
exports.createCustomer = async (req, res) => {
  try {
    const customer = new Customer(req.body);
    await customer.save();
    
    res.status(201).json({
      code: 201,
      message: 'Customer created successfully',
      objectCreated: customer
    });
  } catch (error) {
    res.status(400).json({
      code: 400,
      message: 'invalid input for customer',
      fields: error.message
    });
  }
};

// PUT /customers/:id - Update customer
exports.updateCustomer = async (req, res) => {
  try {
    const customer = await Customer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!customer) {
      return res.status(404).json({
        code: 404,
        message: 'customer id does not exist',
        fields: req.params.id
      });
    }
    
    res.status(202).json(customer);
  } catch (error) {
    res.status(404).json({
      code: 404,
      message: 'customer id does not exist',
      fields: error.message
    });
  }
};

