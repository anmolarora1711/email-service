import nodemailer from 'nodemailer';
import CONSTANTS from '../config/constants.js';

let transporterPromise;

async function getTransporter() {
  if (transporterPromise) return transporterPromise;

  if (!CONSTANTS.SMTP.USER || !CONSTANTS.SMTP.PASS) {
    const testAccount = await nodemailer.createTestAccount();
    transporterPromise = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      }
    });
    console.log('Using Ethereal test SMTP account');
    return transporterPromise;
  }

  transporterPromise = nodemailer.createTransport({
    host: CONSTANTS.SMTP.HOST,
    port: CONSTANTS.SMTP.PORT,
    secure: CONSTANTS.SMTP.SECURE,
    auth: {
      user: CONSTANTS.SMTP.USER,
      pass: CONSTANTS.SMTP.PASS,
    }
  });
  return transporterPromise;
}

async function sendEmail({
  to,
  subject,
  html,
  text,
}) {
  const transporter = await getTransporter();

  const mailOptions = {
    from: CONSTANTS.EMAIL.FROM,
    to,
    subject,
    html,
    text,
  }

  if (CONSTANTS.EMAIL.REPLY_TO) {
    mailOptions.replyTo = CONSTANTS.EMAIL.REPLY_TO;
  }

  const info = await transporter.sendMail(mailOptions);
  const previewUrl = nodemailer.getTestMessageUrl(info);
  if (previewUrl) {
    console.log('Preview URL:', previewUrl);
  }

  return {
    messageId: info.messageId,
    accepted: info.accepted,
    rejected: info.rejected,
    response: info.response,
    previewUrl,
  };
}

export {
  sendEmail,
};