export interface EmailData {
    name: string;
    email: string;
    message: string;
}

export interface EmailResponse {
    success: boolean;
    message?: string;
    error?: string;
}


export async function sendEmail(emailData: EmailData): Promise<EmailResponse> {
    try {
        const response = await fetch('/api/email', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(emailData),
        });

        const result = await response.json() as EmailResponse;
        return result;
    } catch (error) {
        console.error('Email sending error:', error);
        return {
            success: false,
            error: 'Network error: Failed to connect to server',
        };
    }
}
