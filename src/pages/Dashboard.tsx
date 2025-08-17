import { Navbar } from "@/components/Navbar";
import { Sidebar } from "@/components/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Video, Upload, Clock, BarChart3 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { supabase } from '@/integrations/supabase/client';
import { User, Session } from '@supabase/supabase-js';
import { toast } from 'sonner';

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [analyses, setAnalyses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        
        if (!session) {
          navigate('/auth');
          return;
        }
        
        // Fetch user's analyses
        fetchAnalyses();
      }
    );

    // Cleanup subscription on unmount
    return () => subscription?.unsubscribe();
  }, [navigate]);

  const fetchAnalyses = async () => {
    if (!user) return;
    
    try {
      const { data, error } = await supabase
        .from('video_analyses')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(10);

      if (error) {
        console.error('Error fetching analyses:', error);
        toast.error('Failed to load analyses');
      } else {
        setAnalyses(data || []);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Refresh analyses when user changes
  useEffect(() => {
    if (user) {
      fetchAnalyses();
    }
  }, [user]);

  if (!user) {
    return null; // Will redirect to auth
  }

  const totalAnalyses = analyses.length;
  const completedAnalyses = analyses.filter(a => a.status === 'completed').length;
  const averageScore = completedAnalyses > 0 
    ? Math.round(analyses
        .filter(a => a.status === 'completed' && a.analysis_data?.overallScore)
        .reduce((sum, a) => sum + (a.analysis_data.overallScore || 0), 0) / completedAnalyses)
    : 0;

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
            <div className="mb-8">
              <h1 className="text-3xl font-semibold mb-2">Dashboard</h1>
              <p className="text-muted-foreground">
                Welcome back! Track your presentation progress and improve your speaking skills.
              </p>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <Card className="relative overflow-hidden">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2">
                    <Upload className="h-5 w-5" />
                    Upload Video
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Upload a video file to get detailed speech analysis and feedback
                  </p>
                  <Button asChild className="w-full">
                    <Link to="/upload">Choose File</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="relative overflow-hidden">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2">
                    <Video className="h-5 w-5" />
                    Record Presentation
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Record directly in your browser for instant speech coaching
                  </p>
                  <Button asChild variant="outline" className="w-full">
                    <Link to="/record">Start Recording</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Analyses</CardTitle>
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{totalAnalyses}</div>
                  <p className="text-xs text-muted-foreground">
                    {completedAnalyses} completed
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Average Score</CardTitle>
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{averageScore}</div>
                  <p className="text-xs text-muted-foreground">
                    {averageScore >= 80 ? "Excellent" : averageScore >= 60 ? "Good" : "Keep practicing"}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">This Month</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {analyses.filter(a => {
                      const analysisDate = new Date(a.created_at);
                      const now = new Date();
                      return analysisDate.getMonth() === now.getMonth() && analysisDate.getFullYear() === now.getFullYear();
                    }).length}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    New analyses
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Analyses */}
            <Card className="col-span-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Recent Analyses
                </CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="text-center py-8 text-muted-foreground">
                    Loading your analyses...
                  </div>
                ) : analyses.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <p className="mb-4">No analyses yet. Upload your first video to get started!</p>
                    <Button asChild>
                      <Link to="/upload">Upload Video</Link>
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {analyses.map((analysis) => {
                      const score = analysis.analysis_data?.overallScore || analysis.analysis_data?.score;
                      const statusColors = {
                        completed: "bg-green-500",
                        processing: "bg-yellow-500", 
                        transcribing: "bg-blue-500",
                        analyzing: "bg-purple-500",
                        failed: "bg-red-500"
                      };
                      
                      return (
                        <div
                          key={analysis.id}
                          className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                          onClick={() => navigate(`/results/${analysis.id}`)}
                        >
                          <div className="flex items-center gap-4">
                            <div 
                              className={`w-3 h-3 rounded-full ${statusColors[analysis.status as keyof typeof statusColors] || statusColors.failed}`}
                            />
                            <div>
                              <h4 className="font-medium">{analysis.title}</h4>
                              <p className="text-sm text-muted-foreground">
                                {new Date(analysis.created_at).toLocaleDateString()} • 
                                Status: {analysis.status.charAt(0).toUpperCase() + analysis.status.slice(1)}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            {score && (
                              <div className="text-2xl font-bold">{score}</div>
                            )}
                            {analysis.status === 'completed' && score && (
                              <div className="text-xs text-muted-foreground">Score</div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </main>
      </div>
    </div>
  );
}