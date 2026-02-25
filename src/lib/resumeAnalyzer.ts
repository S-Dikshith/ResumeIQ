export interface JobRole {
  label: string;
  value: string;
  coreSkills: string[];
  secondarySkills: string[];
}

export const JOB_ROLES: JobRole[] = [
  {
    label: "Java Developer",
    value: "java-developer",
    coreSkills: ["java", "spring", "mysql"],
    secondarySkills: ["hibernate", "rest api", "git", "oop"],
  },
  {
    label: "Python Developer",
    value: "python-developer",
    coreSkills: ["python", "django", "sql"],
    secondarySkills: ["flask", "pandas", "numpy", "git"],
  },
  {
    label: "Frontend Developer",
    value: "frontend-developer",
    coreSkills: ["html", "css", "javascript"],
    secondarySkills: ["react", "responsive", "tailwind", "git"],
  },
  {
    label: "Data Analyst",
    value: "data-analyst",
    coreSkills: ["sql", "python", "excel"],
    secondarySkills: ["pandas", "power bi", "statistics", "tableau"],
  },
];

export interface AnalysisResult {
  score: number;
  strength: "Weak Match" | "Moderate Match" | "Strong Match";
  matchedKeywords: string[];
  missingKeywords: string[];
  matchedCoreSkills: string[];
  missingCoreSkills: string[];
  matchedSecondarySkills: string[];
  missingSecondarySkills: string[];
  keywordFrequency: Record<string, number>;
  suggestions: string[];
  categorizedSuggestions: CategorizedSuggestions;
  improvementScore: number;
  resumeText: string;
  role: string;
  wordCount: number;
  keywordDensity: number;
}

export interface CategorizedSuggestions {
  coreMissing: string[];
  secondaryMissing: string[];
  resumeTips: string[];
}

export interface MultiRoleResult {
  selectedResult: AnalysisResult;
  allResults: AnalysisResult[];
  bestRole: AnalysisResult;
}

