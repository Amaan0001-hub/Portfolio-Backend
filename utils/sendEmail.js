
const SibApiV3Sdk = require("sib-api-v3-sdk");

module.exports = async (name, email, phone, message) => {
  try {
    const client = SibApiV3Sdk.ApiClient.instance;

    const apiKey = client.authentications["api-key"];
    apiKey.apiKey = process.env.BREVO_API_KEY;

    const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();

    const sendSmtpEmail = {
      sender: {
        email: process.env.ADMIN_EMAIL,
        name: "Portfolio Contact",
      },
      to: [
        {
          email: process.env.ADMIN_EMAIL,
          name: "Admin",
        },
      ],
      subject: "New Contact Form Submission", 
      textContent: `
Name: ${name}
Email: ${email}
Phone: ${phone}
Message: ${message}
      `,
    };

    await apiInstance.sendTransacEmail(sendSmtpEmail);

  } catch (error) {
    console.error("❌ Brevo Email Error:", error.response?.body || error.message);
  }
};
