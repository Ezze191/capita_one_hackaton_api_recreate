// Error handler middleware
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  // Mongoose bad ObjectId
  if (err.name === 'CastError') {
    return res.status(404).json({
      code: 404,
      message: 'Resource not found',
      fields: err.message
    });
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({
      code: 400,
      message: 'Validation Error',
      fields: errors.join(', ')
    });
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue);
    return res.status(400).json({
      code: 400,
      message: `Duplicate field value entered`,
      fields: field.join(', ')
    });
  }

  res.status(err.statusCode || 500).json({
    code: err.statusCode || 500,
    message: err.message || 'Server Error',
    fields: ''
  });
};

module.exports = errorHandler;

