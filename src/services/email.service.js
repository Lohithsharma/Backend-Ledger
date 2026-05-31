const nodemailer = require("nodemailer");
const { google } = require("googleapis");

const OAuth2 = google.auth.OAuth2;

// Create OAuth Client
const oauth2Client = new OAuth2(
    process.env.CLIENT_ID,
    process.env.CLIENT_SECRET,
    "https://developers.google.com/oauthplayground"
);

// Set Refresh Token
oauth2Client.setCredentials({
    refresh_token: process.env.REFRESH_TOKEN
});

// Create Transporter
async function createTransporter() {

    const accessToken = await oauth2Client.getAccessToken();

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            type: "OAuth2",
            user: process.env.EMAIL_USER,
            clientId: process.env.CLIENT_ID,
            clientSecret: process.env.CLIENT_SECRET,
            refreshToken: process.env.REFRESH_TOKEN,
            accessToken: accessToken.token
        }
    });

    return transporter;
}

// Verify email server on startup
(async () => {

    try {

        console.log("Checking email server connection...");

        const transporter = await createTransporter();

        await transporter.verify();

        console.log("Email server is ready");

    } catch (error) {

        console.log("Email server connection failed");

        console.log(error);

    }

})();

// Send Email Function
const sendEmail = async (to, subject, text, html) => {

    try {

        const transporter = await createTransporter();

        const info = await transporter.sendMail({
            from: `"Backend Ledger" <${process.env.EMAIL_USER}>`,
            to,
            subject,
            text,
            html
        });

        console.log("Email sent:", info.messageId);

    } catch (error) {

        console.log("Error sending email:", error);

    }
};

// Registration Email
async function sendRegistrationEmail(userEmail, name) {

    const subject = "Welcome to Backend Ledger!";

    const text = `
Hello ${name},

Thank you for registering at Backend Ledger.
We're excited to have you on board!

Best regards,
Backend Ledger Team
`;

    const html = `
<p>Hello ${name},</p>

<p>
Thank you for registering at Backend Ledger.
We're excited to have you on board!
</p>

<p>
Best regards,<br>
Backend Ledger Team
</p>
`;

    await sendEmail(userEmail, subject, text, html);
}

// Transaction Success Email
async function sendTransactionEmail(
    userEmail,
    name,
    amount,
    toAccount
) {

    const subject = "Transaction Alert from Backend Ledger";

    const text = `
Hello ${name},

A transaction of amount ${amount}
has been made to account ${toAccount}.

If you did not authorize this transaction,
please contact support immediately.

Best regards,
Backend Ledger Team
`;

    const html = `
<p>Hello ${name},</p>

<p>
A transaction of amount <b>${amount}</b>
has been made to account <b>${toAccount}</b>.
</p>

<p>
If you did not authorize this transaction,
please contact support immediately.
</p>

<p>
Best regards,<br>
Backend Ledger Team
</p>
`;

    await sendEmail(userEmail, subject, text, html);
}

// Transaction Failed Email
async function sendTransactionFailureEmail(
    userEmail,
    name,
    amount,
    toAccount
) {

    const subject = "Transaction Failed";

    const text = `
Hello ${name},

Your transaction of amount ${amount}
to account ${toAccount} has failed.

Please check your balance and try again.

Best regards,
Backend Ledger Team
`;

    const html = `
<p>Hello ${name},</p>

<p>
Your transaction of amount <b>${amount}</b>
to account <b>${toAccount}</b> has failed.
</p>

<p>
Please check your balance and try again.
</p>

<p>
Best regards,<br>
Backend Ledger Team
</p>
`;

    await sendEmail(userEmail, subject, text, html);
}

module.exports = {
    sendRegistrationEmail,
    sendTransactionEmail,
    sendTransactionFailureEmail
};