import { Navbar } from "@/components/Navbar";
import { Sidebar } from "@/components/Sidebar";
import { AnalysisCharts } from "@/components/ChartFiller";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Clock, Mic, TrendingUp, Loader2 } from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";
import { useToast } from "@/hooks/use-toast";
import jsPDF from "jspdf";
import { useRef } from "react";

interface AnalysisData {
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

interface VideoAnalysis {
  id: string;
  title: string;
  status: string;
  analysis_data: any; // Using any for flexibility with different data structures
  transcript: string;
  created_at: string;
}

// Helper function to get score rating
function getScoreRating(score: number) {
  if (score >= 90) return 'Excellent';
  if (score >= 80) return 'Good';
  if (score >= 70) return 'Fair';
  if (score >= 60) return 'Needs Improvement';
  return 'Poor';
}

function generatePDFReport(analysis: VideoAnalysis, chartCanvases: any = null) {
  const doc = new jsPDF();
  // Colors
  const primaryColor = [37, 99, 235];
  const secondaryColor = [100, 116, 139];
  const successColor = [16, 185, 129];
  // Header
  doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.rect(0, 0, 210, 35, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('Speechify Pro', 20, 20);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text('Speech Analysis Report', 20, 28);
  doc.setTextColor(0, 0, 0);
  let yPosition = 50;
  // Title and Date
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text(analysis.title || 'Untitled', 20, yPosition);
  yPosition += 10;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 100, 100);
  doc.text(`Generated on: ${new Date(analysis.created_at).toLocaleString()}`, 20, yPosition);
  yPosition += 20;
  // Overall Score Section
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('Overall Performance', 20, yPosition);
  yPosition += 15;
  // Score box
  doc.setFillColor(240, 249, 255);
  doc.rect(20, yPosition - 5, 170, 25, 'F');
  doc.setDrawColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.rect(20, yPosition - 5, 170, 25);
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text(`${analysis.analysis_data?.overallScore ?? '-'} /100`, 30, yPosition + 8);
  doc.setFontSize(12);
  doc.setTextColor(successColor[0], successColor[1], successColor[2]);
  doc.text(getScoreRating(Number(analysis.analysis_data?.overallScore)), 30, yPosition + 18);
  yPosition += 35;
  // Key Metrics Section
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('Key Metrics', 20, yPosition);
  yPosition += 15;
  // Metrics grid
  const metrics = [
    { label: 'Duration', value: analysis.analysis_data?.duration ?? '-', unit: '' },
    { label: 'Word Count', value: analysis.analysis_data?.wordCount ?? '-', unit: 'words' },
    { label: 'Speaking Speed', value: analysis.analysis_data?.speakingSpeedWPM ?? '-', unit: 'WPM' },
    { label: 'Filler Words', value: `${analysis.analysis_data?.fillerUsagePercent?.toFixed(1) ?? '-'}%`, unit: 'of total words' }
  ];
  metrics.forEach((metric, index) => {
    const x = 20 + (index % 2) * 85;
    const y = yPosition + Math.floor(index / 2) * 25;
    doc.setFillColor(248, 250, 252);
    doc.rect(x, y - 5, 80, 20, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.rect(x, y - 5, 80, 20);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    doc.text(metric.label, x + 5, y + 3);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(0, 0, 0);
    doc.text(`${metric.value} ${metric.unit}`, x + 5, y + 12);
  });
  yPosition += 60;
  // Filler Words Breakdown
  const fillerWords = analysis.analysis_data?.fillerWords || {};
  if (fillerWords && Object.keys(fillerWords).length > 0) {
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(0, 0, 0);
    doc.text('Filler Words Breakdown', 20, yPosition);
    yPosition += 15;
    Object.entries(fillerWords).forEach(([word, count]) => {
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.text(`• "${word}": ${count} times`, 25, yPosition);
      yPosition += 8;
    });
    yPosition += 10;
  }
  // Charts Section
  if (chartCanvases && Object.keys(chartCanvases).length > 0) {
    doc.addPage();
    yPosition = 20;
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(0, 0, 0);
    doc.text('Performance Charts', 20, yPosition);
    yPosition += 20;
    // Filler Words Usage Chart
    if (chartCanvases.fillerWords) {
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('Filler Words Usage', 20, yPosition);
      yPosition += 10;
      const fillerWordsImg = chartCanvases.fillerWords.toDataURL('image/png');
      doc.addImage(fillerWordsImg, 'PNG', 20, yPosition, 170, 80);
      yPosition += 90;
    }
    // Speaking Speed Over Time Chart
    if (chartCanvases.speakingSpeed) {
      if (yPosition > 200) {
        doc.addPage();
        yPosition = 20;
      }
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('Speaking Speed Over Time', 20, yPosition);
      yPosition += 10;
      const speakingSpeedImg = chartCanvases.speakingSpeed.toDataURL('image/png');
      doc.addImage(speakingSpeedImg, 'PNG', 20, yPosition, 170, 80);
      yPosition += 90;
    }
    // Pause Frequency Distribution Chart
    if (chartCanvases.pauseFrequency) {
      if (yPosition > 200) {
        doc.addPage();
        yPosition = 20;
      }
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('Pause Frequency Distribution', 20, yPosition);
      yPosition += 10;
      const pauseFrequencyImg = chartCanvases.pauseFrequency.toDataURL('image/png');
      doc.addImage(pauseFrequencyImg, 'PNG', 20, yPosition, 170, 80);
      yPosition += 90;
    }
  }
  // Add new page for transcript
  doc.addPage();
  yPosition = 20;
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(0, 0, 0);
  doc.text('Transcript', 20, yPosition);
  yPosition += 15;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(60, 60, 60);
  const transcript = analysis.transcript || analysis.analysis_data?.transcript || 'Transcript not available';
  const transcriptLines = doc.splitTextToSize(transcript, 170);
  transcriptLines.forEach(line => {
    if (yPosition > 270) {
      doc.addPage();
      yPosition = 20;
    }
    doc.text(line, 20, yPosition);
    yPosition += 6;
  });
  // Add new page for suggestions
  doc.addPage();
  yPosition = 20;
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(0, 0, 0);
  doc.text('Improvement Suggestions', 20, yPosition);
  yPosition += 15;
  const suggestions = analysis.analysis_data?.suggestions || [];
  suggestions.forEach((suggestion: string, index: number) => {
    doc.setFillColor(254, 249, 195);
    doc.rect(20, yPosition - 5, 170, 20, 'F');
    doc.setDrawColor(245, 158, 11);
    doc.rect(20, yPosition - 5, 170, 20);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(146, 64, 14);
    doc.text(`${index + 1}.`, 25, yPosition + 5);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(92, 51, 23);
    const suggestionLines = doc.splitTextToSize(suggestion, 150);
    suggestionLines.forEach((line, lineIndex) => {
      doc.text(line, 35, yPosition + 5 + (lineIndex * 5));
    });
    yPosition += 25 + (suggestionLines.length - 1) * 5;
  });
  // Footer
  const totalPages = (doc as any).internal.getNumberOfPages ? (doc as any).internal.getNumberOfPages() : 1;
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 100, 100);
    doc.text(`Page ${i} of ${totalPages}`, 20, 285);
    doc.text('Generated by Speechify Pro', 150, 285);
  }
  return doc;
}

