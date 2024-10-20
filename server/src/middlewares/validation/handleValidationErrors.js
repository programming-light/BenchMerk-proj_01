const handleValidationErrors = (err, req, res, next) => {
    if (err.name === 'ValidationError') {
      const errors = Object.keys(err.errors).map(key => ({
        field: key,
        message: err.errors[key].message
      }));
      const messages = errors.find(error => `Please enter your ${error.field.replace(/_/g, ' ')}.`);
  
      res.status(400).json({
        success: false,
        message: messages.join(' '),
        errors: errors
      });
    } else {
      next(err);
    }
  };
  
  module.exports = handleValidationErrors