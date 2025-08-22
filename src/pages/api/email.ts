import type { APIRoute } from 'astro';
import { sendBothEmails } from '../../utils/ses';
import type { EmailData } from '../../utils/email';


export const prerender = false;


// API Route
//--------------------------------
export const POST: APIRoute = async ({ request }) => {
    try {
        const body = await request.json() as EmailData;
        console.log(body);

        await sendBothEmails(body);

        // Return success response
        return new Response(
            JSON.stringify({
                success: true,
                message: 'Email sent successfully!',
            }),
            {
                status: 200,
                headers: {
                    'Content-Type': 'application/json',
                },
            }
        );
    } catch (error) {
        console.error('Email sending error:', error);

        const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';

        return new Response(
            JSON.stringify({
                success: false,
                error: `Failed to send email: ${errorMessage}`,
            }),
            {
                status: 500,
                headers: {
                    'Content-Type': 'application/json',
                },
            }
        );
    }
};


// Handle preflight CORS request
export const OPTIONS: APIRoute = async () => {
    return new Response(null, {
        status: 200,
        headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Expected-Headers': 'Content-Type',
        },
    });
};


