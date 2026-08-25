import nodemailer from 'nodemailer';

export const sendEmail = async (options) => {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.mailtrap.io',
    port: process.env.SMTP_PORT || 2525,
    auth: {
      user: process.env.SMTP_EMAIL || 'auth_user',
      pass: process.env.SMTP_PASSWORD || 'auth_password',
    },
  });

  const message = {
    from: `${process.env.FROM_NAME || 'ImperialStay Concierge'} <${process.env.FROM_EMAIL || 'concierge@imperialstay.com'}>`,
    to: options.email,
    subject: options.subject,
    text: options.message,
    html: options.html,
  };

  const info = await transporter.sendMail(message);
  console.log(`[Email Dispatched] Message ID: ${info.messageId}`);
};
