const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

const roleProfiles = {
  software: {
    label: "Software engineer",
    skills: [
      "javascript",
      "typescript",
      "react",
      "node.js",
      "python",
      "apis",
      "testing",
      "cloud",
      "sql",
      "git",
      "system design",
      "performance",
      "security",
      "ci/cd",
      "agile"
    ]
  },
  data: {
    label: "Data analyst",
    skills: [
      "sql",
      "python",
      "excel",
      "tableau",
      "power bi",
      "statistics",
      "dashboard",
      "etl",
      "data modeling",
      "forecasting",
      "experimentation",
      "analytics",
      "stakeholders",
      "automation"
    ]
  },
  product: {
    label: "Product manager",
    skills: [
      "roadmap",
      "user research",
      "prioritization",
      "experimentation",
      "analytics",
      "stakeholders",
      "launch",
      "strategy",
      "requirements",
      "market research",
      "growth",
      "retention",
      "cross-functional",
      "customer insights"
    ]
  },
  marketing: {
    label: "Marketing specialist",
    skills: [
      "campaigns",
      "seo",
      "content",
      "analytics",
      "conversion",
      "crm",
      "email marketing",
      "social media",
      "brand",
      "paid media",
      "segmentation",
      "a/b testing",
      "lead generation",
      "copywriting"
    ]
  },
  design: {
    label: "Product designer",
    skills: [
      "figma",
      "prototyping",
      "user research",
      "wireframes",
      "design systems",
      "accessibility",
      "interaction design",
      "usability testing",
      "visual design",
      "journey maps",
      "stakeholders",
      "product strategy",
      "handoff",
      "information architecture"
    ]
  },
  uiux: {
    label: "UI/UX designer",
    skills: [
      "figma",
      "user research",
      "wireframes",
      "prototyping",
      "usability testing",
      "design systems",
      "interaction design",
      "visual design",
      "accessibility",
      "information architecture",
      "user flows",
      "personas",
      "journey maps",
      "responsive design",
      "handoff"
    ]
  },
  cloud: {
    label: "Cloud computing engineer",
    skills: [
      "aws",
      "azure",
      "gcp",
      "cloud",
      "kubernetes",
      "docker",
      "terraform",
      "linux",
      "networking",
      "serverless",
      "devops",
      "monitoring",
      "ci/cd",
      "infrastructure as code",
      "iam"
    ]
  },
  aiml: {
    label: "AI/ML engineer",
    skills: [
      "python",
      "machine learning",
      "deep learning",
      "tensorflow",
      "pytorch",
      "scikit-learn",
      "nlp",
      "computer vision",
      "model deployment",
      "mlops",
      "data preprocessing",
      "feature engineering",
      "generative ai",
      "llms",
      "model evaluation"
    ]
  },
  cybersecurity: {
    label: "Cybersecurity analyst",
    skills: [
      "cybersecurity",
      "network security",
      "vulnerability assessment",
      "penetration testing",
      "siem",
      "threat detection",
      "incident response",
      "risk assessment",
      "compliance",
      "firewalls",
      "linux",
      "iam",
      "encryption",
      "security operations",
      "cloud security"
    ]
  }
};

