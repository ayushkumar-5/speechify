import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Sidebar } from "@/components/Sidebar";
import { UploadCard } from "@/components/UploadCard";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { supabase } from '@/integrations/supabase/client';
import { User, Session } from '@supabase/supabase-js';
import { toast } from 'sonner';

export default function Upload() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        
        if (!session?.user) {
          navigate('/auth');
        }
      }
    );

    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      
      if (!session?.user) {
        navigate('/auth');
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setUploadProgress(0);
  };

  const convertVideoToBase64Audio = async (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleAnalyze = async () => {
    if (!selectedFile || !user) return;

    setIsUploading(true);
    
    try {
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      // Create analysis record in database
      const { data: analysis, error: dbError } = await supabase
        .from('video_analyses')
        .insert({
          user_id: user.id,
          title: selectedFile.name.replace(/\.[^/.]+$/, ""), // Remove file extension
          status: 'processing',
          analysis_data: {
            originalFileName: selectedFile.name,
            fileSize: selectedFile.size,
            uploadDate: new Date().toISOString()
          }
        })
        .select()
        .single();

      if (dbError) throw dbError;

      // Convert video file to audio and prepare for analysis
      const audioData = await convertVideoToBase64Audio(selectedFile);
      
      // Start advanced speech analysis
      const { data: analysisResponse, error: analysisError } = await supabase.functions.invoke('advanced-speech-analysis', {
        body: { 
          analysisId: analysis.id,
          audioData: audioData,
          fileName: selectedFile.name
        }
      });

      if (analysisError) {
        console.error('Analysis failed:', analysisError);
        // Update status to failed
        await supabase
          .from('video_analyses')
          .update({ status: 'failed' })
          .eq('id', analysis.id);
        throw new Error('Speech analysis failed');
      }

      clearInterval(progressInterval);
      setUploadProgress(100);
      
      toast.success('Analysis complete! Check your email for notification.');
      
      // Navigate to results
      setTimeout(() => {
        navigate(`/results/${analysis.id}`);
      }, 1000);
      
    } catch (error) {
      console.error('Upload failed:', error);
      toast.error('Failed to process video. Please try again.');
      setIsUploading(false);
      setUploadProgress(0);
    }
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
              <h1 className="text-3xl font-semibold mb-2">Upload Your Presentation</h1>
              <p className="text-muted-foreground">
                Upload your video file and get detailed analysis of your speaking performance
              </p>
            </div>

            <UploadCard
              onFileSelect={handleFileSelect}
              isUploading={isUploading}
              uploadProgress={uploadProgress}
            />

            {selectedFile && !isUploading && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-8 text-center"
              >
                <div className="bg-muted/50 rounded-lg p-4 mb-6">
                  <p className="font-medium">{selectedFile.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>
                
                <Button 
                  size="lg" 
                  onClick={handleAnalyze}
                  className="px-8"
                >
                  Analyze Video
                </Button>
              </motion.div>
            )}

            {isUploading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-8 text-center"
              >
                <p className="text-muted-foreground">
                  Processing your video... This may take a few minutes.
                </p>
              </motion.div>
            )}
          </motion.div>
        </main>
      </div>
    </div>
  );
}