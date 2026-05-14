console.log("🔧 Email service disabled for Railway (external API blocked)");

const sendSlipUploadNotification = async (orderId, username, totalAmount) => {
  console.log(`📧 [Email Disabled] Would send email to admin:`);
  console.log(`   Order: ${orderId}, User: ${username}, Amount: Rs.${totalAmount}`);
  console.log(`   Admin would be notified to verify payment`);
  return true;
};

const sendPaymentVerifiedEmail = async (userEmail, username, orderId) => {
  console.log(`📧 [Email Disabled] Would send email to user: ${userEmail}`);
  console.log(`   Order: ${orderId} verified. User would be notified to download books`);
  return true;
};

module.exports = {
  sendSlipUploadNotification,
  sendPaymentVerifiedEmail,
};