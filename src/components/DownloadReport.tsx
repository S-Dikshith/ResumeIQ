import { AnalysisResult, generateReport } from "@/lib/resumeAnalyzer";
import { Download } from "lucide-react";

interface Props {
  result: AnalysisResult;
}

const DownloadReport = ({ result }: Props) => {
  const handleDownload = () => {
    const report = generateReport(result);
    const blob = new Blob([report], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `resume-report-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex justify-end">
      <button
        onClick={handleDownload}
        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg gradient-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity shadow-card"
      >
        <Download className="w-4 h-4" /> Download Report
      </button>
    </div>
  );
};

export default DownloadReport;
