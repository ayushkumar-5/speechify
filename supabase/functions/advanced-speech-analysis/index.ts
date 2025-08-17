import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.7.1';
import { HfInference } from 'https://esm.sh/@huggingface/inference@2.3.2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface AnalysisRequest {
  analysisId: string;
  audioData: string; // base64 encoded audio
  fileName: string;
}

interface AnalysisResult {
  overallScore: number;
  duration: string;
  wordCount: number;
  fillerWords: Record<string, number>;
  fillerUsagePercent: number;
  speakingSpeedWPM: number;
  pauseFrequency: number;
  transcript: string;
  suggestions: string[];
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log('Starting advanced speech analysis...');
    
    const { analysisId, audioData, fileName }: AnalysisRequest = await req.json();
    
    if (!analysisId || !audioData) {
      throw new Error('Missing analysisId or audioData');
    }

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Update status to transcribing
    await supabase
      .from('video_analyses')
      .update({ status: 'transcribing' })
      .eq('id', analysisId);

    console.log('Step 1: Starting transcription with Whisper...');
    
    // Initialize Hugging Face
    const hf = new HfInference(Deno.env.get('HUGGING_FACE_ACCESS_TOKEN'));
    
    // Convert base64 to blob for Whisper
    const binaryData = Uint8Array.from(atob(audioData), c => c.charCodeAt(0));
    const audioBlob = new Blob([binaryData], { type: 'audio/wav' });
    
    // Transcribe with Whisper
    const transcriptionResult = await hf.automaticSpeechRecognition({
      data: audioBlob,
      model: 'openai/whisper-large-v3'
    });
    
    const transcript = transcriptionResult.text;
    console.log('Transcription completed, length:', transcript.length);

    // Update status to analyzing
    await supabase
      .from('video_analyses')
      .update({ 
        status: 'analyzing',
        transcript: transcript
      })
      .eq('id', analysisId);

    console.log('Step 2: Sending to OpenRouter for analysis...');
    
    // Prepare the LLM prompt
    const prompt = `You are a speech coach assistant.

Given the following transcript from a video presentation, analyze the speech in depth and return the following structured output:

1. Overall Score (0–100) based on clarity, fluency, pacing, filler word usage, and pauses.
2. Duration in minutes (estimate if not provided).
3. Total Word Count.
4. List of all filler words used (e.g., "um", "uh", "like", "you know") with their frequency counts.
5. Filler Word Usage % = (filler words / total words) * 100
6. Speaking Speed over time (in words per minute – WPM). If timestamps aren't available, give average WPM.
7. Pause Frequency Distribution – count the number of long pauses ("...", "--", silence).
8. Full Transcript.
9. Top 3 personalized suggestions to improve this speaker's delivery.

Return the response as a clean, parseable JSON object with the following structure:
{
  "overallScore": number,
  "duration": "X.X minutes",
  "wordCount": number,
  "fillerWords": { "um": number, "uh": number, "like": number },
  "fillerUsagePercent": number,
  "speakingSpeedWPM": number,
  "pauseFrequency": number,
  "transcript": "full transcript text",
  "suggestions": ["suggestion 1", "suggestion 2", "suggestion 3"]
}

Transcript:
${transcript}`;

    // Call OpenRouter API
    const openRouterResponse = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${Deno.env.get('OPENROUTER_API_KEY')}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': Deno.env.get('SITE_URL') || 'https://speechify-pro.lovableproject.com',
        'X-Title': Deno.env.get('SITE_NAME') || 'Speechify Pro'
      },
      body: JSON.stringify({
        model: 'mistralai/mistral-7b-instruct:free',
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 2000,
        temperature: 0.7
      })
    });

    if (!openRouterResponse.ok) {
      const errorText = await openRouterResponse.text();
      throw new Error(`OpenRouter API error: ${openRouterResponse.status} - ${errorText}`);
    }

    const llmResult = await openRouterResponse.json();
    const analysisText = llmResult.choices[0].message.content;
    
    console.log('LLM analysis completed');
    
    // Parse the JSON response
    let analysisData: AnalysisResult;
    try {
      // Extract JSON from the response (in case there's extra text)
      const jsonMatch = analysisText.match(/\{[\s\S]*\}/);
      const jsonString = jsonMatch ? jsonMatch[0] : analysisText;
      analysisData = JSON.parse(jsonString);
    } catch (parseError) {
      console.error('Failed to parse LLM response:', parseError);
      console.log('Raw LLM response:', analysisText);
      
      // Fallback analysis if parsing fails
      const words = transcript.split(' ').length;
      const fillerWordsList = ['um', 'uh', 'like', 'you know', 'so', 'actually'];
      const fillerCounts: Record<string, number> = {};
      let totalFillers = 0;
      
      fillerWordsList.forEach(filler => {
        const regex = new RegExp(`\\b${filler}\\b`, 'gi');
        const matches = transcript.match(regex) || [];
        fillerCounts[filler] = matches.length;
        totalFillers += matches.length;
      });
      
      analysisData = {
        overallScore: Math.max(60, 90 - (totalFillers / words) * 100),
        duration: `${Math.ceil(words / 150)} minutes`,
        wordCount: words,
        fillerWords: fillerCounts,
        fillerUsagePercent: (totalFillers / words) * 100,
        speakingSpeedWPM: 150,
        pauseFrequency: (transcript.match(/[.!?]/g) || []).length,
        transcript: transcript,
        suggestions: [
          "Practice reducing filler words like 'um' and 'uh'",
          "Work on maintaining consistent pacing throughout your speech",
          "Use strategic pauses instead of filler words for emphasis"
        ]
      };
    }

    console.log('Step 3: Saving analysis results...');
    
    // Update the analysis record with results
    const { error: updateError } = await supabase
      .from('video_analyses')
      .update({
        status: 'completed',
        analysis_data: analysisData,
        updated_at: new Date().toISOString()
      })
      .eq('id', analysisId);

    if (updateError) throw updateError;

    console.log('Analysis completed successfully for:', analysisId);

    // Send email notification
    try {
      await supabase.functions.invoke('send-analysis-notification', {
        body: { analysisId }
      });
      console.log('Email notification sent');
    } catch (emailError) {
      console.error('Failed to send email notification:', emailError);
      // Don't fail the whole process if email fails
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        analysisId,
        analysis: analysisData 
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );

  } catch (error) {
    console.error('Error in advanced-speech-analysis function:', error);
    
    return new Response(
      JSON.stringify({ 
        error: error.message,
        stack: error.stack 
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});