import { AnalysisResult } from "@/lib/resumeAnalyzer";
import { Trophy, Star } from "lucide-react";

interface Props {
  allResults: AnalysisResult[];
  bestRole: AnalysisResult;
}

const RoleComparisonTable = ({ allResults, bestRole }: Props) => {
  return (
    <div className="bg-card rounded-xl border border-border shadow-card p-6 space-y-4">
      <div className="flex items-center gap-2">
        <Trophy className="w-5 h-5 text-warning" />
        <h3 className="font-semibold text-foreground">Role Comparison</h3>
      </div>

      {/* Best role recommendation */}
      <div className="bg-success/10 border border-success/20 rounded-lg p-4 flex items-center gap-3">
        <Star className="w-5 h-5 text-success shrink-0" />
        <div>
          <p className="text-sm font-semibold text-foreground">Best Suitable Role: <span className="text-success">{bestRole.role}</span></p>
          <p className="text-xs text-muted-foreground mt-0.5">Highest match score of {bestRole.score}% — {bestRole.strength}</p>
        </div>
      </div>

      {/* Comparison table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2.5 px-3 text-muted-foreground font-medium">Role</th>
              <th className="text-center py-2.5 px-3 text-muted-foreground font-medium">Score</th>
              <th className="text-center py-2.5 px-3 text-muted-foreground font-medium">Core</th>
              <th className="text-center py-2.5 px-3 text-muted-foreground font-medium">Secondary</th>
              <th className="text-center py-2.5 px-3 text-muted-foreground font-medium">Strength</th>
            </tr>
          </thead>
          <tbody>
            {allResults.map((r) => (
              <tr key={r.role} className={`border-b border-border/50 ${r.role === bestRole.role ? "bg-success/5" : ""}`}>
                <td className="py-2.5 px-3 font-medium text-foreground flex items-center gap-1.5">
                  {r.role === bestRole.role && <Star className="w-3.5 h-3.5 text-warning" />}
                  {r.role}
                </td>
                <td className="py-2.5 px-3 text-center font-semibold text-foreground">{r.score}%</td>
                <td className="py-2.5 px-3 text-center">
                  <span className="text-success">{r.matchedCoreSkills.length}</span>
                  <span className="text-muted-foreground">/{r.matchedCoreSkills.length + r.missingCoreSkills.length}</span>
                </td>
                <td className="py-2.5 px-3 text-center">
                  <span className="text-accent">{r.matchedSecondarySkills.length}</span>
                  <span className="text-muted-foreground">/{r.matchedSecondarySkills.length + r.missingSecondarySkills.length}</span>
                </td>
                <td className="py-2.5 px-3 text-center">
                  <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                    r.strength === "Strong Match" ? "bg-success/15 text-success" :
                    r.strength === "Moderate Match" ? "bg-warning/15 text-warning" :
                    "bg-destructive/15 text-destructive"
                  }`}>
                    {r.strength}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RoleComparisonTable;
