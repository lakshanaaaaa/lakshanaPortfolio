import nodemailer from "nodemailer";

interface EmailData {
  name: string;
  email: string;
  message: string;
}

// Email configuration
const EMAIL_CONFIG = {
  // Your email address where you want to receive messages
  recipientEmail: process.env.RECIPIENT_EMAIL || "lakshanasampath916@gmail.com",
  
  // SMTP configuration (using Gmail as example)
  // You'll need to set these environment variables
  smtpHost: process.env.SMTP_HOST || "smtp.gmail.com",
  smtpPort: parseInt(process.env.SMTP_PORT || "587"),
  smtpUser: process.env.SMTP_USER, // Your email
  smtpPass: process.env.SMTP_PASS, // Your app password
};

// Create reusable transporter
const createTransporter = () => {
  // Check if SMTP credentials are configured
  if (!EMAIL_CONFIG.smtpUser || !EMAIL_CONFIG.smtpPass) {
    console.warn("⚠️  Email credentials not configured. Set SMTP_USER and SMTP_PASS environment variables.");
    return null;
  }

  return nodemailer.createTransporter({
    host: EMAIL_CONFIG.smtpHost,
    port: EMAIL_CONFIG.smtpPort,
    secure: false, // true for 465, false for other ports
    auth: {
      user: EMAIL_CONFIG.smtpUser,
      pass: EMAIL_CONFIG.smtpPass,
    },
  });
};

export async function sendContactEmail(data: EmailData): Promise<boolean> {
  try {
    const transporter = createTransporter();
    
    if (!transporter) {
      console.error("Email transporter not configured");
      return false;
    }

    // Email to you (the recipient)
    const mailOptions = {
      from: `"Portfolio Contact Form" <${EMAIL_CONFIG.smtpUser}>`,
      to: EMAIL_CONFIG.recipientEmail,
      replyTo: data.email,
      subject: `New Contact Form Message from ${data.name}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
              background-color: #f9f9f9;
              border-radius: 10px;
            }
            .header {
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              color: white;
              padding: 20px;
              border-radius: 10px 10px 0 0;
              text-align: center;
            }
            .content {
              background: white;
              padding: 30px;
              border-radius: 0 0 10px 10px;
            }
            .field {
              margin-bottom: 20px;
            }
            .label {
              font-weight: bold;
              color: #667eea;
              margin-bottom: 5px;
            }
            .value {
              padding: 10px;
              background-color: #f5f5f5;
              border-radius: 5px;
              border-left: 3px solid #667eea;
            }
            .message-box {
              background-color: #f5f5f5;
              padding: 15px;
              border-radius: 5px;
              border-left: 3px solid #667eea;
              white-space: pre-wrap;
              word-wrap: break-word;
            }
            .footer {
              text-align: center;
              margin-top: 20px;
              color: #666;
              font-size: 12px;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h2>📬 New Contact Form Submission</h2>
            </div>
            <div class="content">
              <div class="field">
                <div class="label">👤 Name:</div>
                <div class="value">${data.name}</div>
              </div>
              
              <div class="field">
                <div class="label">📧 Email:</div>
                <div class="value">
                  <a href="mailto:${data.email}" style="color: #667eea; text-decoration: none;">
                    ${data.email}
                  </a>
                </div>
              </div>
              
              <div class="field">
                <div class="label">💬 Message:</div>
                <div class="message-box">${data.message}</div>
              </div>
              
              <div class="footer">
                <p>This message was sent from your portfolio contact form</p>
                <p>You can reply directly to this email to respond to ${data.name}</p>
              </div>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `
New Contact Form Submission

Name: ${data.name}
Email: ${data.email}

Message:
${data.message}

---
This message was sent from your portfolio contact form.
Reply to: ${data.email}
      `,
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Email sent successfully:", info.messageId);
    return true;
  } catch (error) {
    console.error("❌ Error sending email:", error);
    return false;
  }
}

// Optional: Send confirmation email to the sender
export async function sendConfirmationEmail(data: EmailData): Promise<boolean> {
  try {
    const transporter = createTransporter();
    
    if (!transporter) {
      return false;
    }

    const mailOptions = {
      from: `"Lakshana Sampath" <${EMAIL_CONFIG.smtpUser}>`,
      to: data.email,
      subject: "Thank you for contacting me!",
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
            }
            .header {
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              color: white;
              padding: 30px;
              border-radius: 10px;
              text-align: center;
            }
            .content {
              padding: 30px 0;
            }
            .footer {
              text-align: center;
              color: #666;
              font-size: 12px;
              margin-top: 30px;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h2>✨ Thank You for Reaching Out!</h2>
            </div>
            <div class="content">
              <p>Hi ${data.name},</p>
              
              <p>Thank you for contacting me through my portfolio website. I've received your message and will get back to you as soon as possible.</p>
              
              <p><strong>Your message:</strong></p>
              <p style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; border-left: 3px solid #667eea;">
                ${data.message}
              </p>
              
              <p>I typically respond within 24-48 hours. If your inquiry is urgent, feel free to reach out to me directly at lakshanasampath916@gmail.com.</p>
              
              <p>Best regards,<br>
              <strong>Lakshana Sampath</strong></p>
            </div>
            <div class="footer">
              <p>This is an automated confirmation email from lakshanasampath.com</p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log("✅ Confirmation email sent to:", data.email);
    return true;
  } catch (error) {
    console.error("❌ Error sending confirmation email:", error);
    return false;
  }
}
