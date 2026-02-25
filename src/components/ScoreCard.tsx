import { AnalysisResult } from "@/lib/resumeAnalyzer";
import { Trophy, TrendingUp, TrendingDown, Minus, Gauge } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface Props {
  result: AnalysisResult;
}

const ScoreCard = ({ result }: Props) => {
  const strengthColor =
    result.strength === "Strong Match"
      ? "text-success"
      : result.strength === "Moderate Match"
      ? "text-warning"
      : "text-destructive";

  const StrengthIcon =
    result.strength === "Strong Match"
      ? TrendingUp
      : result.strength === "Moderate Match"
      ? Minus
      : TrendingDown;

  const strokeClass = result.score > 70 ? "stroke-success" : result.score > 40 ? "stroke-warning" : "stroke-destructive";
  const improvStrokeClass = result.improvementScore > 70 ? "stroke-success" : result.improvementScore > 40 ? "stroke-warning" : "stroke-destructive";

  return (
    <div className="bg-card rounded-xl border border-border shadow-card p-6 flex flex-col items-center justify-center text-center space-y-4">
      {/* Animated score circle */}
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="relative w-32 h-32">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle cx="50" cy="50" r="42" fill="none" strokeWidth="8" className="stroke-muted" />
                <circle
                  cx="50" cy="50" r="42" fill="none" strokeWidth="8"
                  strokeDasharray={`${(result.score / 100) * 263.9} 263.9`}
                  strokeLinecap="round"
                  className={`${strokeClass} transition-all duration-1000 ease-out`}
                  style={{ animation: "score-fill 1s ease-out forwards" }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-foreground">{result.score}%</span>
                <span className="text-[10px] text-muted-foreground">Match</span>
              </div>
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p className="text-xs max-w-xs">Weighted match score: core skills count 2x, secondary skills 1x.</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <div className={`flex items-center gap-1.5 text-sm font-semibold ${strengthColor}`}>
        <StrengthIcon className="w-4 h-4" /> {result.strength}
      </div>

      {/* Improvement score */}
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="flex items-center gap-2 bg-muted rounded-lg px-3 py-2 w-full">
              <Gauge className="w-4 h-4 text-primary shrink-0" />
              <div className="flex-1">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Improvement Score</span>
                  <span className="font-semibold text-foreground">{result.improvementScore}%</span>
                </div>
                <div className="h-1.5 bg-border rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ${
                      result.improvementScore > 70 ? "bg-success" : result.improvementScore > 40 ? "bg-warning" : "bg-destructive"
                    }`}
                    style={{ width: `${result.improvementScore}%` }}
                  />
                </div>
              </div>
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p className="text-xs max-w-xs">Resume quality score based on length, keyword coverage, and skill completeness.</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <div className="grid grid-cols-2 gap-3 w-full text-sm">
        <div className="bg-success/10 rounded-lg p-3">
          <p className="text-success font-semibold text-lg">{result.matchedCoreSkills.length}</p>
          <p className="text-muted-foreground text-xs">Core Matched</p>
        </div>
        <div className="bg-accent/10 rounded-lg p-3">
          <p className="text-accent font-semibold text-lg">{result.matchedSecondarySkills.length}</p>
          <p className="text-muted-foreground text-xs">Secondary Matched</p>
        </div>
        <div className="bg-destructive/10 rounded-lg p-3">
          <p className="text-destructive font-semibold text-lg">{result.missingCoreSkills.length}</p>
          <p className="text-muted-foreground text-xs">Core Missing</p>
        </div>
        <div className="bg-warning/10 rounded-lg p-3">
          <p className="text-warning font-semibold text-lg">{result.missingSecondarySkills.length}</p>
          <p className="text-muted-foreground text-xs">Secondary Missing</p>
        </div>
      </div>
    </div>
  );
};

export default ScoreCard;