const skillTerms = [
  "a/b testing",
  "accessibility",
  "account management",
  "agile",
  "analytics",
  "apis",
  "automation",
  "aws",
  "azure",
  "brand",
  "budgeting",
  "campaigns",
  "ci/cd",
  "cloud",
  "cloud security",
  "compliance",
  "computer vision",
  "content",
  "conversion",
  "copywriting",
  "crm",
  "cross-functional",
  "customer insights",
  "cybersecurity",
  "dashboard",
  "data modeling",
  "data preprocessing",
  "design systems",
  "deep learning",
  "devops",
  "docker",
  "email marketing",
  "encryption",
  "etl",
  "excel",
  "experimentation",
  "feature engineering",
  "figma",
  "firewalls",
  "forecasting",
  "gcp",
  "generative ai",
  "git",
  "growth",
  "handoff",
  "iam",
  "information architecture",
  "infrastructure as code",
  "incident response",
  "java",
  "javascript",
  "journey maps",
  "kubernetes",
  "launch",
  "lead generation",
  "linux",
  "llms",
  "machine learning",
  "market research",
  "mlops",
  "model deployment",
  "model evaluation",
  "monitoring",
  "network security",
  "networking",
  "node.js",
  "nlp",
  "paid media",
  "performance",
  "penetration testing",
  "personas",
  "power bi",
  "prioritization",
  "product strategy",
  "prototyping",
  "python",
  "pytorch",
  "react",
  "requirements",
  "retention",
  "responsive design",
  "risk assessment",
  "roadmap",
  "salesforce",
  "scikit-learn",
  "security",
  "security operations",
  "serverless",
  "seo",
  "siem",
  "social media",
  "sql",
  "stakeholders",
  "statistics",
  "strategy",
  "system design",
  "tableau",
  "terraform",
  "testing",
  "tensorflow",
  "threat detection",
  "typescript",
  "ui/ux",
  "usability testing",
  "user research",
  "user flows",
  "visual design",
  "vulnerability assessment",
  "wireframes"
];

const stopWords = new Set([
  "a",
  "about",
  "across",
  "after",
  "all",
  "also",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "by",
  "can",
  "for",
  "from",
  "has",
  "have",
  "in",
  "into",
  "is",
  "it",
  "its",
  "of",
  "on",
  "or",
  "our",
  "per",
  "role",
  "team",
  "that",
  "the",
  "their",
  "this",
  "to",
  "using",
  "with",
  "will",
  "work",
  "you",
  "your"
]);

const genericJobWords = new Set([
  "ability",
  "applicant",
  "benefits",
  "business",
  "company",
  "degree",
  "department",
  "duties",
  "employee",
  "environment",
  "excellent",
  "experience",
  "including",
  "job",
  "knowledge",
  "looking",
  "management",
  "manager",
  "preferred",
  "proven",
  "required",
  "responsibilities",
  "skills",
  "strong",
  "successful",
  "support",
  "years"
]);

const actionVerbs = [
  "achieved",
  "automated",
  "built",
  "collaborated",
  "created",
  "delivered",
  "designed",
  "developed",
  "drove",
  "enabled",
  "improved",
  "increased",
  "launched",
  "led",
  "managed",
  "measured",
  "migrated",
  "optimized",
  "owned",
  "reduced",
  "resolved",
  "shipped",
  "streamlined",
  "supported",
  "transformed"
];

const sectionChecks = [
  { label: "Summary", pattern: /\b(summary|profile|objective|about)\b/i },
  { label: "Experience", pattern: /\b(experience|employment|work history|professional history)\b/i },
  { label: "Skills", pattern: /\b(skills|technical skills|core competencies)\b/i },
  { label: "Education", pattern: /\b(education|degree|university|college)\b/i },
  { label: "Projects", pattern: /\b(projects|portfolio|case studies)\b/i },
  { label: "Certifications", pattern: /\b(certifications|certificates|licenses)\b/i }
];

const sampleResume = `Maya Patel
maya.patel@example.com | 555-0148 | linkedin.com/in/mayapatel | github.com/mayapatel

SUMMARY
Software engineer with 5 years of experience building React, Node.js, and Python applications for SaaS teams. Improved customer workflows, API reliability, and release quality across cross-functional product squads.

SKILLS
JavaScript, TypeScript, React, Node.js, Python, SQL, REST APIs, AWS, CI/CD, Jest, Cypress, Git, Agile, accessibility

EXPERIENCE
Software Engineer, Northstar Apps | 2022 - Present
- Built a React onboarding flow that increased activation by 18% across 42,000 monthly users.
- Reduced API response times by 31% by optimizing Node.js services, caching hot routes, and improving SQL queries.
- Automated regression checks with Cypress and CI/CD pipelines, cutting release validation time from 6 hours to 90 minutes.
- Collaborated with product managers, designers, and support teams to prioritize accessibility fixes and customer-impacting bugs.

Frontend Developer, PixelWorks | 2020 - 2022
- Shipped reusable TypeScript components for a design system used by 9 product teams.
- Improved Lighthouse performance score from 62 to 91 by reducing bundle size and deferring noncritical scripts.
- Mentored 3 junior developers on testing, pull request quality, and production debugging.

PROJECTS
Check-YO-Resume: Built a browser-based analyzer that compares resume text to target job requirements and returns ATS recommendations.

EDUCATION
B.S. Computer Science, State University`;

