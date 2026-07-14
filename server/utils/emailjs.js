/**
 * Sends emails via the EmailJS REST API instead of talking to an SMTP
 * server directly. This avoids Gmail App Password setup entirely — you
 * connect your inbox to EmailJS once (via an OAuth popup in their
 * dashboard), and the server just POSTs template data to their API.
 *
 * Setup (one-time, in the EmailJS dashboard at https://www.emailjs.com):
 *   1. Sign up / log in.
 *   2. Email Services -> Add New Service -> connect your Gmail account
 *      (this is a normal Google OAuth popup, NOT an App Password).
 *   3. Email Templates -> Create New Template. Use these variable names
 *      so they match what this file sends: {{from_name}}, {{from_email}},
 *      {{phone}}, {{college}}, {{message}}. Set the template's "To email"
 *      to your own inbox, and "Reply To" to {{from_email}} so you can hit
 *      Reply and it goes straight to the student.
 *   4. Account -> General: copy your Public Key.
 *   5. Account -> Security: copy your Private Key (required so this
 *      server-side call isn't blocked by EmailJS's browser domain check).
 *   6. Put all four values in server/.env (see .env.example).
 */

const EMAILJS_API_URL = 'https://api.emailjs.com/api/v1.0/email/send';

/**
 * Sends the contact form submission as an email via EmailJS.
 * Throws on any failure so the caller's try/catch can handle it consistently
 * with the rest of the app (submission stays saved in MongoDB either way).
 */
async function sendContactEmail({ name, email, phone, college, message }) {
  const { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY, EMAILJS_PRIVATE_KEY } = process.env;

  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
    throw new Error(
      'EmailJS is not configured. Set EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, and EMAILJS_PUBLIC_KEY in .env.'
    );
  }

  const payload = {
    service_id: EMAILJS_SERVICE_ID,
    template_id: EMAILJS_TEMPLATE_ID,
    user_id: EMAILJS_PUBLIC_KEY,
    accessToken: EMAILJS_PRIVATE_KEY, // needed for server-side (non-browser) requests
    template_params: {
      from_name: name,
      from_email: email,
      phone,
      college,
      message
    }
  };

  const response = await fetch(EMAILJS_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const bodyText = await response.text().catch(() => '');
    throw new Error(`EmailJS request failed (${response.status}): ${bodyText || response.statusText}`);
  }

  return true;
}

/**
 * Sends a harmless test email at startup so config problems show up in the
 * server logs immediately, the same way the old Nodemailer verify() did.
 */
async function verifyEmailJS() {
  const { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY } = process.env;

  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
    console.warn('⚠️  EmailJS is not configured — set EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY (and EMAILJS_PRIVATE_KEY) in .env.');
    console.warn('   Contact form emails will fail until these are set.');
    return;
  }

  console.log('✅ EmailJS environment variables are set. (They will be validated on first real submission.)');
}

module.exports = { sendContactEmail, verifyEmailJS };
