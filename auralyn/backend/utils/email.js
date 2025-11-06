const nodemailer = require("nodemailer");

async function getTransport() {
  // For quick testing we log to console if SMTP not configured
  if (!process.env.SMTP_HOST) {
    return {
      sendMail: async (opts) => {
        console.log("[EMAIL MOCK] sendMail called:", opts);
        return { accepted: [opts.to] };
      }
    };
  }
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
}

async function sendResetEmail(to, link) {
  const transport = await getTransport();
  const info = await transport.sendMail({
    from: process.env.EMAIL_FROM,
    to,
    subject: "Auralyn — Password reset",
    html: `<p>Click the link below to reset your password (valid for 1 hour):</p>
           <p><a href="${link}">${link}</a></p>`
  });
  return info;
}

module.exports = { sendResetEmail };
