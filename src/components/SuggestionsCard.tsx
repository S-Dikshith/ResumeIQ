import { AnalysisResult } from "@/lib/resumeAnalyzer";
import { Lightbulb, AlertTriangle, Sparkles, BookOpen, ChevronDown } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useState } from "react";

interface Props {
  result: AnalysisResult;
}

const SuggestionsCard = ({ result }: Props) => {
  const { categorizedSuggestions } = result;
  const [coreOpen, setCoreOpen] = useState(true);
  const [secondaryOpen, setSecondaryOpen] = useState(true);
  const [tipsOpen, setTipsOpen] = useState(true);

  const hasAnySuggestions =
    categorizedSuggestions.coreMissing.length > 0 ||
    categorizedSuggestions.secondaryMissing.length > 0 ||
    categorizedSuggestions.resumeTips.length > 0;

  if (!hasAnySuggestions) {
    return (
      <div className="bg-card rounded-xl border border-border shadow-card p-6">
        <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
          <Lightbulb className="w-4 h-4 text-warning" /> Suggestions
        </h3>
        <p className="text-sm text-success font-medium">🎉 Great job! Your resume covers all key skills for this role.</p>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl border border-border shadow-card p-6 space-y-3">
      <h3 className="font-semibold text-foreground flex items-center gap-2">
        <Lightbulb className="w-4 h-4 text-warning" /> Improvement Suggestions
      </h3>

      {categorizedSuggestions.coreMissing.length > 0 && (
        <Collapsible open={coreOpen} onOpenChange={setCoreOpen}>
          <CollapsibleTrigger className="flex items-center justify-between w-full px-3 py-2 bg-destructive/10 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/15 transition-colors">
            <span className="flex items-center gap-2">
              <AlertTriangle className="w-3.5 h-3.5" /> Core Skills Missing ({categorizedSuggestions.coreMissing.length})
            </span>
            <ChevronDown className={`w-4 h-4 transition-transform ${coreOpen ? "rotate-180" : ""}`} />
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-2 space-y-1.5">
            {categorizedSuggestions.coreMissing.map((s, i) => (
              <p key={i} className="text-sm text-muted-foreground bg-muted rounded-lg px-4 py-2.5">{s}</p>
            ))}
          </CollapsibleContent>
        </Collapsible>
      )}

      {categorizedSuggestions.secondaryMissing.length > 0 && (
        <Collapsible open={secondaryOpen} onOpenChange={setSecondaryOpen}>
          <CollapsibleTrigger className="flex items-center justify-between w-full px-3 py-2 bg-accent/10 rounded-lg text-sm font-medium text-accent hover:bg-accent/15 transition-colors">
            <span className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" /> Secondary Skills ({categorizedSuggestions.secondaryMissing.length})
            </span>
            <ChevronDown className={`w-4 h-4 transition-transform ${secondaryOpen ? "rotate-180" : ""}`} />
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-2 space-y-1.5">
            {categorizedSuggestions.secondaryMissing.map((s, i) => (
              <p key={i} className="text-sm text-muted-foreground bg-muted rounded-lg px-4 py-2.5">{s}</p>
            ))}
          </CollapsibleContent>
        </Collapsible>
      )}

      {categorizedSuggestions.resumeTips.length > 0 && (
        <Collapsible open={tipsOpen} onOpenChange={setTipsOpen}>
          <CollapsibleTrigger className="flex items-center justify-between w-full px-3 py-2 bg-warning/10 rounded-lg text-sm font-medium text-warning hover:bg-warning/15 transition-colors">
            <span className="flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5" /> Resume Tips ({categorizedSuggestions.resumeTips.length})
            </span>
            <ChevronDown className={`w-4 h-4 transition-transform ${tipsOpen ? "rotate-180" : ""}`} />
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-2 space-y-1.5">
            {categorizedSuggestions.resumeTips.map((s, i) => (
              <p key={i} className="text-sm text-muted-foreground bg-muted rounded-lg px-4 py-2.5">{s}</p>
            ))}
          </CollapsibleContent>
        </Collapsible>
      )}
    </div>
  );
};

export default SuggestionsCard;
