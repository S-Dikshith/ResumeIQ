import { useEffect, useRef } from "react";
import { AnalysisResult } from "@/lib/resumeAnalyzer";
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
  result: AnalysisResult;
}

const KeywordCharts = ({ result }: Props) => {
  const barRef = useRef<HTMLCanvasElement>(null);
  const doughnutRef = useRef<HTMLCanvasElement>(null);
  const barChartRef = useRef<any>(null);
  const doughnutChartRef = useRef<any>(null);

  useEffect(() => {
    const Chart = window.Chart;
    if (!Chart) return;

    if (barChartRef.current) barChartRef.current.destroy();
    if (barRef.current) {
      const labels = Object.keys(result.keywordFrequency);
      const data = Object.values(result.keywordFrequency);
      barChartRef.current = new Chart(barRef.current, {
        type: "bar",
        data: {
          labels,
          datasets: [{
            label: "Frequency",
            data,
            backgroundColor: labels.map((_, i) =>
              (data[i] as number) > 0 ? "hsl(152, 60%, 42%)" : "hsl(0, 72%, 55%)"
            ),
            borderRadius: 6,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, ticks: { stepSize: 1 } },
            x: { ticks: { maxRotation: 45 } },
          },
        },
      });
    }

    if (doughnutChartRef.current) doughnutChartRef.current.destroy();
    if (doughnutRef.current) {
      doughnutChartRef.current = new Chart(doughnutRef.current, {
        type: "doughnut",
        data: {
          labels: ["Core Matched", "Core Missing", "Secondary Matched", "Secondary Missing"],
          datasets: [{
            data: [
              result.matchedCoreSkills.length,
              result.missingCoreSkills.length,
              result.matchedSecondarySkills.length,
              result.missingSecondarySkills.length,
            ],
            backgroundColor: [
              "hsl(152, 60%, 42%)",
              "hsl(0, 72%, 55%)",
              "hsl(199, 80%, 48%)",
              "hsl(38, 92%, 50%)",
            ],
            borderWidth: 0,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: "65%",
          plugins: {
            legend: { position: "bottom" as const, labels: { boxWidth: 12, font: { size: 11 } } },
          },
        },
      });
    }

    return () => {
      barChartRef.current?.destroy();
      doughnutChartRef.current?.destroy();
    };
  }, [result]);

  return (
    <div className="bg-card rounded-xl border border-border shadow-card p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-foreground">Skill Analysis</h3>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <span className="text-xs text-muted-foreground cursor-help border-b border-dashed border-muted-foreground/50">ℹ️ Charts info</span>
            </TooltipTrigger>
            <TooltipContent>
              <p className="max-w-xs text-xs">Bar chart shows how often each keyword appears. Doughnut shows matched vs missing breakdown by skill type.</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      <div className="grid sm:grid-cols-[1fr_200px] gap-6">
        <div className="h-64">
          <canvas ref={barRef} />
        </div>
        <div className="h-48 sm:h-64 flex items-center justify-center">
          <canvas ref={doughnutRef} />
        </div>
      </div>
    </div>
  );
};

export default KeywordCharts;