const sampleJob = `We are hiring a Software Engineer to build customer-facing web applications. The role requires JavaScript, TypeScript, React, Node.js, REST APIs, SQL, automated testing, Git, cloud deployment, accessibility, and Agile collaboration. Experience improving performance, owning production quality, and working with product designers and product managers is strongly preferred.`;

const state = {
  roleKey: "software",
  report: null
};

document.addEventListener("DOMContentLoaded", () => {
  setupTheme();
  bindEvents();
});

function bindEvents() {
  $$(".role-chip").forEach((button) => {
    button.addEventListener("click", () => selectRole(button.dataset.role));
  });

  $$(".tab-button").forEach((button) => {
    button.addEventListener("click", () => selectTab(button.dataset.tab));
  });

  $("#uploadButton").addEventListener("click", () => $("#resumeFile").click());
  $("#resumeFile").addEventListener("change", handleFileSelection);
  $("#analyzeButton").addEventListener("click", analyzeCurrentResume);
  $("#sampleButton").addEventListener("click", loadSample);
  $("#clearButton").addEventListener("click", clearInputs);
  $("#exportButton").addEventListener("click", exportReport);
}

function setupTheme() {
  let stored = null;
  try {
    stored = localStorage.getItem("resume-lens-theme");
  } catch {
    stored = null;
  }

  const preferredDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = stored || (preferredDark ? "dark" : "light");
  document.documentElement.dataset.theme = theme;

  $("#themeToggle").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("resume-lens-theme", next);
    } catch {
      // Theme switching still works for the current page when storage is unavailable.
    }
  });
}

