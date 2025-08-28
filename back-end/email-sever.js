// Install dependencies: 
// npm install express nodemailer cors body-parser

const express = require("express");
const nodemailer = require("nodemailer");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// POST /send-email route
app.post("/send-email", async (req, res) => {
  const { name, email, message } = req.body;

  try {
    // Configure transporter
    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "uberpatel2019@gmail.com",
        pass: "your_app_password", // ⚠️ Use an App Password
      },
    });

    // Email options
    let mailOptions = {
      from: `"${name}" <${email}>`,
      to: "786etransfer@gmail.com",
      subject: "New Message from Contact Form",
      text: message,
      html: `<p><b>From:</b> ${name} (${email})</p><p>${message}</p>`,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    res.status(200).json({ success: true, message: "Email sent!" });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ success: false, message: "Failed to send email." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
