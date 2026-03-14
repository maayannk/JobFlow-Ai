const axios = require("axios");

async function  generateMessage(company, role) {
  // Hardcoded template as per MVP requirements in README
  return `Hi,

I am writing to express my interest in Full Stack Developer opportunities at ${company} for the ${role} role. 

I am currently working as a Full Stack Developer at TrustTags, where I design and develop scalable backend services and web applications using Node.js, Angular/React, and PostgreSQL. In my current role, I have implemented features such as E-Sign integrations, audit logging, and SSCC/Data Matrix barcode systems supporting 10,000+ shipment records annually. I have also contributed to enhancing a Warehouse Management System handling 2,000+ pallets monthly and developed modules including MRP tagging, rewards management, and WhatsApp-based warranty registration.

Alongside my professional experience, I have built full-stack projects involving serverless architectures, API development, and AI-powered features. I enjoy solving complex engineering problems and building reliable systems that deliver real business value.

I would welcome the opportunity to discuss how my experience and skills could contribute to your engineering team. 

Please find my resume here for your review: https://drive.google.com/file/d/1dfmwz-hJKZGQfFDqbSO1JmbzBzSFqtcU/view?usp=sharing

Best Regards,
Mayank Verma`;


}

module.exports = generateMessage;