function selectRole(roleKey) {
  state.roleKey = roleKey;
  $$(".role-chip").forEach((button) => {
    const isActive = button.dataset.role === roleKey;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  if (state.report) {
    analyzeCurrentResume();
  }
}

function selectTab(tabKey) {
  $$(".tab-button").forEach((button) => {
    const isActive = button.dataset.tab === tabKey;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  $$(".tab-panel").forEach((panel) => {
    panel.hidden = panel.id !== `${tabKey}Panel`;
  });
}

async function handleFileSelection(event) {
  const [file] = event.target.files;
  if (!file) return;

  $("#fileName").textContent = file.name;
  setStatus("Reading file", "warn");

  try {
    const text = await readResumeFile(file);
    $("#resumeInput").value = text;
    setStatus("File loaded", "good");
  } catch (error) {
    setStatus(error.message, "bad");
  }
}

async function readResumeFile(file) {
  const extension = file.name.split(".").pop().toLowerCase();

  if (extension === "pdf" || file.type === "application/pdf") {
    const buffer = await file.arrayBuffer();
    const text = extractPdfText(buffer);
    if (wordCount(text) < 40) {
      throw new Error("Paste resume text for this PDF");
    }
    return text;
  }

  return file.text();
}

function analyzeCurrentResume() {
  const resumeText = $("#resumeInput").value.trim();
  const jobText = $("#jobInput").value.trim();

  if (!resumeText) {
    setStatus("Resume text needed", "warn");
    $("#resumeInput").focus();
    return;
  }

  const role = roleProfiles[state.roleKey];
  const report = buildReport(resumeText, jobText, role);
  state.report = report;
  renderReport(report);
  setStatus("Analysis complete", "good");
}

function buildReport(resumeText, jobText, role) {
  const normalizedResume = normalize(resumeText);
  const words = tokenize(resumeText);
  const contacts = detectContacts(resumeText);
  const sections = sectionChecks.filter((section) => section.pattern.test(resumeText));
  const metrics = extractMetrics(resumeText);
  const actionHits = actionVerbs.filter((verb) => containsTerm(normalizedResume, verb));
  const bulletCount = resumeText.split(/\r?\n/).filter((line) => /^\s*(?:[-*]|\u2022|\d+[.)])\s+/.test(line)).length;
  const dates = resumeText.match(/\b(?:19|20)\d{2}\b|\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+\d{4}\b/gi) || [];

  const keywords = deriveKeywords(jobText, role);
  const coverage = evaluateKeywordCoverage(normalizedResume, keywords);
  const keywordScore = keywords.length ? Math.round((coverage.matched.length / keywords.length) * 100) : 0;
  const roleSkillScore = Math.round((role.skills.filter((skill) => containsTerm(normalizedResume, skill)).length / role.skills.length) * 100);

  const impactScore = clamp(Math.round(metrics.length * 12 + actionHits.length * 4 + Math.min(bulletCount, 12) * 2.5), 0, 100);
  const structureScore = calculateStructureScore({ contacts, sections, words, dates });
  const clarityScore = calculateClarityScore(resumeText, words.length, bulletCount);
  const overall = clamp(Math.round(keywordScore * 0.44 + impactScore * 0.24 + structureScore * 0.22 + clarityScore * 0.1), 0, 100);

  const atsChecks = buildAtsChecks({
    wordTotal: words.length,
    contacts,
    sections,
    metrics,
    actionHits,
    bulletCount,
    dates,
    keywordScore,
    roleSkillScore
  });

  const strengths = buildStrengths({
    keywordScore,
    coverage,
    metrics,
    actionHits,
    sections,
    contacts,
    role
  });

  const actions = buildActions({
    keywordScore,
    coverage,
    metrics,
    actionHits,
    sections,
    contacts,
    words,
    role
  });

  return {
    role,
    overall,
    keywordScore,
    impactScore,
    structureScore,
    clarityScore,
    wordTotal: words.length,
    contacts,
    sections,
    metrics,
    actionHits,
    bulletCount,
    keywords,
    coverage,
    atsChecks,
    strengths,
    actions,
    rewrite: buildRewritePrompts(coverage, role, metrics),
    title: scoreTitle(overall),
    summary: scoreSummary(overall, coverage, keywords, jobText)
  };
}

function deriveKeywords(jobText, role) {
  const keywords = [];
  const addKeyword = (term, source = "role", weight = 1) => {
    const label = cleanTerm(term);
    if (!label || label.length < 2) return;
    if (keywords.some((item) => item.normalized === normalizeTerm(label))) return;
    keywords.push({ label, normalized: normalizeTerm(label), source, weight });
  };

  const normalizedJob = normalize(jobText);
  if (jobText.trim()) {
    skillTerms.forEach((term) => {
      if (containsTerm(normalizedJob, term)) {
        addKeyword(term, "job", 4);
      }
    });

    getFrequentTerms(jobText, 18).forEach((term) => addKeyword(term, "job", 2));
  }

  role.skills.forEach((term) => addKeyword(term, "role", 1));
  return keywords.slice(0, 28);
}

function getFrequentTerms(text, limit) {
  const tokens = tokenize(text).filter((token) => {
    return token.length > 2 && !stopWords.has(token) && !genericJobWords.has(token);
  });

  const counts = new Map();
  tokens.forEach((token) => counts.set(token, (counts.get(token) || 0) + 1));

  for (let index = 0; index < tokens.length - 1; index += 1) {
    const first = tokens[index];
    const second = tokens[index + 1];
    if (first.length > 2 && second.length > 2 && !genericJobWords.has(first) && !genericJobWords.has(second)) {
      const phrase = `${first} ${second}`;
      counts.set(phrase, (counts.get(phrase) || 0) + 2);
    }
  }

  return Array.from(counts.entries())
    .filter(([term, count]) => count > 1 || term.includes(" "))
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([term]) => term);
}

function evaluateKeywordCoverage(normalizedResume, keywords) {
  return keywords.reduce(
    (result, keyword) => {
      if (containsTerm(normalizedResume, keyword.normalized)) {
        result.matched.push(keyword.label);
      } else {
        result.missing.push(keyword.label);
      }
      return result;
    },
    { matched: [], missing: [] }
  );
}

function detectContacts(text) {
  return {
    email: /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text),
    phone: /(?:\+?\d{1,3}[-.\s]?)?(?:\(?\d{3}\)?[-.\s]?)\d{3}[-.\s]?\d{4}/.test(text),
    linkedin: /linkedin\.com\/in\//i.test(text),
    portfolio: /(github\.com|behance\.net|dribbble\.com|portfolio|website|personal site)/i.test(text)
  };
}

function extractMetrics(text) {
  const matches = text.match(/(?:\b\d+(?:\.\d+)?%|\$[\d,.]+[kKmM]?|\b\d+(?:,\d{3})*(?:\.\d+)?\s?(?:x|k|m|million|billion|users|customers|hours|days|weeks|months|seconds|minutes|projects|teams|people|employees|revenue|costs|leads|tickets|requests)\b)/g);
  return unique(matches || []).slice(0, 18);
}

function calculateStructureScore({ contacts, sections, words, dates }) {
  const contactScore = (contacts.email ? 12 : 0) + (contacts.phone ? 8 : 0) + (contacts.linkedin ? 6 : 0) + (contacts.portfolio ? 4 : 0);
  const sectionScore = Math.min(sections.length, 5) * 11;
  const lengthScore = words.length >= 320 && words.length <= 1000 ? 15 : words.length >= 180 && words.length <= 1250 ? 9 : 3;
  const dateScore = dates.length >= 2 ? 10 : dates.length === 1 ? 5 : 0;
  return clamp(Math.round(contactScore + sectionScore + lengthScore + dateScore), 0, 100);
}

function calculateClarityScore(text, wordTotal, bulletCount) {
  const lines = text.split(/\r?\n/).filter((line) => line.trim());
  const longLineCount = lines.filter((line) => line.length > 170).length;
  const densePenalty = Math.min(longLineCount * 8, 32);
  const lengthPenalty = wordTotal < 180 ? 28 : wordTotal > 1250 ? 22 : 0;
  const bulletBonus = bulletCount >= 5 ? 12 : bulletCount >= 2 ? 6 : 0;
  return clamp(82 - densePenalty - lengthPenalty + bulletBonus, 0, 100);
}

function buildAtsChecks(data) {
  return [
    makeCheck(
      "Readable text",
      data.wordTotal >= 180 ? "pass" : data.wordTotal >= 80 ? "warn" : "fail",
      data.wordTotal >= 180 ? `${data.wordTotal} words detected.` : "Add more resume text before applying."
    ),
    makeCheck(
      "Contact details",
      data.contacts.email && data.contacts.phone ? "pass" : data.contacts.email || data.contacts.phone ? "warn" : "fail",
      data.contacts.email && data.contacts.phone ? "Email and phone are present." : "Include email and phone near the top."
    ),
    makeCheck(
      "Standard sections",
      data.sections.length >= 4 ? "pass" : data.sections.length >= 2 ? "warn" : "fail",
      data.sections.length ? `${data.sections.map((section) => section.label).join(", ")} detected.` : "Use standard section headings."
    ),
    makeCheck(
      "Keyword alignment",
      data.keywordScore >= 70 ? "pass" : data.keywordScore >= 45 ? "warn" : "fail",
      `${data.keywordScore}% of target keywords are covered.`
    ),
    makeCheck(
      "Measurable outcomes",
      data.metrics.length >= 4 ? "pass" : data.metrics.length >= 1 ? "warn" : "fail",
      data.metrics.length ? `${data.metrics.length} metrics or scoped results found.` : "Add numbers for scale, impact, or speed."
    ),
    makeCheck(
      "Action-led bullets",
      data.actionHits.length >= 8 && data.bulletCount >= 5 ? "pass" : data.actionHits.length >= 4 || data.bulletCount >= 3 ? "warn" : "fail",
      `${data.actionHits.length} action verbs and ${data.bulletCount} bullets detected.`
    ),
    makeCheck(
      "Role skill surface",
      data.roleSkillScore >= 55 ? "pass" : data.roleSkillScore >= 30 ? "warn" : "fail",
      `${data.roleSkillScore}% of role baseline skills appear in the resume.`
    ),
    makeCheck(
      "Chronology",
      data.dates.length >= 2 ? "pass" : data.dates.length === 1 ? "warn" : "fail",
      data.dates.length >= 2 ? "Multiple date markers detected." : "Add dates for recent roles or projects."
    )
  ];
}

function makeCheck(title, status, detail) {
  return { title, status, detail };
}

function buildStrengths({ keywordScore, coverage, metrics, actionHits, sections, contacts, role }) {
  const strengths = [];

  if (keywordScore >= 70) {
    strengths.push(`Strong alignment with ${role.label} language.`);
  } else if (coverage.matched.length) {
    strengths.push(`Already shows relevant signals like ${coverage.matched.slice(0, 3).join(", ")}.`);
  }

  if (metrics.length >= 3) {
    strengths.push(`Includes measurable outcomes such as ${metrics.slice(0, 3).join(", ")}.`);
  }

  if (actionHits.length >= 6) {
    strengths.push(`Uses active delivery verbs including ${actionHits.slice(0, 4).join(", ")}.`);
  }

  if (sections.length >= 4) {
    strengths.push("Uses familiar resume sections that screening systems can parse.");
  }

  if (contacts.email && (contacts.linkedin || contacts.portfolio)) {
    strengths.push("Makes follow-up easy with contact and professional profile links.");
  }

  while (strengths.length < 4) {
    strengths.push("Has a workable foundation for a targeted resume pass.");
  }

  return strengths.slice(0, 5);
}

function buildActions({ keywordScore, coverage, metrics, actionHits, sections, contacts, words, role }) {
  const actions = [];

  if (coverage.missing.length) {
    actions.push(`Add truthful examples for ${coverage.missing.slice(0, 5).join(", ")}.`);
  }

  if (metrics.length < 4) {
    actions.push("Attach numbers to recent bullets: scope, speed, revenue, quality, users, or time saved.");
  }

  if (actionHits.length < 7) {
    actions.push("Start more bullets with strong verbs like built, led, improved, automated, or shipped.");
  }

  if (sections.length < 4) {
    actions.push("Use clear headings for Summary, Skills, Experience, Projects, and Education.");
  }

  if (!contacts.email || !contacts.phone) {
    actions.push("Place email and phone in the header.");
  }

  if (keywordScore < 55) {
    actions.push(`Mirror the target ${role.label} wording more closely without keyword stuffing.`);
  }

  if (words.length < 250) {
    actions.push("Add more recent, role-relevant achievements before applying.");
  }

  return actions.slice(0, 6);
}

function buildRewritePrompts(coverage, role, metrics) {
  const matched = coverage.matched.slice(0, 5);
  const missing = coverage.missing.slice(0, 5);
  const anchorSkills = matched.length ? matched : role.skills.slice(0, 5);
  const primarySkill = anchorSkills[0] || role.skills[0];
  const metricHint = metrics[0] || "[metric]";

  return {
    summary: [
      `Open with "${role.label}" and connect it to ${anchorSkills.slice(0, 3).join(", ")}.`,
      `Add one proof point with scale or outcome, such as ${metricHint}.`,
      missing.length ? `Weave in truthful evidence for ${missing.slice(0, 3).join(", ")}.` : "Close with domain context, customers, or product impact."
    ],
    bullets: [
      `Improved [workflow or product area] by [metric] using ${primarySkill}.`,
      `Led [project] with [team or stakeholder group], reducing [cost, time, or risk] by [metric].`,
      `Built [solution] for [audience], increasing [business outcome] from [baseline] to [result].`
    ]
  };
}

function scoreTitle(score) {
  if (score >= 85) return "Strong match";
  if (score >= 70) return "Promising match";
  if (score >= 52) return "Needs sharpening";
  return "Needs repositioning";
}

function scoreSummary(score, coverage, keywords, jobText) {
  const targetCount = keywords.length;
  const matchedCount = coverage.matched.length;
  const missing = coverage.missing.slice(0, 3).join(", ");

  if (!jobText.trim()) {
    return `Scored against the selected role baseline with ${matchedCount} of ${targetCount} role signals covered.`;
  }

  if (score >= 80) {
    return `Matches ${matchedCount} of ${targetCount} target signals. Keep the language specific and proof-led.`;
  }

  if (missing) {
    return `Matches ${matchedCount} of ${targetCount} target signals. The fastest lift is adding evidence for ${missing}.`;
  }

  return `Matches ${matchedCount} of ${targetCount} target signals. Tighten the proof points to improve the score.`;
}

function renderReport(report) {
  $("#emptyState").hidden = true;
  $("#results").hidden = false;

  $("#scoreRing").style.setProperty("--score", report.overall);
  $("#overallScore").textContent = report.overall;
  $("#selectedRole").textContent = report.role.label;
  $("#scoreTitle").textContent = report.title;
  $("#scoreSummary").textContent = report.summary;

  $("#keywordScore").textContent = `${report.keywordScore}%`;
  $("#impactScore").textContent = `${report.impactScore}%`;
  $("#structureScore").textContent = `${report.structureScore}%`;
  $("#clarityScore").textContent = `${report.clarityScore}%`;

  renderList("#strengthList", report.strengths);
  renderList("#actionList", report.actions);
  renderPills("#matchedKeywords", report.coverage.matched, false);
  renderPills("#missingKeywords", report.coverage.missing, true);
  $("#matchedCount").textContent = report.coverage.matched.length;
  $("#missingCount").textContent = report.coverage.missing.length;
  renderChecks(report.atsChecks);
  renderList("#summaryPrompts", report.rewrite.summary);
  renderList("#bulletPrompts", report.rewrite.bullets);
}

function renderList(selector, items) {
  const list = $(selector);
  list.replaceChildren();
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.append(li);
  });
}

