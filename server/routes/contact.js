const express = require('express');
const router = express.Router();

const { submitContactForm } = require('../controllers/contactController');
const { contactValidationRules, handleValidationErrors } = require('../middleware/validators');

// POST /api/contact
router.post('/', contactValidationRules, handleValidationErrors, submitContactForm);

module.exports = router;
