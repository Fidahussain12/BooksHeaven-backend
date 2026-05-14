// Force IPv4 to fix ENETUNREACH error
const dns = require('dns');
dns.setDefaultResultOrder('ipv4first');

const axios = require("axios");

console.log("🔧 Loading Brevo API email utility (IPv4 forced)...");

// Brevo API endpoint
const BREVO_API_KEY = process.env.EMAIL_PASS;
const BREVO_API_URL = "https://api.brevo.com/v3/smtp/email";

// Send email to admin
const sendSlipUploadNotification = async (orderId, username, totalAmount) => {
  console.log("📧 Sending email to admin via Brevo API...");
  console.log("Order ID:", orderId);
  console.log("Username:", username);
  console.log("Total:", totalAmount);
  
  try {
    const data = {
      sender: { email: process.env.EMAIL_USER, name: "BooksHeaven" },
      to: [{ email: process.env.ADMIN_EMAIL, name: "Admin" }],
      subject: "🔔 New Payment Slip Uploaded - BooksHeaven",
      htmlContent: `
        <div style="font-family: Arial, sans-serif;">
          <h2 style="color: #eab308;">📥 New Payment Slip Uploaded</h2>
          <p><strong>Customer:</strong> ${username}</p>
          <p><strong>Order ID:</strong> ${orderId}</p>
          <p><strong>Amount:</strong> Rs. ${totalAmount}</p>
          <p><strong>Status:</strong> Pending Verification</p>
          <hr />
          <p>Please login to admin panel to verify this payment.</p>
          <a href="https://books-heaven-frontend.vercel.app/all-orders">Go to Admin Panel</a>
        </div>
      `,
    };
    
    const response = await axios.post(BREVO_API_URL, data, {
      headers: {
        "api-key": BREVO_API_KEY,
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      timeout: 30000, // 30 seconds timeout
    });
    
    console.log("✅ Admin email sent! Message ID:", response.data.messageId);
    return true;
  } catch (error) {
    console.error("❌ Email error:", error.message);
    if (error.response) {
      console.error("API Response:", error.response.data);
    }
    return false;
  }
};

// Send email to user
const sendPaymentVerifiedEmail = async (userEmail, username, orderId) => {
  console.log("📧 Sending verification email to user...");
  
  try {
    const data = {
      sender: { email: process.env.EMAIL_USER, name: "BooksHeaven" },
      to: [{ email: userEmail, name: username }],
      subject: "✅ Payment Verified - BooksHeaven",
      htmlContent: `
        <div style="font-family: Arial, sans-serif;">
          <h2 style="color: #22c55e;">✅ Payment Verified!</h2>
          <p>Dear ${username},</p>
          <p>Your payment for order ${orderId} has been verified.</p>
          <p>You can now download your books.</p>
          <a href="https://books-heaven-frontend.vercel.app/profile/orderHistory">Download Books</a>
        </div>
      `,
    };
    
    const response = await axios.post(BREVO_API_URL, data, {
      headers: {
        "api-key": BREVO_API_KEY,
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      timeout: 30000,
    });
    
    console.log("✅ User email sent! Message ID:", response.data.messageId);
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