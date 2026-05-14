const axios = require("axios");

console.log("🔧 Loading Brevo API email utility...");

const BREVO_API_KEY = process.env.EMAIL_PASS;
const BREVO_API_URL = "https://api.brevo.com/v3/smtp/email";

// Send email to admin
const sendSlipUploadNotification = async (orderId, username, totalAmount) => {
  console.log("📧 Sending email to admin via Brevo API...");
  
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
          <a href="https://books-heaven-frontend.vercel.app/all-orders" 
             style="background-color: #eab308; color: black; padding: 10px 20px; text-decoration: none; border-radius: 5px;">
            Go to Admin Panel
          </a>
        </div>
      `,
    };
    
    const response = await axios.post(BREVO_API_URL, data, {
      headers: {
        "api-key": BREVO_API_KEY,
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
    });
    
    console.log("✅ Admin email sent via API! Message ID:", response.data.messageId);
    return true;
  } catch (error) {
    console.error("❌ Email API error:", error.response?.data?.message || error.message);
    return false;
  }
};

// Send email to user
const sendPaymentVerifiedEmail = async (userEmail, username, orderId) => {
  console.log("📧 Sending verification email to user via Brevo API...");
  
  try {
    const data = {
      sender: { email: process.env.EMAIL_USER, name: "BooksHeaven" },
      to: [{ email: userEmail, name: username }],
      subject: "✅ Payment Verified - BooksHeaven",
      htmlContent: `
        <div style="font-family: Arial, sans-serif;">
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
    
    const response = await axios.post(BREVO_API_URL, data, {
      headers: {
        "api-key": BREVO_API_KEY,
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
    });
    
    console.log("✅ User email sent via API! Message ID:", response.data.messageId);
    return true;
  } catch (error) {
    console.error("❌ User email API error:", error.response?.data?.message || error.message);
    return false;
  }
};

module.exports = {
  sendSlipUploadNotification,
  sendPaymentVerifiedEmail,
};