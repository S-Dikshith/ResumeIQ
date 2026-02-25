import { useState, useMemo } from "react";
import { AnalysisResult, JOB_ROLES } from "@/lib/resumeAnalyzer";
import { FileText, Eye, EyeOff, Hash, BarChart2 } from "lucide-react";

interface Props {
  result: AnalysisResult;
}

const ResumeHighlight = ({ result }: Props) => {
  const [showHighlights, setShowHighlights] = useState(true);

  const role = JOB_ROLES.find((r) => r.label === result.role);
  const coreSet = new Set(role?.coreSkills.map((s) => s.toLowerCase()) || []);
  const secondarySet = new Set(role?.secondarySkills.map((s) => s.toLowerCase()) || []);

  const parts = useMemo(() => {
    const text = result.resumeText;
    if (!showHighlights) return [{ text, type: "normal" as const }];

    const allKeywords = [...result.matchedKeywords, ...result.missingCoreSkills];
    const sorted = [...new Set(allKeywords)].sort((a, b) => b.length - a.length);
    if (sorted.length === 0) return [{ text, type: "normal" as const }];

    const regex = new RegExp(
      `(${sorted.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
      "gi"
    );

    const result_parts: { text: string; type: "core" | "secondary" | "missing" | "normal" }[] = [];
    let lastIndex = 0;
    let match;
    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        result_parts.push({ text: text.slice(lastIndex, match.index), type: "normal" });
      }
      const kw = match[0].toLowerCase();
      let type: "core" | "secondary" | "missing" = "normal" as any;
      if (coreSet.has(kw)) type = "core";
      else if (secondarySet.has(kw)) type = "secondary";
      else type = "missing";

      // Check if it's matched or missing
      const isMatched = result.matchedKeywords.some((m) => m.toLowerCase() === kw);
      if (!isMatched && coreSet.has(kw)) type = "missing";

      result_parts.push({ text: match[0], type });
      lastIndex = regex.lastIndex;
    }
    if (lastIndex < text.length) {
      result_parts.push({ text: text.slice(lastIndex), type: "normal" });
    }
    return result_parts;
  }, [result, showHighlights, coreSet, secondarySet]);

  return (
    <div className="bg-card rounded-xl border border-border shadow-card p-6 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          <FileText className="w-4 h-4 text-primary" /> Resume Preview
        </h3>
        <button
          onClick={() => setShowHighlights(!showHighlights)}
          className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-muted text-muted-foreground hover:bg-muted/80 transition-colors"
        >
          {showHighlights ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          {showHighlights ? "Hide" : "Show"} Highlights
        </button>
      </div>

      {/* Word count & density stats */}
      <div className="flex gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1"><Hash className="w-3 h-3" /> {result.wordCount} words</span>
        <span className="flex items-center gap-1"><BarChart2 className="w-3 h-3" /> {result.keywordDensity}% keyword density</span>
      </div>

      {/* Legend */}
      {showHighlights && (
        <div className="flex flex-wrap gap-3 text-xs">
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-success/30 border border-success" /> Core (matched)</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-accent/30 border border-accent" /> Secondary (matched)</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded border-2 border-destructive border-dashed" /> Core (missing)</span>
        </div>
      )}

      <div className="bg-muted rounded-lg p-4 text-sm leading-relaxed max-h-64 overflow-y-auto whitespace-pre-wrap font-mono">
        {parts.map((p, i) => {
          if (p.type === "core")
            return <span key={i} className="bg-success/20 text-success font-semibold px-1 py-0.5 rounded">{p.text}</span>;
          if (p.type === "secondary")
            return <span key={i} className="bg-accent/20 text-accent font-semibold px-1 py-0.5 rounded">{p.text}</span>;
          if (p.type === "missing")
            return <span key={i} className="border border-dashed border-destructive text-destructive px-1 py-0.5 rounded">{p.text}</span>;
          return <span key={i}>{p.text}</span>;
        })}
      </div>
    </div>
  );
};

export default ResumeHighlight;
