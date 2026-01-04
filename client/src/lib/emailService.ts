// Email Service - Resend with DEBUG LOGGING
// This version shows exactly what's happening with the API key

interface SendOTPEmailParams {
  email: string;
  otp: string;
  userName?: string;
  isRegistration?: boolean;
}

export async function sendOTPEmail({ 
  email, 
  otp, 
  userName = 'User',
  isRegistration = false 
}: SendOTPEmailParams) {
  console.log('📧 Sending email via Resend...');
  console.log('   To:', email);
  console.log('   Type:', isRegistration ? 'Registration' : 'Login');
  
  // DEBUG: Show all environment variables
  console.log('🔍 DEBUG - Environment Variables:');
  console.log('   All env:', import.meta.env);
  console.log('   MODE:', import.meta.env.MODE);
  console.log('   DEV:', import.meta.env.DEV);
  
  try {
    const apiKey = import.meta.env.VITE_RESEND_API_KEY;
    
    // DEBUG: Show API key details
    console.log('🔍 DEBUG - API Key Check:');
    console.log('   Raw value:', apiKey);
    console.log('   Type:', typeof apiKey);
    console.log('   Is undefined?', apiKey === undefined);
    console.log('   Is null?', apiKey === null);
    console.log('   Is empty string?', apiKey === '');
    console.log('   Length:', apiKey?.length);
    console.log('   First 10 chars:', apiKey?.substring(0, 10));

    if (!apiKey) {
      console.error('❌ API key is falsy (undefined/null/empty)');
      logOTPToConsole(email, otp, isRegistration);
      return { success: false, error: 'No API key configured' };
    }

    console.log('✅ API key exists!');

    try {
      console.log('📦 Importing Resend package...');
      const { Resend } = await import('resend');
      console.log('✅ Resend package imported');
      
      console.log('🔧 Creating Resend client...');
      const resend = new Resend(apiKey);
      console.log('✅ Resend client created');

      const subject = isRegistration 
        ? '🎉 Welcome to VAARA - Verify Your Email' 
        : '🔐 Your VAARA Login Code';

      const htmlContent = createEmailHTML(email, otp, userName, isRegistration, subject);
      const textContent = createEmailText(email, otp, userName, isRegistration);

      const fromEmail = 'VAARA <connect@myvaara.com>';
      
      console.log('📨 Calling Resend API...');
      console.log('   From:', fromEmail);
      console.log('   To:', email);
      console.log('   Subject:', subject);

      const { data, error } = await resend.emails.send({
        from: fromEmail,
        to: [email],
        subject: subject,
        html: htmlContent,
        text: textContent,
      });

      if (error) {
        console.error('❌ Resend API Error:', error);
        console.error('❌ Error type:', typeof error);
        console.error('❌ Error details:', JSON.stringify(error, null, 2));
        logOTPToConsole(email, otp, isRegistration);
        return { success: false, error };
      }

      console.log('✅✅✅ EMAIL SENT SUCCESSFULLY! ✅✅✅');
      console.log('📧 Email ID:', data?.id);
      console.log('📬 Sent to:', email);
      console.log('📨 From:', fromEmail);
      console.log('🎉 Check your inbox!');
      
      logOTPToConsole(email, otp, isRegistration);
      
      return { success: true, data };

    } catch (emailError: any) {
      console.error('❌ Email Service Error:', emailError);
      console.error('   Message:', emailError.message);
      console.error('   Stack:', emailError.stack);
      logOTPToConsole(email, otp, isRegistration);
      return { success: false, error: emailError.message };
    }

  } catch (error: any) {
    console.error('❌ General Error:', error);
    console.error('   Message:', error.message);
    console.error('   Stack:', error.stack);
    logOTPToConsole(email, otp, isRegistration);
    return { success: false, error: error.message };
  }
}

// Console log for backup
export function logOTPToConsole(email: string, otp: string, isRegistration: boolean = false) {
  console.log(`
╔════════════════════════════════════════╗
║     ${isRegistration ? 'REGISTRATION' : 'LOGIN'} OTP VERIFICATION     ║
╠════════════════════════════════════════╣
║ Email: ${email.padEnd(31)}║
║ OTP:   ${otp.padEnd(31)}║
║ Valid for: 5 minutes                   ║
║ Type: ${(isRegistration ? 'Registration' : 'Login').padEnd(32)}║
╠════════════════════════════════════════╣
║ 📧 Check your email inbox             ║
║ 🔍 Also check spam/junk folder        ║
║ 💡 Use this OTP if email not received ║
╚════════════════════════════════════════╝
  `);
}

