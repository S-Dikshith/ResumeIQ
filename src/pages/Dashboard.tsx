import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { FileText, LogOut, BarChart3, User } from "lucide-react";
import ResumeInput from "@/components/ResumeInput";
import ScoreCard from "@/components/ScoreCard";
import KeywordCharts from "@/components/KeywordCharts";
import SuggestionsCard from "@/components/SuggestionsCard";
import ResumeHighlight from "@/components/ResumeHighlight";
import DownloadReport from "@/components/DownloadReport";
import RoleComparisonTable from "@/components/RoleComparisonTable";
import RadarChartComponent from "@/components/RadarChart";
import { MultiRoleResult } from "@/lib/resumeAnalyzer";

const Dashboard = () => {
  const { user, isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();
  const [result, setResult] = useState<MultiRoleResult | null>(null);

  useEffect(() => {
    if (!isLoggedIn) navigate("/login");
  }, [isLoggedIn, navigate]);

  if (!isLoggedIn) return null;

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col shrink-0 hidden md:flex">
        <div className="flex items-center gap-2 px-6 py-5 border-b border-sidebar-border">
          <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
            <FileText className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-display text-lg font-bold text-sidebar-foreground">ResumeIQ</span>
        </div>
        <nav className="flex-1 px-4 py-4 space-y-1">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-sidebar-accent text-sidebar-accent-foreground text-sm font-medium">
            <BarChart3 className="w-4 h-4" /> Analyzer
          </div>
        </nav>
        <div className="px-4 py-4 border-t border-sidebar-border">
          <div className="flex items-center gap-3 px-3 py-2 mb-2">
            <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center">
              <User className="w-4 h-4 text-primary-foreground" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">{user?.name}</p>
              <p className="text-xs text-sidebar-foreground/60 truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={() => { logout(); navigate("/"); }}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
          >
            <LogOut className="w-4 h-4" /> Log out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto">
        <div className="md:hidden flex items-center justify-between px-4 py-3 border-b bg-card">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg gradient-primary flex items-center justify-center">
              <FileText className="w-3.5 h-3.5 text-primary-foreground" />
            </div>
            <span className="font-display text-lg font-bold">ResumeIQ</span>
          </div>
          <button onClick={() => { logout(); navigate("/"); }} className="text-sm text-muted-foreground hover:text-foreground">
            <LogOut className="w-5 h-5" />
          </button>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Resume Analyzer</h1>
            <p className="text-muted-foreground text-sm mt-1">Paste a resume and select a job role to get an instant skill-match analysis.</p>
          </div>

          <ResumeInput onResult={setResult} />

          {result && (
            <div className="space-y-6">
              {/* Score + Charts */}
              <div className="grid lg:grid-cols-3 gap-6">
                <ScoreCard result={result.selectedResult} />
                <div className="lg:col-span-2">
                  <KeywordCharts result={result.selectedResult} />
                </div>
              </div>

              {/* Role comparison table + Radar */}
              <div className="grid lg:grid-cols-2 gap-6">
                <RoleComparisonTable allResults={result.allResults} bestRole={result.bestRole} />
                <RadarChartComponent allResults={result.allResults} />
              </div>

              {/* Suggestions + Resume preview */}
              <div className="grid lg:grid-cols-2 gap-6">
                <SuggestionsCard result={result.selectedResult} />
                <ResumeHighlight result={result.selectedResult} />
              </div>

              <DownloadReport result={result.selectedResult} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
