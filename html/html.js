module.exports = (signup, OTP)=> `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>TCA ACADEMY</title>
</head>
<body width="100%">
    <div align="center">
    <header>
        <img src="https://www.the-curve.africa/assets/curve1-a21fb9d4.png" alt="" width="200px" height="200px">
    </header>
    <h1>Confirm Your Email</h1>
    <p>Hello ${signup.fullName},

To verify your email for <strong>TCA-onboarding</strong>, please enter this verification code: <br><br>

${OTP}
<br><br>
This code is valid for 5 minutes. Please refrain from sharing it with others to maintain the security of your account. <br>

To ensure our emails reach your inbox and don’t go to spam, add our email address to your contacts or safe sender list in your email client. <br>
This will help you stay updated with important information from us. <br>

Best regards,
TCA Team
</p>
</div>
    
</body>
</html>`