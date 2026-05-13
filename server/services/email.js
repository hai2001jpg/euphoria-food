require("dotenv").config();

const { Resend } = require("resend");

const resend = new Resend(
  process.env.RESEND_API_KEY
);

/**
 * Send contact form email.
 *
 * @param {Object} data
 */
async function sendContactEmail(data) {

  const {
    email,
    subject,
    message,
  } = data;

  // Basic validation
  if (!email || !subject || !message) {
    throw new Error(
      "Missing required fields."
    );
  }

  // Send email
  const response = await resend.emails.send({

    from: "Euphoria <onboarding@resend.dev>",

    to: "info.euphoria@gmail.com",

    subject: subject,

    reply_to: email,

    html: `
      <h2>Kontakt</h2>

      <p>
        <strong>Odosielateľ:</strong>
        ${email}
      </p>

      <p>
        <strong>Správa:</strong>
      </p>

      <p>${message}</p>
    `,
  });

  return response;
}

module.exports = {
  sendContactEmail,
};