// Create HTML email with VAARA branding
function createEmailHTML(email: string, otp: string, userName: string, isRegistration: boolean, subject: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${subject}</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5;">
  <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
    <div style="text-align: center; margin-bottom: 40px;">
      <div style="background: #FF6B35; width: 80px; height: 80px; margin: 0 auto 20px; border-radius: 16px; display: inline-flex; align-items: center; justify-content: center;">
        <span style="color: white; font-size: 48px; font-weight: bold;">V</span>
      </div>
      <h1 style="color: #492c28; margin: 0; font-size: 32px;">VAARA</h1>
      <p style="color: #666; margin: 10px 0 0; font-size: 16px;">3D Printing Excellence</p>
    </div>

    <div style="background: white; border-radius: 12px; padding: 40px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
      ${isRegistration ? `
        <h2 style="color: #492c28; margin: 0 0 10px; font-size: 24px;">Welcome to VAARA! 🎉</h2>
        <p style="color: #666; margin: 0 0 30px; font-size: 16px; line-height: 1.5;">
          Hi ${userName},<br><br>
          Thank you for registering! Please verify your email address to get started with custom 3D printing.
        </p>
      ` : `
        <h2 style="color: #492c28; margin: 0 0 10px; font-size: 24px;">Your Login Code 🔐</h2>
        <p style="color: #666; margin: 0 0 30px; font-size: 16px; line-height: 1.5;">
          Hi ${userName},<br><br>
          Here's your one-time password to login to VAARA:
        </p>
      `}

      <div style="background: linear-gradient(135deg, #FF6B35 0%, #ff8c42 100%); border-radius: 12px; padding: 30px; text-align: center; margin-bottom: 30px;">
        <p style="color: white; margin: 0 0 10px; font-size: 14px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase;">Your Verification Code</p>
        <div style="background: white; border-radius: 8px; padding: 20px; display: inline-block;">
          <p style="margin: 0; font-size: 48px; font-weight: bold; color: #492c28; letter-spacing: 8px; font-family: 'Courier New', monospace;">
            ${otp}
          </p>
        </div>
      </div>

      <div style="background: #fff8f5; border-left: 4px solid #FF6B35; padding: 16px 20px; border-radius: 4px; margin-bottom: 30px;">
        <p style="margin: 0; color: #492c28; font-size: 14px; line-height: 1.6;">
          <strong>⏱️ This code expires in 5 minutes</strong><br>
          • Enter this code on the verification page<br>
          • Do not share this code with anyone<br>
          • If you didn't request this, please ignore this email
        </p>
      </div>
    </div>

    <div style="text-align: center; margin-top: 40px; padding-top: 30px; border-top: 1px solid #e0e0e0;">
      <p style="color: #999; font-size: 14px; margin: 0 0 10px;">
        This email was sent by VAARA<br>
        Premium 3D Printing Services
      </p>
      <p style="color: #999; font-size: 12px; margin: 0;">
        Need help? Contact us at <a href="mailto:connect@myvaara.com" style="color: #FF6B35; text-decoration: none;">connect@myvaara.com</a>
      </p>
      <p style="color: #999; font-size: 12px; margin: 10px 0 0;">
        © ${new Date().getFullYear()} VAARA. All rights reserved.
      </p>
    </div>
  </div>
</body>
</html>
  `;
}

function createEmailText(email: string, otp: string, userName: string, isRegistration: boolean): string {
  return `
${isRegistration ? 'Welcome to VAARA!' : 'Your VAARA Login Code'}

Hi ${userName},

Your verification code is: ${otp}

This code will expire in 5 minutes.

${isRegistration ? 'Please enter this code to verify your email and complete your registration.' : 'Please enter this code to login to your account.'}

If you didn't request this code, please ignore this email.

---
VAARA - Premium 3D Printing Services
Need help? Contact us at connect@myvaara.com
© ${new Date().getFullYear()} VAARA. All rights reserved.
  `;
}