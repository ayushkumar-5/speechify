import { Navbar } from "@/components/Navbar";
import { Sidebar } from "@/components/Sidebar";
import { RecordButton } from "@/components/RecordButton";
import { useMediaRecorder } from "@/hooks/useMediaRecorder";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { RotateCcw, TrendingUp } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";
import { User } from "@supabase/supabase-js";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

export default function Record() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [user, setUser] = useState<User | null>(null);
  const { isRecording, recordedBlob, startRecording, stopRecording, error } = useMediaRecorder();

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/auth');
        return;
      }
      setUser(user);
    };

    getUser();
  }, [navigate]);

  const handleAnalyze = async () => {
    if (!recordedBlob || !user) return;

    try {
      // Create analysis record in database
      const { data: analysis, error: dbError } = await supabase
        .from('video_analyses')
        .insert({
          user_id: user.id,
          title: `Recording from ${new Date().toLocaleDateString()}`,
          status: 'processing'
        })
        .select()
        .single();

      if (dbError) throw dbError;

      // Convert blob to base64
      const audioData = await convertBlobToBase64(recordedBlob);
      
      // Start advanced speech analysis
      const { error: analysisError } = await supabase.functions.invoke('advanced-speech-analysis', {
        body: { 
          analysisId: analysis.id,
          audioData: audioData,
          fileName: 'recording.webm'
        }
      });

      if (analysisError) throw analysisError;
      
      // Navigate to results
      navigate(`/results/${analysis.id}`);
    } catch (error) {
      console.error('Analysis failed:', error);
      toast({
        title: "Analysis Failed",
        description: "Failed to analyze your recording. Please try again.",
        variant: "destructive",
      });
    }
  };

  const convertBlobToBase64 = async (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="mb-8 text-center">
              <h1 className="text-3xl font-semibold mb-2">Record Your Presentation</h1>
              <p className="text-muted-foreground">
                Record your presentation directly in your browser and get instant feedback
              </p>
            </div>

            <RecordButton
              isRecording={isRecording}
              onStartRecording={startRecording}
              onStopRecording={stopRecording}
              recordedBlob={recordedBlob}
              error={error}
            />

            {recordedBlob && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-8 text-center"
              >
                <div className="bg-muted/50 rounded-lg p-6 mb-6">
                  <h3 className="font-semibold mb-2">Recording Preview</h3>
                  <video
                    src={URL.createObjectURL(recordedBlob)}
                    controls
                    className="w-full max-w-md mx-auto rounded-lg"
                  />
                </div>
                
                <div className="space-x-4">
                  <Button 
                    variant="outline"
                    onClick={() => window.location.reload()}
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Record Again
                  </Button>
                  <Button 
                    size="lg" 
                    onClick={handleAnalyze}
                    className="px-8"
                  >
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Analyze Recording
                  </Button>
                </div>
              </motion.div>
            )}

            <div className="mt-12 text-center">
              <div className="grid md:grid-cols-3 gap-4 text-sm text-muted-foreground">
                <div className="bg-muted/30 rounded-lg p-4">
                  <h4 className="font-medium text-foreground mb-2">💡 Tip 1</h4>
                  <p>Ensure good lighting and a quiet environment for best results</p>
                </div>
                <div className="bg-muted/30 rounded-lg p-4">
                  <h4 className="font-medium text-foreground mb-2">🎯 Tip 2</h4>
                  <p>Speak clearly and maintain eye contact with the camera</p>
                </div>
                <div className="bg-muted/30 rounded-lg p-4">
                  <h4 className="font-medium text-foreground mb-2">⏱️ Tip 3</h4>
                  <p>Keep your recording between 2-10 minutes for optimal analysis</p>
                </div>
              </div>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}