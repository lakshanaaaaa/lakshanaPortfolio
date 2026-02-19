# 🚀 Quick Start: Email Setup

## ✅ What's Been Done

Your contact form now sends emails! Here's what was added:

1. ✅ **Email service** (`server/email.ts`) - Handles sending emails
2. ✅ **Nodemailer** - Email library installed
3. ✅ **Beautiful HTML emails** - Professional email templates
4. ✅ **Confirmation emails** - Automatic reply to senders
5. ✅ **Updated routes** - Contact form now triggers emails

## 🎯 What You Need to Do

### Option 1: Quick Setup (5 minutes)

1. **Create `.env` file** in the root directory:
   ```bash
   RECIPIENT_EMAIL=lakshanasampath916@gmail.com
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=lakshanasampath916@gmail.com
   SMTP_PASS=your-app-password-here
   ```

2. **Get Gmail App Password**:
   - Go to: https://myaccount.google.com/apppasswords
   - Enable 2FA if not already enabled
   - Create app password for "Mail"
   - Copy the 16-character password
   - Paste it as `SMTP_PASS` in `.env`

3. **Restart server**:
   ```bash
   npm run dev
   ```

4. **Test it**:
   - Go to http://localhost:5050
   - Fill out contact form
   - Check your email!

### Option 2: Skip Email (For Now)

The contact form still works without email setup! Messages are stored in memory. You can add email later.

## 📧 What Happens When Someone Contacts You

1. **You receive an email** at `lakshanasampath916@gmail.com` with:
   - 👤 Sender's name
   - 📧 Sender's email (you can reply directly)
   - 💬 Their message
   - 🎨 Beautiful HTML formatting

2. **Sender receives confirmation** with:
   - ✨ Thank you message
   - 📝 Copy of their message
   - ⏰ Expected response time

## 🔒 Security Notes

- ✅ `.env` is in `.gitignore` (won't be committed)
- ✅ Use App Password (not your real Gmail password)
- ✅ Never share your `.env` file
- ✅ Email credentials are server-side only

## 📖 Full Documentation

See `EMAIL_SETUP.md` for:
- Detailed setup instructions
- Alternative email providers
- Troubleshooting guide
- Customization options

## 🎉 You're All Set!

Your portfolio now has a fully functional contact form with email notifications!
