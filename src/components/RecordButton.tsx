import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Video, Square, Play } from "lucide-react";
import { motion } from "framer-motion";

interface RecordButtonProps {
  isRecording: boolean;
  onStartRecording: () => void;
  onStopRecording: () => void;
  recordedBlob: Blob | null;
  error: string | null;
}

export function RecordButton({
  isRecording,
  onStartRecording,
  onStopRecording,
  recordedBlob,
  error
}: RecordButtonProps) {
  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardContent className="p-8 text-center">
        <div className="space-y-6">
          <div className="mx-auto w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
            <Video className="h-12 w-12 text-primary" />
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">Record Your Presentation</h3>
            <p className="text-muted-foreground">
              Click the button below to start recording your video presentation
            </p>
          </div>

          {error && (
            <div className="bg-destructive/10 text-destructive p-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="flex justify-center">
            {!isRecording ? (
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  onClick={onStartRecording}
                  className="bg-red-500 hover:bg-red-600 text-white px-8 py-3"
                >
                  <Video className="mr-2 h-5 w-5" />
                  Start Recording
                </Button>
              </motion.div>
            ) : (
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  onClick={onStopRecording}
                  variant="outline"
                  className="border-red-500 text-red-500 hover:bg-red-50 px-8 py-3"
                >
                  <Square className="mr-2 h-5 w-5" />
                  Stop Recording
                </Button>
              </motion.div>
            )}
          </div>

          {isRecording && (
            <div className="flex items-center justify-center space-x-2 text-red-500">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
              <span className="font-medium">Recording in progress...</span>
            </div>
          )}

          {recordedBlob && (
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
              <div className="flex items-center justify-center space-x-2 text-green-600 dark:text-green-400">
                <Play className="h-4 w-4" />
                <span className="font-medium">Recording completed successfully!</span>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}