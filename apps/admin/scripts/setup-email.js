#!/usr/bin/env node

/**
 * Email Setup Helper Script
 * 
 * This script helps guide users through email configuration setup
 * for the Symphony IDE authentication system.
 */

const readline = require('readline');
const fs = require('fs');
const path = require('path');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

function printHeader() {
  console.log('\n🎵 Symphony IDE - Email Configuration Setup');
  console.log('==========================================\n');
}

function printEmailProviders() {
  console.log('📧 Available Email Providers:\n');
  console.log('1. Gmail SMTP (Recommended for Development)');
  console.log('   - Free and reliable');
  console.log('   - Requires Gmail App Password');
  console.log('   - Good for testing and small projects\n');
  
  console.log('2. Resend (Recommended for Production)');
  console.log('   - Professional email service');
  console.log('   - 3,000 free emails/month');
  console.log('   - Great deliverability\n');
  
  console.log('3. SendGrid (Alternative)');
  console.log('   - High volume support');
  console.log('   - 100 free emails/day');
  console.log('   - Enterprise features\n');
}

function getGmailInstructions(email) {
  return `
📧 Gmail SMTP Configuration:

1. Enable 2-Factor Authentication:
   - Go to: https://myaccount.google.com/security
   - Enable 2-Step Verification

2. Generate App Password:
   - Go to: https://myaccount.google.com/apppasswords
   - Select "Mail" and generate password
   - Copy the 16-character password

3. Configure in Supabase:
   - Go to: https://supabase.com/dashboard/project/wcrnxqqcmjxdxlhxwjkk/auth/settings
   - Enable "Custom SMTP"
   - Use these settings:

   SMTP Host: smtp.gmail.com
   SMTP Port: 587
   SMTP User: ${email}
   SMTP Password: [Your Gmail App Password]
   Sender Name: Symphony IDE
   Sender Email: ${email}

4. Test Configuration:
   - Run: bun run dev
   - Visit: http://localhost:4321/test-email
   - Try signing up with your email
`;
}

function getResendInstructions() {
  return `
📧 Resend Configuration:

1. Sign up at Resend:
   - Go to: https://resend.com
   - Create account and verify email

2. Get API Key:
   - Go to Resend dashboard
   - Navigate to "API Keys"
   - Create new API key
   - Copy the API key

3. Configure in Supabase:
   - Go to: https://supabase.com/dashboard/project/wcrnxqqcmjxdxlhxwjkk/auth/settings
   - Enable "Custom SMTP"
   - Use these settings:

   SMTP Host: smtp.resend.com
   SMTP Port: 587
   SMTP User: resend
   SMTP Password: [Your Resend API Key]
   Sender Name: Symphony IDE
   Sender Email: noreply@resend.dev

4. Optional - Custom Domain:
   - Add your domain in Resend dashboard
   - Verify DNS records
   - Use custom email (e.g., noreply@yourdomain.com)

5. Test Configuration:
   - Run: bun run dev
   - Visit: http://localhost:4321/test-email
   - Try signing up with your email
`;
}

function getSendGridInstructions() {
  return `
📧 SendGrid Configuration:

1. Sign up at SendGrid:
   - Go to: https://sendgrid.com
   - Create account and verify

2. Create API Key:
   - Go to Settings → API Keys
   - Create API Key with "Mail Send" permissions
   - Copy the API key

3. Configure Sender Authentication:
   - Go to Settings → Sender Authentication
   - Verify your domain or single sender

4. Configure in Supabase:
   - Go to: https://supabase.com/dashboard/project/wcrnxqqcmjxdxlhxwjkk/auth/settings
   - Enable "Custom SMTP"
   - Use these settings:

   SMTP Host: smtp.sendgrid.net
   SMTP Port: 587
   SMTP User: apikey
   SMTP Password: [Your SendGrid API Key]
   Sender Name: Symphony IDE
   Sender Email: [Your verified sender email]

5. Test Configuration:
   - Run: bun run dev
   - Visit: http://localhost:4321/test-email
   - Try signing up with your email
`;
}

async function main() {
  try {
    printHeader();
    
    console.log('🚨 Current Issue:');
    console.log('Your Supabase project has high bounce rates, blocking email delivery.');
    console.log('Without custom SMTP, emails show sender as "onBoard" which looks unprofessional.\n');
    
    printEmailProviders();
    
    const choice = await question('Which email provider would you like to set up? (1-3): ');
    
    console.log('\n');
    
    switch (choice) {
      case '1':
        const email = await question('Enter your Gmail address (e.g., amrmuhamed86@gmail.com): ');
        console.log(getGmailInstructions(email.trim()));
        break;
        
      case '2':
        console.log(getResendInstructions());
        break;
        
      case '3':
        console.log(getSendGridInstructions());
        break;
        
      default:
        console.log('❌ Invalid choice. Please run the script again and choose 1, 2, or 3.');
        break;
    }
    
    console.log('\n📚 Additional Resources:');
    console.log('- Complete setup guide: docs/EMAIL_SETUP_COMPLETE.md');
    console.log('- Supabase configuration: docs/SUPABASE_EMAIL_SETUP.md');
    console.log('- Test page: http://localhost:4321/test-email (after running bun run dev)');
    
    console.log('\n✅ Next Steps:');
    console.log('1. Follow the instructions above');
    console.log('2. Configure SMTP in Supabase Dashboard');
    console.log('3. Test using the /test-email page');
    console.log('4. Verify emails show "Symphony IDE" as sender');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    rl.close();
  }
}

if (require.main === module) {
  main();
}

module.exports = { main };