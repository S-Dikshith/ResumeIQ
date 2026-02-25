import { useEffect, useRef } from "react";
import { AnalysisResult } from "@/lib/resumeAnalyzer";
import { Radar } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

declare global {
  interface Window {
    Chart: any;
  }
}

interface Props {
  allResults: AnalysisResult[];
}

const RadarChartComponent = ({ allResults }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<any>(null);

  useEffect(() => {
    const Chart = window.Chart;
    if (!Chart || !canvasRef.current) return;

    if (chartRef.current) chartRef.current.destroy();

    const labels = allResults.map((r) => r.role);
    const coreData = allResults.map((r) =>
      r.matchedCoreSkills.length / (r.matchedCoreSkills.length + r.missingCoreSkills.length) * 100
    );
    const secondaryData = allResults.map((r) =>
      r.matchedSecondarySkills.length / (r.matchedSecondarySkills.length + r.missingSecondarySkills.length) * 100
    );
    const overallData = allResults.map((r) => r.score);

    chartRef.current = new Chart(canvasRef.current, {
      type: "radar",
      data: {
        labels,
        datasets: [
          {
            label: "Overall Score",
            data: overallData,
            borderColor: "hsl(217, 72%, 40%)",
            backgroundColor: "hsla(217, 72%, 40%, 0.15)",
            borderWidth: 2,
            pointRadius: 4,
          },
          {
            label: "Core Skills",
            data: coreData,
            borderColor: "hsl(152, 60%, 42%)",
            backgroundColor: "hsla(152, 60%, 42%, 0.1)",
            borderWidth: 2,
            pointRadius: 4,
          },
          {
            label: "Secondary Skills",
            data: secondaryData,
            borderColor: "hsl(199, 80%, 48%)",
            backgroundColor: "hsla(199, 80%, 48%, 0.1)",
            borderWidth: 2,
            pointRadius: 4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: {
            beginAtZero: true,
            max: 100,
            ticks: { stepSize: 25 },
          },
        },
        plugins: {
          legend: { position: "bottom" as const },
        },
      },
    });

    return () => { chartRef.current?.destroy(); };
  }, [allResults]);

  return (
    <div className="bg-card rounded-xl border border-border shadow-card p-6 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          <Radar className="w-4 h-4 text-primary" /> Multi-Role Radar
        </h3>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <span className="text-xs text-muted-foreground cursor-help border-b border-dashed border-muted-foreground/50">ℹ️ What is this?</span>
            </TooltipTrigger>
            <TooltipContent>
              <p className="max-w-xs text-xs">Compares your skill match across all job roles. Each axis represents a role; higher values mean better fit.</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      <div className="h-72">
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
};

export default RadarChartComponent;
