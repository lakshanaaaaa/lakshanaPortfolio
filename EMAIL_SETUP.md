# Email Setup Guide for Contact Form

Your contact form is now configured to send emails! Follow these steps to complete the setup.

## 🚀 Quick Setup

### Step 1: Create a `.env` file

Create a `.env` file in the root directory (same level as `package.json`):

```bash
# Copy the example file
cp .env.example .env
```

### Step 2: Configure Gmail App Password

#### For Gmail Users:

1. **Enable 2-Factor Authentication**
   - Go to: https://myaccount.google.com/security
   - Enable 2-Step Verification

2. **Generate App Password**
   - Go to: https://myaccount.google.com/apppasswords
   - Select "Mail" and "Other (Custom name)"
   - Name it "Portfolio Contact Form"
   - Click "Generate"
   - Copy the 16-character password

3. **Update `.env` file**
   ```env
   RECIPIENT_EMAIL=lakshanasampath916@gmail.com
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=lakshanasampath916@gmail.com
   SMTP_PASS=your-16-char-app-password
   ```

### Step 3: Restart Your Server

```bash
npm run dev
```

## 📧 How It Works

When someone submits the contact form:

1. **You receive an email** with:
   - Sender's name
   - Sender's email (as reply-to)
   - Their message
   - Beautiful HTML formatting

2. **Sender receives confirmation** (optional):
   - Thank you message
   - Copy of their message
   - Your contact information

## 🔧 Alternative Email Providers

### Using Outlook/Hotmail:
```env
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_USER=your-email@outlook.com
SMTP_PASS=your-password
```

### Using Custom SMTP:
```env
SMTP_HOST=mail.yourdomain.com
SMTP_PORT=587
SMTP_USER=contact@yourdomain.com
SMTP_PASS=your-password
```

### Using SendGrid (Recommended for Production):
```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=your-sendgrid-api-key
```

## 🧪 Testing

1. Start your server: `npm run dev`
2. Go to: http://localhost:5050
3. Fill out the contact form
4. Check your email inbox!

## ⚠️ Important Notes

- **Never commit `.env` file** to Git (it's already in `.gitignore`)
- **Use App Passwords** for Gmail (not your regular password)
- **Check spam folder** if you don't receive emails
- **Email sending is optional** - form still works without it

## 🐛 Troubleshooting

### "Email credentials not configured" warning
- Make sure `.env` file exists
- Check that `SMTP_USER` and `SMTP_PASS` are set
- Restart the server after creating `.env`

### Emails not arriving
- Check spam/junk folder
- Verify App Password is correct
- Try sending a test email from Gmail settings
- Check server console for error messages

### Gmail blocking sign-in
- Enable 2-Factor Authentication
- Use App Password (not regular password)
- Allow less secure apps (not recommended)

## 📝 Customization

### Disable confirmation emails to sender:
In `server/routes.ts`, comment out:
```typescript
// await sendConfirmationEmail({...});
```

### Change email template:
Edit `server/email.ts` - modify the HTML in `mailOptions.html`

### Add more fields:
1. Update form in `client/src/components/Contact.tsx`
2. Update schema in `shared/schema.ts`
3. Update email template in `server/email.ts`

## 🚀 Production Deployment

For production (Vercel, Netlify, etc.):

1. Add environment variables in your hosting platform
2. Use a reliable email service (SendGrid, Mailgun, AWS SES)
3. Consider rate limiting to prevent spam
4. Add CAPTCHA for additional security

## 📞 Support

If you need help:
- Check server console for error messages
- Verify all environment variables are set
- Test with a simple email first
- Check email provider's documentation
