import { useState } from "react";
import { JOB_ROLES, analyzeAllRoles, MultiRoleResult } from "@/lib/resumeAnalyzer";
import { Search } from "lucide-react";

interface Props {
  onResult: (result: MultiRoleResult) => void;
}

const ResumeInput = ({ onResult }: Props) => {
  const [resume, setResume] = useState("");
  const [role, setRole] = useState("");

  const handleAnalyze = () => {
    if (!resume.trim() || !role) return;
    const result = analyzeAllRoles(resume, role);
    onResult(result);
  };

  return (
    <div className="bg-card rounded-xl border border-border shadow-card p-6 space-y-4">
      <div className="grid sm:grid-cols-[1fr_auto] gap-4 items-end">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Job Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="">Select a role…</option>
            {JOB_ROLES.map((r) => (
              <option key={r.value} value={r.value}>{r.label}</option>
            ))}
          </select>
        </div>
        <button
          onClick={handleAnalyze}
          disabled={!resume.trim() || !role}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg gradient-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          <Search className="w-4 h-4" /> Analyze
        </button>
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-1.5">Paste Resume</label>
        <textarea
          value={resume}
          onChange={(e) => setResume(e.target.value)}
          rows={8}
          className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-y font-mono"
          placeholder="Paste the full resume text here…"
        />
      </div>
    </div>
  );
};

export default ResumeInput;
