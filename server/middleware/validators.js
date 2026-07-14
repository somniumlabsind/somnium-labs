const { body, validationResult } = require('express-validator');

/**
 * Runs after the express-validator chains below and turns any
 * validation failures into a consistent 422 JSON response.
 */
function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      success: false,
      message: 'Please correct the highlighted fields and try again.',
      errors: errors.array().map((err) => ({ field: err.path, message: err.msg }))
    });
  }
  next();
}

// Validation rules for POST /api/contact
const contactValidationRules = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required.')
    .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters.'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required.')
    .isEmail().withMessage('Please enter a valid email address.')
    .normalizeEmail(),
  body('phone')
    .trim()
    .notEmpty().withMessage('Phone number is required.')
    .matches(/^[0-9+\-\s()]{7,15}$/).withMessage('Please enter a valid phone number.'),
  body('college')
    .trim()
    .notEmpty().withMessage('College name is required.')
    .isLength({ min: 2, max: 150 }).withMessage('College name must be between 2 and 150 characters.'),
  body('message')
    .trim()
    .notEmpty().withMessage('Message is required.')
    .isLength({ min: 10, max: 1000 }).withMessage('Message must be between 10 and 1000 characters.')
];

module.exports = {
  handleValidationErrors,
  contactValidationRules
};