export function analyzeResume(resumeText: string, role: JobRole): AnalysisResult {
  const cleaned = resumeText.toLowerCase().replace(/[^a-z0-9\s]/g, " ");
  const words = resumeText.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const allKeywords = [...role.coreSkills, ...role.secondarySkills];

  const keywordFrequency: Record<string, number> = {};
  const matchedKeywords: string[] = [];
  const missingKeywords: string[] = [];
  const matchedCoreSkills: string[] = [];
  const missingCoreSkills: string[] = [];
  const matchedSecondarySkills: string[] = [];
  const missingSecondarySkills: string[] = [];

  for (const keyword of allKeywords) {
    const regex = new RegExp(keyword.replace(/\s+/g, "\\s+"), "gi");
    const matches = cleaned.match(regex);
    const count = matches ? matches.length : 0;
    keywordFrequency[keyword] = count;
    if (count > 0) matchedKeywords.push(keyword);
    else missingKeywords.push(keyword);
  }

  for (const skill of role.coreSkills) {
    if (keywordFrequency[skill] > 0) matchedCoreSkills.push(skill);
    else missingCoreSkills.push(skill);
  }
  for (const skill of role.secondarySkills) {
    if (keywordFrequency[skill] > 0) matchedSecondarySkills.push(skill);
    else missingSecondarySkills.push(skill);
  }

  // Weighted scoring
  const totalWeighted = role.coreSkills.length * 2 + role.secondarySkills.length * 1;
  let matchedWeighted = 0;
  for (const skill of role.coreSkills) {
    if (keywordFrequency[skill] > 0) matchedWeighted += 2;
  }
  for (const skill of role.secondarySkills) {
    if (keywordFrequency[skill] > 0) matchedWeighted += 1;
  }

  const score = Math.round((matchedWeighted / totalWeighted) * 100);

  let strength: AnalysisResult["strength"];
  if (score <= 40) strength = "Weak Match";
  else if (score <= 70) strength = "Moderate Match";
  else strength = "Strong Match";

  // Categorized suggestions
  const coreMissing = missingCoreSkills.map(
    (kw) => `⚠️ Core skill "${kw}" is missing — this is critical for the ${role.label} role.`
  );
  const secondaryMissing = missingSecondarySkills.map(
    (kw) => `💡 Secondary skill "${kw}" could strengthen your profile.`
  );
  const resumeTips: string[] = [];
  if (wordCount < 300) {
    resumeTips.push("📝 Your resume is under 300 words. Consider adding more project details and descriptions.");
  }
  if (matchedCoreSkills.length < 3) {
    resumeTips.push("🎯 Fewer than 3 core skills matched. Focus on demonstrating fundamental skills for this role.");
  }
  if (wordCount > 0 && matchedKeywords.length > 0) {
    const totalMatches = Object.values(keywordFrequency).reduce((a, b) => a + b, 0);
    if (totalMatches / wordCount < 0.02) {
      resumeTips.push("📊 Keyword density is low. Try incorporating relevant skills more naturally throughout your resume.");
    }
  }

  const categorizedSuggestions: CategorizedSuggestions = { coreMissing, secondaryMissing, resumeTips };
  const suggestions = [...coreMissing, ...secondaryMissing];

  // Improvement score (separate from match score)
  let improvementScore = 100;
  if (wordCount < 300) improvementScore -= 20;
  if (wordCount < 150) improvementScore -= 15;
  if (missingCoreSkills.length > 0) improvementScore -= missingCoreSkills.length * 15;
  if (missingSecondarySkills.length > 0) improvementScore -= missingSecondarySkills.length * 5;
  improvementScore = Math.max(0, Math.min(100, improvementScore));

  const totalMatches = Object.values(keywordFrequency).reduce((a, b) => a + b, 0);
  const keywordDensity = wordCount > 0 ? Math.round((totalMatches / wordCount) * 1000) / 10 : 0;

  return {
    score, strength, matchedKeywords, missingKeywords,
    matchedCoreSkills, missingCoreSkills, matchedSecondarySkills, missingSecondarySkills,
    keywordFrequency, suggestions, categorizedSuggestions, improvementScore,
    resumeText, role: role.label, wordCount, keywordDensity,
  };
}

export function analyzeAllRoles(resumeText: string, selectedRoleValue: string): MultiRoleResult {
  const allResults = JOB_ROLES.map((role) => analyzeResume(resumeText, role));
  const selectedResult = allResults.find((r) => r.role === JOB_ROLES.find((jr) => jr.value === selectedRoleValue)?.label) || allResults[0];
  const bestRole = allResults.reduce((best, curr) => (curr.score > best.score ? curr : best), allResults[0]);
  return { selectedResult, allResults, bestRole };
}

export function generateReport(result: AnalysisResult): string {
  return `
═══════════════════════════════════════
  RESUME SCREENING REPORT – ResumeIQ
═══════════════════════════════════════

Job Role: ${result.role}
Score: ${result.score}%
Skill Strength: ${result.strength}
Resume Improvement Score: ${result.improvementScore}%
Word Count: ${result.wordCount}

── Matched Core Skills ──
${result.matchedCoreSkills.length > 0 ? result.matchedCoreSkills.map((k) => `  ✓ ${k}`).join("\n") : "  None"}

── Missing Core Skills ──
${result.missingCoreSkills.length > 0 ? result.missingCoreSkills.map((k) => `  ✗ ${k}`).join("\n") : "  None"}

── Matched Secondary Skills ──
${result.matchedSecondarySkills.length > 0 ? result.matchedSecondarySkills.map((k) => `  ✓ ${k}`).join("\n") : "  None"}

── Missing Secondary Skills ──
${result.missingSecondarySkills.length > 0 ? result.missingSecondarySkills.map((k) => `  ✗ ${k}`).join("\n") : "  None"}

── Suggestions ──
${result.suggestions.length > 0 ? result.suggestions.map((s, i) => `  ${i + 1}. ${s}`).join("\n") : "  No suggestions – great resume!"}

═══════════════════════════════════════
  Generated by ResumeIQ
═══════════════════════════════════════
`.trim();
}