function renderPills(selector, items, isMissing) {
  const container = $(selector);
  container.replaceChildren();

  const visibleItems = items.length ? items : ["None"];
  visibleItems.forEach((item) => {
    const pill = document.createElement("span");
    pill.className = `keyword-pill${isMissing ? " is-missing" : ""}`;
    pill.textContent = item;
    container.append(pill);
  });
}

function renderChecks(checks) {
  const container = $("#atsChecks");
  container.replaceChildren();

  checks.forEach((check) => {
    const item = document.createElement("article");
    item.className = `check-item is-${check.status}`;

    const dot = document.createElement("span");
    dot.className = "check-dot";
    dot.setAttribute("aria-hidden", "true");

    const copy = document.createElement("div");
    const title = document.createElement("strong");
    const detail = document.createElement("p");
    title.textContent = check.title;
    detail.textContent = check.detail;
    copy.append(title, detail);
    item.append(dot, copy);
    container.append(item);
  });
}

function loadSample() {
  $("#resumeInput").value = sampleResume;
  $("#jobInput").value = sampleJob;
  $("#fileName").textContent = "Sample resume";
  selectRole("software");
  analyzeCurrentResume();
}

function clearInputs() {
  $("#resumeInput").value = "";
  $("#jobInput").value = "";
  $("#resumeFile").value = "";
  $("#fileName").textContent = "No file selected";
  $("#emptyState").hidden = false;
  $("#results").hidden = true;
  state.report = null;
  setStatus("Local analysis", "");
}

