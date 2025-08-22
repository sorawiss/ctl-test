import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2';


// AWS SES Configuration
const sesClient = new SESv2Client({
    region: process.env.AWS_REGION || 'ap-southeast-1',
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
    },
});


// Environment configuration
const env = {
    FROM_EMAIL: process.env.FROM_EMAIL || 'test@sorawiss.com',
    ADMIN_EMAIL: process.env.ADMIN_EMAIL || 'sorawit.bunnee@gmail.com',
} as const;


// Types
interface CustomerData {
    name: string;
    email: string;
    message: string;
}


// Send notification email to admin
//--------------------------------
export async function sendNotificationEmail(customerData: CustomerData) {
    const notificationContent = `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${customerData.name}</p>
        <p><strong>Email:</strong> ${customerData.email}</p>
        <p><strong>Title:</strong>Notification</p>
        <p><strong>Message:</strong></p>
        <p>${customerData.message}</p>
    `;

    const notificationCommand = new SendEmailCommand({
        FromEmailAddress: env.FROM_EMAIL,
        Destination: {
            ToAddresses: [env.ADMIN_EMAIL],
        },
        Content: {
            Simple: {
                Subject: {
                    Data: `Notification: New Contact Form Submission`,
                    Charset: 'UTF-8',
                },
                Body: {
                    Html: {
                        Data: notificationContent,
                        Charset: 'UTF-8',
                    },
                },
            },
        },
        ReplyToAddresses: [customerData.email],
    });

    return sesClient.send(notificationCommand);
}


// Send confirmation email to customer
//--------------------------------
export async function sendConfirmationEmail(customerData: CustomerData) {
    const confirmationContent = `
        <h2>Thank you for contacting us!</h2>
        <p>Dear ${customerData.name},</p>
        <p>We have received your inquiry and will get back to you soon.</p>
        <hr>
        <h3>Your Message Details:</h3>
        <p><strong>Title:</strong>Confirmation</p>
        <p><strong>Message:</strong></p>
        <p>${customerData.message}</p>
    `;

    const confirmationCommand = new SendEmailCommand({
        FromEmailAddress: env.FROM_EMAIL,
        Destination: {
            ToAddresses: [customerData.email],
        },
        Content: {
            Simple: {
                Subject: {
                    Data: `Thank you for your inquiry`,
                    Charset: 'UTF-8',
                },
                Body: {
                    Html: {
                        Data: confirmationContent,
                        Charset: 'UTF-8',
                    },
                },
            },
        },
    });

    return sesClient.send(confirmationCommand);
}


// Send both emails
//--------------------------------
export async function sendBothEmails(customerData: CustomerData) {
    try {
        await Promise.all([
            sendNotificationEmail(customerData),
            sendConfirmationEmail(customerData)
        ]);
        return { success: true };
    } catch (error) {
        throw error;
    }
}
