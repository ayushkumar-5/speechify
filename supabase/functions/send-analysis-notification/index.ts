import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.51.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface EmailRequest {
  analysisId: string;
  userEmail: string;
  analysisTitle: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(
      JSON.stringify({ error: 'Method not allowed' }),
      { status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  try {
    const sendgridApiKey = Deno.env.get('SENDGRID_API_KEY');
    if (!sendgridApiKey) {
      throw new Error('SendGrid API key not configured');
    }

    const { analysisId, userEmail, analysisTitle }: EmailRequest = await req.json();

    if (!analysisId || !userEmail || !analysisTitle) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Sending email notification for analysis:', analysisId);

    // Send email via SendGrid
    const emailResponse = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${sendgridApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        personalizations: [
          {
            to: [{ email: userEmail }],
            subject: 'Your Speechify Pro Analysis is Ready! 🎤'
          }
        ],
        from: {
          email: Deno.env.get('FROM_EMAIL') || 'no-reply@speechifypro.com',
          name: Deno.env.get('SITE_NAME') || 'Speechify Pro'
        },
        content: [
          {
            type: 'text/html',
            value: `
              <div style="font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #ffffff;">
                <div style="text-align: center; margin-bottom: 40px;">
                  <div style="width: 60px; height: 60px; background: linear-gradient(135deg, #14B8A6, #059669); border-radius: 12px; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 20px;">
                    <span style="color: white; font-size: 24px; font-weight: bold;">S</span>
                  </div>
                  <h1 style="color: #1f2937; font-size: 28px; font-weight: 600; margin: 0;">Speechify Pro</h1>
                </div>
                
                <div style="background: linear-gradient(135deg, #f0fdfa, #f6ffff); border: 1px solid #a7f3d0; border-radius: 12px; padding: 30px; margin-bottom: 30px;">
                  <h2 style="color: #065f46; font-size: 24px; font-weight: 600; margin: 0 0 16px 0;">🎉 Your Analysis is Complete!</h2>
                  <p style="color: #047857; font-size: 16px; margin: 0 0 20px 0;">
                    Great news! We've finished analyzing your presentation "<strong>${analysisTitle}</strong>" and your detailed feedback is now available.
                  </p>
                  
                  <div style="background-color: white; border-radius: 8px; padding: 20px; margin: 20px 0;">
                    <h3 style="color: #1f2937; font-size: 18px; font-weight: 600; margin: 0 0 12px 0;">What You'll Find in Your Report:</h3>
                    <ul style="color: #4b5563; font-size: 14px; margin: 0; padding-left: 20px;">
                      <li style="margin-bottom: 8px;">📊 <strong>Speaking Analytics:</strong> Detailed breakdown of your speech patterns, pace, and clarity</li>
                      <li style="margin-bottom: 8px;">🎯 <strong>Filler Word Analysis:</strong> Identification and frequency of "um," "uh," and other filler words</li>
                      <li style="margin-bottom: 8px;">⏱️ <strong>Timing Insights:</strong> Analysis of pauses, speaking speed, and rhythm</li>
                      <li style="margin-bottom: 8px;">💡 <strong>Improvement Suggestions:</strong> Personalized recommendations to enhance your presentation skills</li>
                      <li>📈 <strong>Performance Score:</strong> Overall rating with areas of strength and improvement</li>
                    </ul>
                  </div>
                  
                  <div style="text-align: center; margin-top: 30px;">
                    <a href="${Deno.env.get('SITE_URL') || 'https://speechify-pro.vercel.app'}/results/${analysisId}" 
                       style="display: inline-block; background: linear-gradient(135deg, #14B8A6, #059669); color: white; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 16px; box-shadow: 0 4px 12px rgba(20, 184, 166, 0.25);">
                      📋 View Your Analysis Report
                    </a>
                  </div>
                </div>
                
                <div style="border-top: 1px solid #e5e7eb; padding-top: 20px; text-align: center;">
                  <p style="color: #6b7280; font-size: 14px; margin: 0 0 10px 0;">
                    Keep practicing and improving your presentation skills with Speechify Pro!
                  </p>
                  <p style="color: #9ca3af; font-size: 12px; margin: 0;">
                    If you have any questions, feel free to reach out to our support team.
                  </p>
                </div>
              </div>
            `
          }
        ]
      })
    });

    if (!emailResponse.ok) {
      const errorText = await emailResponse.text();
      console.error('SendGrid error:', errorText);
      throw new Error(`SendGrid API error: ${emailResponse.status}`);
    }

    console.log('Email sent successfully for analysis:', analysisId);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Email notification sent successfully' 
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );

  } catch (error: any) {
    console.error('Error in send-analysis-notification function:', error);
    return new Response(
      JSON.stringify({ 
        error: error.message || 'Failed to send email notification',
        details: error.toString()
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
};

serve(handler);