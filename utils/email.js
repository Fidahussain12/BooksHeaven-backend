const nodemailer = require("nodemailer");

console.log("🔧 Loading Brevo email utility...");
console.log("EMAIL_USER:", process.env.EMAIL_USER);

// Brevo SMTP Configuration
const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

console.log("📧 Brevo email configured");

// Send email to admin when user uploads payment slip
const sendSlipUploadNotification = async (orderId, username, totalAmount) => {
  console.log("📧 sendSlipUploadNotification called!");
  console.log("Order ID:", orderId);
  console.log("Username:", username);
  console.log("Total:", totalAmount);
  
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL,
      subject: "🔔 New Payment Slip Uploaded - BooksHeaven",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px;">
          <h2 style="color: #eab308;">📥 New Payment Slip Uploaded</h2>
          <p><strong>Customer:</strong> ${username}</p>
          <p><strong>Order ID:</strong> ${orderId}</p>
          <p><strong>Amount:</strong> Rs. ${totalAmount}</p>
          <p><strong>Status:</strong> Pending Verification</p>
          <hr />
          <p>Please login to admin panel to verify this payment.</p>
          <a href="https://books-heaven-frontend.vercel.app/all-orders" 
             style="background-color: #eab308; color: black; padding: 10px 20px; text-decoration: none; border-radius: 5px;">
            Go to Admin Panel
          </a>
        </div>
      `,
    };
    
    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Admin email sent! Message ID:", info.messageId);
    return true;
  } catch (error) {
    console.error("❌ Admin email error:", error.message);
    return false;
  }
};

// Send email to user when payment is verified
const sendPaymentVerifiedEmail = async (userEmail, username, orderId) => {
  console.log("📧 sendPaymentVerifiedEmail called!");
  console.log("To:", userEmail);
  console.log("Username:", username);
  
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: userEmail,
      subject: "✅ Payment Verified - BooksHeaven",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px;">
          <h2 style="color: #22c55e;">✅ Payment Verified Successfully!</h2>
          <p>Dear <strong>${username}</strong>,</p>
          <p>Your payment for order <strong>${orderId}</strong> has been verified.</p>
          <p>You can now download your books from your order history.</p>
          <hr />
          <a href="https://books-heaven-frontend.vercel.app/profile/orderHistory" 
             style="background-color: #22c55e; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">
            📥 Download Your Books
          </a>
          <p style="margin-top: 20px;">Thank you for shopping with us!</p>
        </div>
      `,
    };
    
    const info = await transporter.sendMail(mailOptions);
    console.log("✅ User email sent! Message ID:", info.messageId);
    return true;
  } catch (error) {
    console.error("❌ User email error:", error.message);
    return false;
  }
};

module.exports = {
  sendSlipUploadNotification,
  sendPaymentVerifiedEmail,
};