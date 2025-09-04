// Email template for email verification
const verifyEmailTemplate = (otp) => {
  return `
    <div style="font-family: 'Helvetica Neue', Arial, sans-serif; color: #333; background: linear-gradient(135deg, #f4f4f4 0%, #e0e7ff 100%); margin: 0; padding: 40px 0;">
      <div style="width: 100%; max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 30px; border-radius: 12px; box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15); animation: fadeIn 1s ease-in;">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #1e40af; font-size: 28px; font-weight: bold; animation: slideInDown 0.8s ease-out;">Welcome to ChatWeb</h1>
          <p style="color: #555; font-size: 16px; animation: fadeIn 1.2s ease-in;">Please verify your email to unlock your account.</p>
        </div>
        <div style="text-align: center;">
          <p style="color: #333; font-size: 16px; line-height: 1.6;">Thank you for joining us! Use the code below to complete your registration:</p>
          <p style="margin: 20px 0;">
            <span style="display: inline-block; background: linear-gradient(45deg, #1e40af, #3b82f6); color: white; padding: 15px 35px; font-size: 24px; font-weight: bold; border-radius: 8px; letter-spacing: 2px; animation: bounceIn 0.8s ease-out;">${otp}</span>
          </p>
          <p style="color: #666; font-size: 14px;">If you didn’t sign up, feel free to ignore this email.</p>
        </div>
        <div style="margin-top: 30px; text-align: center; font-size: 14px; color: #777;">
          <p>Got questions? Reach out to our support team anytime.</p>
          <p style="font-weight: bold;">Best, <br> The ChatWeb Team</p>
        </div>
      </div>
      <style>
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideInDown {
          from { transform: translateY(-20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes bounceIn {
          0% { transform: scale(0.8); opacity: 0; }
          60% { transform: scale(1.1); opacity: 1; }
          100% { transform: scale(1); }
        }
        @media only screen and (max-width: 600px) {
          div[style*="max-width: 600px"] { padding: 20px !important; }
          h1 { font-size: 24px !important; }
          span[style*="font-size: 24px"] { font-size: 20px !important; padding: 12px 25px !important; }
        }
      </style>
    </div>`;
};


// Email template for password reset
const resetPassTemplate = (randomString, email) => {
  return `
    <div style="font-family: Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding: 0;">
      <table role="presentation" cellpadding="0" cellspacing="0" style="width: 100%; background-color: #f4f4f4; padding: 20px 0;">
        <tr>
          <td align="center">
            <table role="presentation" cellpadding="0" cellspacing="0" style="width: 100%; max-width: 600px; background-color: #ffffff; padding: 20px; border-radius: 8px;">
              <tr>
                <td style="text-align: center; padding-bottom: 20px;">
                  <h2 style="color: #333333; font-size: 24px;">Forgot Your Password?</h2>
                </td>
              </tr>
              <tr>
                <td style="padding-bottom: 20px; color: #333333; font-size: 16px; line-height: 1.5;">
                  <p>Hello</p>
                  <p>We received a request to reset the password for your account. If you didn't request this change, please ignore this email.</p>
                  <p>To reset your password, click the button below:</p>
                </td>
              </tr>
              <tr>
                <td align="center" style="padding-bottom: 20px;">
                  <a href="${process.env.BASE_URL}/api/v1/auth/resetpassword/${randomString}?email=${email}" style="background-color: #007bff; color: #ffffff; padding: 12px 25px; text-decoration: none; border-radius: 5px; font-size: 16px; display: inline-block;">Reset Your Password</a>
                </td>
              </tr>
              <tr>
                <td style="color: #666666; font-size: 14px; text-align: center;">
                  <p>This link will expire in 10 min for security reasons.</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </div>`;
};

module.exports = { verifyEmailTemplate, resetPassTemplate };
