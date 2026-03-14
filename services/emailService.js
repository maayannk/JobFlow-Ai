const nodemailer = require("nodemailer");
const dns = require("dns");

dns.setDefaultResultOrder("ipv4first");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  family: 4,   // FORCE IPv4
  auth: {
    user: process.env.EMAIL,
    pass: process.env.APP_PASSWORD
  }
});

// Diagnostic check (Safe - doesn't print the actual password)
const email = (process.env.EMAIL || "").trim();
const pass = (process.env.APP_PASSWORD || "").trim();

if (!email || !pass) {
  console.error("❌ EMAIL or APP_PASSWORD mission in .env file!");
} else {
  console.log(`📡 Email Service Initialized for: ${email}`);
  if (pass.length !== 16 && !pass.includes(' ')) {
    console.warn("⚠️  WARNING: Your APP_PASSWORD looks like a regular password. Gmail requires a 16-character 'App Password' from your Google Account settings.");
  }
}


async function sendEmail(to, subject, message) {
  await transporter.sendMail({
    from: process.env.EMAIL,
    to,
    subject,
    text: message,
  });
}

module.exports = sendEmail;
