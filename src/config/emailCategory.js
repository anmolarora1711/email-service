const CATEGORIES = {
  OTP: {
    template: 'otp.ejs',
    defaultSubject: 'Your One-Time Password',
    requiredFields: ['otpCode', 'expiryMinutes', 'appName'],
  },
  WELCOME: {
    template: 'welcome.ejs',
    defaultSubject: 'Welcome to our platform!',
    requiredFields: ['userName', 'appName']
  },
  INVOICE: {
    template: 'invoice.ejs',
    defaultSubject: 'Your Invoice',
    requiredFields: ['userName', 'invoiceId', 'totalAmount', 'items', 'issueDate']
  },
  PASSWORD_RESET: {
    template: 'password-reset.ejs',
    defaultSubject: 'Reset your password',
    requiredFields: ['userName', 'resetLink', 'expiryMinutes']
  },
}

export default CATEGORIES;