function exportReport() {
  if (!state.report) return;

  const report = state.report;
  const lines = [
    "Check-YO-Resume Report",
    `Role: ${report.role.label}`,
    `Overall score: ${report.overall}/100`,
    `Keyword match: ${report.keywordScore}%`,
    `Impact proof: ${report.impactScore}%`,
    `ATS structure: ${report.structureScore}%`,
    `Clarity: ${report.clarityScore}%`,
    "",
    "Strengths",
    ...report.strengths.map((item) => `- ${item}`),
    "",
    "Next actions",
    ...report.actions.map((item) => `- ${item}`),
    "",
    "Matched keywords",
    report.coverage.matched.join(", ") || "None",
    "",
    "Missing keywords",
    report.coverage.missing.join(", ") || "None",
    "",
    "ATS checks",
    ...report.atsChecks.map((check) => `- ${check.title}: ${check.status.toUpperCase()} - ${check.detail}`),
    "",
    "Summary prompts",
    ...report.rewrite.summary.map((item, index) => `${index + 1}. ${item}`),
    "",
    "Bullet upgrades",
    ...report.rewrite.bullets.map((item, index) => `${index + 1}. ${item}`)
  ];

  const blob = new Blob([lines.join("\n")], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "resume-lens-report.txt";
  link.click();
  URL.revokeObjectURL(url);
}

function setStatus(text, tone) {
  const status = $("#analysisStatus");
  status.textContent = text;
  status.classList.remove("is-good", "is-warn", "is-bad");
  if (tone) {
    status.classList.add(`is-${tone}`);
  }
}

function extractPdfText(buffer) {
  const decoder = new TextDecoder("latin1");
  const bytes = new Uint8Array(buffer);
  const chunks = [];
  const chunkSize = 32768;

  for (let index = 0; index < bytes.length; index += chunkSize) {
    chunks.push(decoder.decode(bytes.subarray(index, index + chunkSize)));
  }

  const raw = chunks.join("");
  const parts = [];
  const literalPattern = /\((?:\\.|[^\\()])*\)\s*Tj/g;
  const arrayPattern = /\[(.*?)\]\s*TJ/gs;
  const hexPattern = /<([0-9A-Fa-f\s]{4,})>\s*Tj/g;
  let match;

  while ((match = literalPattern.exec(raw))) {
    parts.push(decodePdfLiteral(match[0].replace(/\)\s*Tj$/, "").slice(1)));
  }

  while ((match = arrayPattern.exec(raw))) {
    const inner = match[1];
    const strings = inner.match(/\((?:\\.|[^\\()])*\)/g) || [];
    strings.forEach((value) => parts.push(decodePdfLiteral(value.slice(1, -1))));
  }

  while ((match = hexPattern.exec(raw))) {
    parts.push(hexToText(match[1]));
  }

  const extracted = parts.join(" ").replace(/\s+/g, " ").trim();
  if (extracted) return extracted;

  return (raw.match(/[A-Za-z][A-Za-z0-9,.;:%$#@/+\-\s]{20,}/g) || [])
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

function decodePdfLiteral(value) {
  return value
    .replace(/\\n/g, " ")
    .replace(/\\r/g, " ")
    .replace(/\\t/g, " ")
    .replace(/\\\(/g, "(")
    .replace(/\\\)/g, ")")
    .replace(/\\\\/g, "\\")
    .replace(/\\([0-7]{1,3})/g, (_, octal) => String.fromCharCode(parseInt(octal, 8)))
    .replace(/\s+/g, " ")
    .trim();
}

function hexToText(hex) {
  const clean = hex.replace(/\s+/g, "");
  let output = "";
  for (let index = 0; index < clean.length; index += 2) {
    const code = parseInt(clean.slice(index, index + 2), 16);
    if (Number.isFinite(code) && code >= 32 && code <= 126) {
      output += String.fromCharCode(code);
    }
  }
  return output.trim();
}

function normalize(text) {
  return text.toLowerCase().replace(/\s+/g, " ").trim();
}

function normalizeTerm(term) {
  return normalize(term).replace(/\s+/g, " ");
}

function cleanTerm(term) {
  return term.replace(/\s+/g, " ").replace(/^[^a-z0-9+#]+|[^a-z0-9+#.]+$/gi, "").trim();
}

function tokenize(text) {
  return normalize(text).match(/[a-z0-9+#.]+(?:-[a-z0-9+#.]+)?/g) || [];
}

function containsTerm(normalizedText, term) {
  const normalizedTerm = normalizeTerm(term);
  if (!normalizedTerm) return false;

  if (/[^a-z0-9\s]/i.test(normalizedTerm) || normalizedTerm.includes(" ")) {
    return normalizedText.includes(normalizedTerm);
  }

  return new RegExp(`\\b${escapeRegExp(normalizedTerm)}\\b`, "i").test(normalizedText);
}

function wordCount(text) {
  return tokenize(text).length;
}

function unique(items) {
  return Array.from(new Set(items.filter(Boolean)));
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
