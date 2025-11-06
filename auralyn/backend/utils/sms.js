const Twilio = require("twilio");

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const verifyServiceSid = process.env.TWILIO_VERIFY_SERVICE_SID;

let client = null;

if (accountSid && authToken && accountSid.startsWith("AC")) {
  client = Twilio(accountSid, authToken);
} else {
  console.warn("[Twilio] ⚠️ Twilio credentials missing or invalid. SMS will be disabled.");
}

async function sendVerificationCode(phone) {
  if (!client) throw new Error("Twilio not configured");
  return await client.verify.v2.services(verifyServiceSid)
    .verifications.create({ to: phone, channel: "sms" });
}

async function checkVerificationCode(phone, code) {
  if (!client) throw new Error("Twilio not configured");
  return await client.verify.v2.services(verifyServiceSid)
    .verificationChecks.create({ to: phone, code });
}

module.exports = { sendVerificationCode, checkVerificationCode };
