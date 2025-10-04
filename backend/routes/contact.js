import express from 'express'
import nodemailer from 'nodemailer'
import { body, validationResult } from 'express-validator'
import rateLimit from 'express-rate-limit'

const router = express.Router()

// Rate limiting for contact form (more restrictive)
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 3, // limit each IP to 3 contact form submissions per windowMs
  message: 'Too many contact form submissions, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
})

// Create email transporter
const createTransporter = () => {
  if (process.env.EMAIL_HOST) {
    // SMTP configuration
    return nodemailer.createTransporter({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT || 587,
      secure: process.env.EMAIL_PORT == 465, // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })
  } else {
    // Fallback to console logging in development
    return nodemailer.createTransporter({
      streamTransport: true,
      newline: 'unix',
      buffer: true
    })
  }
}

// @route   POST /api/contact
// @desc    Send contact form email
// @access  Public (with rate limiting)
router.post('/', [
  contactLimiter,
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('message').trim().isLength({ min: 10 }).withMessage('Message must be at least 10 characters'),
  body('company').optional().trim(),
  body('budget').optional().trim()
], async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array()
      })
    }

    const { name, email, message, company, budget } = req.body

    // Create email content
    const emailContent = `
      New Contact Form Submission from Fluxo Website
      
      Name: ${name}
      Email: ${email}
      ${company ? `Company: ${company}` : ''}
      ${budget ? `Budget: ${budget}` : ''}
      
      Message:
      ${message}
      
      ---
      Sent from Fluxo Contact Form
      Time: ${new Date().toLocaleString()}
    `

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">New Contact Form Submission</h2>
        <div style="background: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          ${company ? `<p><strong>Company:</strong> ${company}</p>` : ''}
          ${budget ? `<p><strong>Budget:</strong> ${budget}</p>` : ''}
        </div>
        <div style="margin: 20px 0;">
          <h3>Message:</h3>
          <p style="background: white; padding: 15px; border-left: 4px solid #2563eb; margin: 10px 0;">${message.replace(/\n/g, '<br>')}</p>
        </div>
        <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
        <p style="color: #6b7280; font-size: 14px;">
          Sent from Fluxo Contact Form<br>
          ${new Date().toLocaleString()}
        </p>
      </div>
    `

    // Create transporter and send email
    const transporter = createTransporter()
    
    const mailOptions = {
      from: process.env.EMAIL_USER || 'noreply@fluxo.studio',
      to: process.env.CONTACT_EMAIL || process.env.EMAIL_USER || 'hello@fluxo.studio',
      replyTo: email,
      subject: `New Contact Form Submission from ${name}`,
      text: emailContent,
      html: htmlContent
    }

    if (process.env.EMAIL_HOST) {
      // Send actual email
      await transporter.sendMail(mailOptions)
      console.log('✅ Contact form email sent successfully')
    } else {
      // Log to console in development
      console.log('📧 Contact form submission (development mode):')
      console.log(emailContent)
    }

    // Send auto-reply to user
    const autoReplyOptions = {
      from: process.env.EMAIL_USER || 'noreply@fluxo.studio',
      to: email,
      subject: 'Thank you for contacting Fluxo',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">Thank you for reaching out!</h2>
          <p>Hi ${name},</p>
          <p>We've received your message and will get back to you within 24 hours.</p>
          <p>In the meantime, feel free to check out our <a href="${process.env.FRONTEND_URL || 'http://localhost:3000'}/blog" style="color: #2563eb;">latest blog posts</a> for insights and design tips.</p>
          <p>Best regards,<br>The Fluxo Team</p>
          <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
          <p style="color: #6b7280; font-size: 14px;">
            This is an automated response. Please do not reply to this email.
          </p>
        </div>
      `
    }

    if (process.env.EMAIL_HOST) {
      await transporter.sendMail(autoReplyOptions)
    }

    res.json({
      message: 'Thank you for your message. We\'ll get back to you within 24 hours.',
      success: true
    })

  } catch (error) {
    console.error('Contact form error:', error)
    res.status(500).json({ 
      message: 'Sorry, there was an error sending your message. Please try again or email us directly at hello@fluxo.studio.',
      success: false
    })
  }
})

// @route   GET /api/contact/test
// @desc    Test email configuration
// @access  Public (development only)
router.get('/test', async (req, res) => {
  if (process.env.NODE_ENV === 'production') {
    return res.status(404).json({ message: 'Not found' })
  }

  try {
    const transporter = createTransporter()
    
    if (process.env.EMAIL_HOST) {
      await transporter.verify()
      res.json({ message: 'Email configuration is working!' })
    } else {
      res.json({ message: 'Email configuration not set up (development mode)' })
    }
  } catch (error) {
    console.error('Email test error:', error)
    res.status(500).json({ 
      message: 'Email configuration error',
      error: error.message
    })
  }
})

export default router