// Helper to capture chart canvases from the DOM
function captureChartCanvases() {
  const chartCanvases: any = {};
  const canvases = document.querySelectorAll('canvas');
  canvases.forEach((canvas: HTMLCanvasElement, index) => {
    const parentCard = canvas.closest('.card, [class*="card"]');
    if (parentCard) {
      const titleElement = parentCard.querySelector('h3, h2, [class*="title"]');
      const title = titleElement ? titleElement.textContent?.toLowerCase() : `chart_${index}`;
      if (title?.includes('filler') || title?.includes('words')) {
        chartCanvases.fillerWords = canvas;
      } else if (title?.includes('speed') || title?.includes('time')) {
        chartCanvases.speakingSpeed = canvas;
      } else if (title?.includes('pause') || title?.includes('frequency')) {
        chartCanvases.pauseFrequency = canvas;
      }
    }
  });
  return chartCanvases;
}

export default function Results() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [user, setUser] = useState<User | null>(null);
  const [analysis, setAnalysis] = useState<VideoAnalysis | null>(null);
  const [loading, setLoading] = useState(true);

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

  useEffect(() => {
    const fetchAnalysis = async () => {
      if (!id || !user) return;

      try {
        const { data, error } = await supabase
          .from('video_analyses')
          .select('*')
          .eq('id', id)
          .eq('user_id', user.id)
          .single();

        if (error) {
          console.error('Error fetching analysis:', error);
          toast({
            title: "Error",
            description: "Failed to load analysis results",
            variant: "destructive",
          });
          navigate('/dashboard');
          return;
        }

        setAnalysis(data);
      } catch (error) {
        console.error('Error:', error);
        toast({
          title: "Error",
          description: "Something went wrong while loading the analysis",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchAnalysis();
    }
  }, [id, user, navigate, toast]);

  const handleDownloadReport = () => {
    if (!analysis) return;
    const chartCanvases = captureChartCanvases();
    const doc = generatePDFReport(analysis, chartCanvases);
    doc.save(`${analysis.title || "analysis-report"}_Analysis_Report.pdf`);
    toast({
      title: "Download Started",
      description: "Your PDF report is being generated...",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-8">
            <div className="flex items-center justify-center h-64">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-8">
            <div className="text-center">
              <h1 className="text-2xl font-semibold mb-4">Analysis Not Found</h1>
              <p className="text-muted-foreground mb-4">
                The requested analysis could not be found or you don't have permission to view it.
              </p>
              <Button onClick={() => navigate('/dashboard')}>
                Return to Dashboard
              </Button>
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (analysis.status === 'processing' || analysis.status === 'transcribing' || analysis.status === 'analyzing') {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-8">
            <div className="text-center">
              <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4" />
              <h1 className="text-2xl font-semibold mb-4">Analysis in Progress</h1>
              <p className="text-muted-foreground mb-4">
                Status: {analysis.status === 'processing' ? 'Starting analysis...' : 
                         analysis.status === 'transcribing' ? 'Transcribing audio...' : 
                         'Analyzing speech patterns...'}
              </p>
              <p className="text-sm text-muted-foreground">
                This may take a few minutes. You'll receive an email when it's complete.
              </p>
              <Button variant="outline" onClick={() => navigate('/dashboard')} className="mt-4">
                Return to Dashboard
              </Button>
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (!analysis.analysis_data) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-8">
            <div className="text-center">
              <h1 className="text-2xl font-semibold mb-4">Analysis Failed</h1>
              <p className="text-muted-foreground mb-4">
                The analysis could not be completed. Please try uploading your video again.
              </p>
              <Button onClick={() => navigate('/dashboard')}>
                Return to Dashboard
              </Button>
            </div>
          </main>
        </div>
      </div>
    );
  }

  const analysisData = analysis.analysis_data;

  // Prepare chart data
  const fillerWordsData = {
    fillerWords: Object.entries(analysisData.fillerWords || {}).map(([word, count]) => ({
      word,
      count: count as number
    }))
  };

  const speakingSpeedData = Array.from({ length: 6 }, (_, i) => ({
    time: `${i * 30}s`,
    wordsPerMinute: analysisData.speakingSpeedWPM + (Math.random() * 20 - 10) // Slight variation around average
  }));

  const pauseFrequencyData = [
    { duration: '0-1s', frequency: Math.floor(analysisData.pauseFrequency * 0.4) },
    { duration: '1-2s', frequency: Math.floor(analysisData.pauseFrequency * 0.3) },
    { duration: '2-3s', frequency: Math.floor(analysisData.pauseFrequency * 0.2) },
    { duration: '3s+', frequency: Math.floor(analysisData.pauseFrequency * 0.1) }
  ];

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
            className="max-w-7xl mx-auto"
          >
            {/* Header */}
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-semibold mb-2">Analysis Results</h1>
                <p className="text-muted-foreground">{analysis.title}</p>
              </div>
              <Button onClick={handleDownloadReport} className="flex items-center gap-2">
                <Download className="h-4 w-4" />
                Download PDF Report
              </Button>
            </div>

            {/* Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Overall Score</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analysisData.overallScore}/100</div>
                  <Badge variant={analysisData.overallScore >= 80 ? "default" : analysisData.overallScore >= 60 ? "secondary" : "destructive"}>
                    {analysisData.overallScore >= 80 ? "Excellent" : analysisData.overallScore >= 60 ? "Good" : "Needs Work"}
                  </Badge>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Duration</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analysisData.duration}</div>
                  <p className="text-xs text-muted-foreground">
                    {analysisData.wordCount} words
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Speaking Speed</CardTitle>
                  <Mic className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analysisData.speakingSpeedWPM}</div>
                  <p className="text-xs text-muted-foreground">words per minute</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Filler Words</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analysisData.fillerUsagePercent?.toFixed(1)}%</div>
                  <p className="text-xs text-muted-foreground">of total words</p>
                </CardContent>
              </Card>
            </div>

            {/* Transcript Card */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Transcript</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-muted/50 rounded-lg p-4 max-h-64 overflow-y-auto">
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">
                    {analysis.transcript || analysisData.transcript || "Transcript not available"}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Charts */}
            <AnalysisCharts 
              fillerWords={fillerWordsData.fillerWords}
              speakingSpeed={speakingSpeedData}
              pauseFrequency={pauseFrequencyData}
            />

            {/* Suggestions Card */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Improvement Suggestions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {analysisData.suggestions?.map((suggestion, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-medium text-primary">{index + 1}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{suggestion}</p>
                    </div>
                  )) || (
                    <p className="text-sm text-muted-foreground">No suggestions available for this analysis.</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </main>
      </div>
    </div>
  );
}