const { sendContactEmail } = require('../utils/emailjs');
const Contact = require('../models/Contact');

/**
 * POST /api/contact
 * Validates upstream (see middleware/validators.js), saves the inquiry to
 * MongoDB so it's never lost even if email delivery fails, then sends a
 * single email (via EmailJS) with the full inquiry to your inbox.
 */
async function submitContactForm(req, res) {
  const { name, email, phone, college, message } = req.body;

  let savedContact;
  try {
    savedContact = await Contact.create({ name, email, phone, college, message });
  } catch (error) {
    console.error('Error saving contact submission to MongoDB:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Something went wrong while saving your message. Please try again later.'
    });
  }

  try {
    await sendContactEmail({ name, email, phone, college, message });

    savedContact.emailSent = true;
    await savedContact.save();

    return res.status(200).json({
      success: true,
      message: "Thanks! Your message has been sent. We'll get back to you soon."
    });
  } catch (error) {
    // The submission is already safely stored in MongoDB even though the email failed,
    // so the team can still follow up manually.
    console.error('Error sending contact email via EmailJS:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Your message was saved, but we could not send you a notification email right now. Our team will still follow up.'
    });
  }
}

module.exports = { submitContactForm };
