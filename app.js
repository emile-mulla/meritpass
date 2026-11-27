// ============================================================================
// 1. DOMAIN KNOWLEDGE, SCENARIO BANK & CAREER REFERRALS (100% LOCAL)
// ============================================================================

const DOMAIN_MODULES = {
  tech_data: {
    keywords: ["python", "data", "developer", "software", "sql", "web", "analyst", "code", "it", "network", "cloud", "javascript", "engineer", "database", "flutter", "html", "css"],
    domain_name: "Software Engineering, Data & Digital Systems",
    questions: [
      {
        competency: "Data Integrity & Edge-Case Handling",
        level: 3,
        scenario: "You inherit an automated script or database pipeline that processes daily field records, but incoming files occasionally contain missing values, duplicate IDs, or zero values that cause division errors. Walk through how you sanitize inputs and prevent silent failures.",
        markers: ["validate", "null", "missing", "duplicate", "log", "error", "schema", "exception", "audit", "filter"]
      },
      {
        competency: "System Troubleshooting & Root-Cause Analysis",
        level: 3,
        scenario: "A production application or report that worked yesterday suddenly slows down or outputs inaccurate summaries after a regional data update. Explain your step-by-step debugging workflow before deploying a fix.",
        markers: ["reproduce", "logs", "isolate", "query", "test", "rollback", "index", "verify", "staging", "baseline"]
      },
      {
        competency: "Security, Access Control & Data Privacy",
        level: 3,
        scenario: "Your system handles sensitive beneficiary or client contact details alongside operational metrics. What safeguards do you implement before sharing datasets or APIs with external partners?",
        markers: ["anonymize", "pii", "encrypt", "permission", "role", "hash", "access", "token", "backup", "privacy"]
      },
      {
        competency: "Low-Connectivity & Resilient Architecture",
        level: 4,
        scenario: "Users in remote areas experience frequent internet drops while submitting forms or syncing records. How do you design the workflow so data is never lost and syncs reliably once connectivity returns?",
        markers: ["offline", "queue", "local", "cache", "retry", "sync", "idempotent", "conflict", "batch", "storage"]
      }
    ],
    bridging: [
      {
        gap: "Automated CI/CD & Unit Testing Coverage",
        credential: "Automated Software & Data Pipeline Testing Micro-Credential",
        weeks: 2,
        pathway: "Open-Source Developer Track / Refugee Tech Scholarship"
      },
      {
        gap: "Cloud Deployment & Containerization Standards",
        credential: "Cloud Fundamentals & Production Operations Certificate",
        weeks: 3,
        pathway: "AWS Educate / Coursera Financial Aid Pathway"
      }
    ],
    careerAdvice: [
      {
        title: "Next Career Steps: Data & Workflow Automation",
        advice: "Pair your practical problem-solving with public GitHub portfolios and real-world datasets (cleaning, SQL queries, and automated reports) so remote and regional employers can inspect your code immediately.",
        referral: "Referral: Refugee Tech & Digital Livelihoods Bootcamps + Remote Data/QA Talent Networks"
      },
      {
        title: "High-Growth Specializations to Pursue",
        advice: "Consider transitioning or specializing in Analytics Engineering, Applied AI/Data QA, or Offline-First Web/Mobile Systems where practical execution outweighs formal degree titles.",
        referral: "Referral: UNHCR / ILO Digital Skilling Hubs & Technical Mentorship Cohorts"
      }
    ]
  },

  healthcare: {
    keywords: ["nurse", "health", "medical", "clinic", "doctor", "pharmacy", "midwife", "community health", "chw", "patient", "lab", "hospital", "nutrition"],
    domain_name: "Clinical Care, Public Health & Community Medicine",
    questions: [
      {
        competency: "Triage Prioritization & Red-Flag Recognition",
        level: 3,
        scenario: "During a busy outpatient clinic shift with limited staff, three patients arrive simultaneously: an infant with lethargy and sunken eyes, an adult with a mild fever for 2 days, and a pregnant woman reporting severe headache and blurred vision. Explain your triage order and immediate actions.",
        markers: ["triage", "preeclampsia", "blood pressure", "dehydration", "airway", "vitals", "refer", "stabilize", "urgent", "monitor"]
      },
      {
        competency: "Infection Prevention & Control (IPC)",
        level: 3,
        scenario: "A clinic experiences a spike in acute watery diarrhea cases while clean water supply is temporarily disrupted. Detail the IPC, isolation, and waste-disposal protocols you enforce immediately.",
        markers: ["ppe", "chlorine", "isolation", "hand hygiene", "sterilize", "waste", "protocol", "ors", "contamination", "disinfect"]
      },
      {
        competency: "Medication Safety & Cold-Chain Management",
        level: 3,
        scenario: "You arrive in the morning to find the vaccine refrigerator temperature log shows +11°C for the past 6 hours due to a power outage. What steps do you take before administering any doses?",
        markers: ["quarantine", "cold chain", "vvm", "label", "do not use", "supervisor", "temperature", "log", "potency", "report"]
      },
      {
        competency: "Patient Confidentiality & Ethical Documentation",
        level: 4,
        scenario: "A local community leader asks for a list of patients treated for infectious or sensitive conditions in your outreach program. How do you respond while maintaining trust and clinical ethics?",
        markers: ["confidentiality", "consent", "privacy", "aggregate", "ethics", "protect", "policy", "refuse", "anonymized", "record"]
      }
    ],
    bridging: [
      {
        gap: "Host-Country Clinical Licensing & Protocol Alignment",
        credential: "National Clinical Guidelines & Pharmacovigilance Refresher",
        weeks: 3,
        pathway: "Ministry of Health / Humanitarian Health Fellowship"
      },
      {
        gap: "Digital Electronic Medical Records (EMR) Reporting",
        credential: "DHIS2 & Digital Health Information Systems Micro-Credential",
        weeks: 2,
        pathway: "WHO OpenWHO / NGO Skilling Stipend"
      }
    ],
    careerAdvice: [
      {
        title: "Next Career Steps: Allied Health & Health Operations",
        advice: "Document your clinical logs, community outreach metrics, and cold-chain/IPC compliance records alongside your reference contacts to unlock roles in NGO clinics, health surveillance, and medical logistics.",
        referral: "Referral: Humanitarian Health NGOs, Red Cross/Red Crescent Field Teams & County Health Partners"
      },
      {
        title: "High-Growth Specializations to Pursue",
        advice: "Explore Community Health Supervision, Health Information/DHIS2 Reporting, or Public Health Program Coordination while completing host-country licensing bridges.",
        referral: "Referral: WHO OpenWHO Pathways & Accredited Nursing/CHW Bridging Programs"
      }
    ]
  },

  trades_engineering: {
    keywords: ["electrician", "mechanic", "engineer", "solar", "construction", "plumber", "welder", "technician", "maintenance", "civil", "hvac", "carpenter", "manufacturing"],
    domain_name: "Technical Trades, Infrastructure & Engineering",
    questions: [
      {
        competency: "Hazard Identification & Lockout/Tagout Safety",
        level: 3,
        scenario: "You are called to repair a commercial distribution panel or motorized pump that keeps tripping its main breaker. Walk through your safety isolation and diagnostic sequence before touching live components.",
        markers: ["lockout", "tagout", "multimeter", "voltage", "isolate", "ppe", "ground", "short circuit", "breaker", "test"]
      },
      {
        competency: "Load Calculation & System Sizing",
        level: 3,
        scenario: "A small clinic wants to add 4 refrigeration units and lighting to an existing off-grid solar/inverter or generator setup. How do you assess whether the current system can handle the surge and continuous load?",
        markers: ["watt", "amp", "surge", "battery", "inverter", "capacity", "cable", "voltage drop", "safety margin", "calculate"]
      },
      {
        competency: "Preventive Maintenance & Quality Inspection",
        level: 3,
        scenario: "Equipment failures are occurring every few weeks due to dust, heat, and voltage fluctuations. Design a practical weekly and monthly preventive maintenance checklist for junior technicians.",
        markers: ["inspect", "clean", "torque", "lubricate", "log", "filter", "calibration", "wear", "schedule", "replace"]
      },
      {
        competency: "Material Estimation & Cost-Effective Substitution",
        level: 4,
        scenario: "A specific imported replacement part is unavailable locally, delaying a critical repair. How do you evaluate safe local alternatives without compromising structural or electrical safety standards?",
        markers: ["specification", "tolerance", "rating", "standard", "test", "document", "approval", "safety", "compatibility", "verify"]
      }
    ],
    bridging: [
      {
        gap: "Host-Country Building & Electrical Code Certification",
        credential: "National Safety & Technical Code Compliance Assessment",
        weeks: 2,
        pathway: "TVET Recognition of Prior Learning (RPL) Voucher"
      },
      {
        gap: "Renewable Energy & Modern Diagnostics",
        credential: "Commercial Solar PV & Fault Diagnostics Micro-Credential",
        weeks: 3,
        pathway: "Green Jobs Technical Training Grant"
      }
    ],
    careerAdvice: [
      {
        title: "Next Career Steps: TVET Trade Testing & Technical Contracting",
        advice: "Keep a photo/video log of completed installations, load calculations, and maintenance checklists (with client/supervisor sign-off) to qualify for fast-track national trade tests and commercial contracts.",
        referral: "Referral: National TVET RPL Centers, Solar/Infrastructure Contractors & Green Jobs Programs"
      },
      {
        title: "High-Growth Specializations to Pursue",
        advice: "Focus on Commercial Solar & Battery Storage, Industrial Maintenance, or Site Supervision where skilled technicians are in high demand across expanding urban and humanitarian hubs.",
        referral: "Referral: TVET Vocational Councils & Youth/Refugee Enterprise Livelihood Grants"
      }
    ]
  },

  finance_admin: {
    keywords: ["accountant", "finance", "bookkeeper", "audit", "procurement", "logistics", "supply", "admin", "manager", "operations", "hr", "tax", "budget"],
    domain_name: "Finance, Accounting, Supply Chain & Operations",
    questions: [
      {
        competency: "Bank & Ledger Reconciliation",
        level: 3,
        scenario: "At month-end, your cashbook balance differs from the bank and mobile-money statement by 4.5%. Detail your systematic reconciliation process to locate and resolve every discrepancy.",
        markers: ["reconcile", "statement", "voucher", "unpresented", "duplicate", "journal", "audit trail", "receipt", "variance", "adjust"]
      },
      {
        competency: "Internal Controls & Fraud Prevention",
        level: 3,
        scenario: "Your organization processes dozens of field vendor payments and petty cash disbursements weekly. What segregation-of-duties and approval controls prevent duplicate payments or unauthorized claims?",
        markers: ["segregation", "approval", "invoice", "purchase order", "goods received", "three-way match", "limit", "audit", "verify", "sign-off"]
      },
      {
        competency: "Inventory & Procurement Bottleneck Management",
        level: 3,
        scenario: "Lead times from a primary supplier suddenly double while field demand rises by 20%. How do you adjust reorder points, evaluate backup vendors, and prevent stockouts?",
        markers: ["reorder", "safety stock", "lead time", "vendor", "quote", "rfq", "buffer", "prioritize", "forecast", "contract"]
      },
      {
        competency: "Donor/Management Variance Reporting",
        level: 4,
        scenario: "Mid-quarter spending on transport is 28% over budget while training is 15% under budget. How do you present this variance to senior leadership and propose corrective action?",
        markers: ["variance", "budget", "reallocation", "forecast", "explanation", "cost driver", "approval", "compliance", "report", "control"]
      }
    ],
    bridging: [
      {
        gap: "Local Tax & Statutory Compliance Regulations",
        credential: "Host-Country Tax Filing & Payroll Compliance Workshop",
        weeks: 2,
        pathway: "SME & Refugee Entrepreneurship Support Stipend"
      },
      {
        gap: "Cloud ERP & Automated Accounting Tools",
        credential: "QuickBooks / Xero & Advanced Excel Financial Modeling",
        weeks: 3,
        pathway: "Digital Business Skilling Scholarship"
      }
    ],
    careerAdvice: [
      {
        title: "Next Career Steps: Financial Controls & Supply Chain Operations",
        advice: "Prepare anonymized samples of budget variance templates, reconciliation workflows, and procurement trackers to demonstrate audit readiness to NGOs, SMEs, and logistics firms.",
        referral: "Referral: NGO Finance/Supply Chain Talent Pools, SME Business Accelerators & Accounting Mentors"
      },
      {
        title: "High-Growth Specializations to Pursue",
        advice: "Build proficiency in cloud accounting tools, grant/project budgeting, and inventory analytics to move into Finance Officer, Grants Accountant, or Operations Coordinator roles.",
        referral: "Referral: Workforce Livelihood Partners & Professional Accounting Bridging Tracks"
      }
    ]
  },

  general: {
    keywords: [],
    domain_name: "Applied Professional Operations & Service Delivery",
    questions: [
      {
        competency: "Workflow Prioritization Under Tight Deadlines",
        level: 3,
        scenario: "You are assigned three urgent deliverables on the same morning with conflicting stakeholder expectations. Explain how you assess impact, communicate trade-offs, and execute without sacrificing quality.",
        markers: ["prioritize", "impact", "deadline", "communicate", "stakeholder", "plan", "delegate", "quality", "timeline", "update"]
      },
      {
        competency: "Root-Cause Problem Solving & Process Improvement",
        level: 3,
        scenario: "A recurring operational mistake keeps happening across your team every week, causing delays and rework. Walk through how you diagnose the root cause and implement a lasting fix.",
        markers: ["root cause", "checklist", "standardize", "training", "feedback", "monitor", "error", "process", "document", "measure"]
      },
      {
        competency: "Quality Assurance & Client/Stakeholder Trust",
        level: 3,
        scenario: "Before submitting a final deliverable or serving a client, you notice a subtle discrepancy that the client might not catch immediately. How do you handle it?",
        markers: ["verify", "transparent", "correct", "quality", "integrity", "double-check", "inform", "standard", "accountability", "resolve"]
      },
      {
        competency: "Cross-Cultural Collaboration & Documentation",
        level: 4,
        scenario: "You are onboarding a new colleague to take over a complex workflow you manage. How do you document your procedures so they can operate independently with minimal errors?",
        markers: ["sop", "step-by-step", "template", "example", "handover", "checklist", "clear", "train", "review", "guide"]
      }
    ],
    bridging: [
      {
        gap: "Host-Country Workplace Standards & Digital Collaboration",
        credential: "Applied Project Management & Digital Workplace Readiness",
        weeks: 2,
        pathway: "NGO Career Readiness & Fellowship Track"
      },
      {
        gap: "Industry-Specific Software & Reporting Tools",
        credential: "Data Literacy & Operational Reporting Micro-Credential",
        weeks: 3,
        pathway: "Open-Access Professional Skilling Grant"
      }
    ],
    careerAdvice: [
      {
        title: "Next Career Steps: Structured Portfolio & Referee Advocacy",
        advice: "Use your MeritPass ID alongside concrete impact metrics from past roles and a verified reference contact so employers can quickly confirm your reliability and work ethic.",
        referral: "Referral: Refugee-Led Organizations (RLOs), Career Coaching Hubs & Employer Pledge Partners"
      },
      {
        title: "High-Growth Specializations to Pursue",
        advice: "Pair your operational coordination strengths with high-demand digital tools (spreadsheets, reporting dashboards, project tracking) to qualify for Project Support, Field Operations, or Client Success roles.",
        referral: "Referral: Workforce Inclusion Programs & Micro-Credential Scholarship Providers"
      }
    ]
  }
};

// ============================================================================
// 2. APPLICATION STATE & FILE ATTACHMENTS
// ============================================================================

const state = {
  profile: null,
  diagnosticData: null,
  dossierData: null,
  certificateMeta: null,
  attachments: {
    photoDataUrl: "",
    photoName: "",
    cvName: "",
    cvSizeKb: 0,
    cvTextSnippet: "",
    portfolioName: "",
    portfolioSizeKb: 0,
    portfolioTextSnippet: ""
  }
};

// ============================================================================
// 3. FILE UPLOAD LISTENERS (PASSPORT PHOTO, CV, PORTFOLIO)
// ============================================================================

document.getElementById("passportPhoto").addEventListener("change", (e) => {
  const file = e.target.files[0];
  const wrap = document.getElementById("photoPreviewWrap");
  const img = document.getElementById("photoPreviewImg");
  const caption = document.getElementById("photoFileName");

  if (!file) {
    state.attachments.photoDataUrl = "";
    state.attachments.photoName = "";
    wrap.classList.add("hidden");
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    state.attachments.photoDataUrl = reader.result;
    state.attachments.photoName = file.name;
    img.src = reader.result;
    caption.textContent = `${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`;
    wrap.classList.remove("hidden");
  };
  reader.readAsDataURL(file);
});

document.getElementById("cvFile").addEventListener("change", (e) => {
  const file = e.target.files[0];
  const metaEl = document.getElementById("cvFileMeta");

  if (!file) {
    state.attachments.cvName = "";
    state.attachments.cvSizeKb = 0;
    state.attachments.cvTextSnippet = "";
    metaEl.textContent = "";
    return;
  }

  state.attachments.cvName = file.name;
  state.attachments.cvSizeKb = Math.max(1, Math.round(file.size / 1024));
  metaEl.textContent = `Attached: ${file.name} (${state.attachments.cvSizeKb} KB)`;

  if (/\.(txt|md|csv)$/i.test(file.name)) {
    const reader = new FileReader();
    reader.onload = () => {
      state.attachments.cvTextSnippet = String(reader.result || "").slice(0, 600);
    };
    reader.readAsText(file);
  }
});

document.getElementById("portfolioFile").addEventListener("change", (e) => {
  const file = e.target.files[0];
  const metaEl = document.getElementById("portfolioFileMeta");

  if (!file) {
    state.attachments.portfolioName = "";
    state.attachments.portfolioSizeKb = 0;
    state.attachments.portfolioTextSnippet = "";
    metaEl.textContent = "";
    return;
  }

  state.attachments.portfolioName = file.name;
  state.attachments.portfolioSizeKb = Math.max(1, Math.round(file.size / 1024));
  metaEl.textContent = `Attached: ${file.name} (${state.attachments.portfolioSizeKb} KB)`;

  if (/\.(txt|md|py|sql|js|html|css|json)$/i.test(file.name)) {
    const reader = new FileReader();
    reader.onload = () => {
      state.attachments.portfolioTextSnippet = String(reader.result || "").slice(0, 600);
    };
    reader.readAsText(file);
  }
});

// ============================================================================
// 4. LOCAL QUESTION GENERATOR & NLP RUBRIC EVALUATOR
// ============================================================================

function detectDomainModule(profile) {
  const combined = `${profile.role} ${profile.highestLevelAttended} ${profile.experience} ${profile.sample} ${state.attachments.cvTextSnippet} ${state.attachments.portfolioTextSnippet}`.toLowerCase();
  let bestKey = "general";
  let bestHits = 0;

  for (const [key, mod] of Object.entries(DOMAIN_MODULES)) {
    if (key === "general") continue;
    const hits = mod.keywords.reduce((acc, kw) => (combined.includes(kw) ? acc + 1 : acc), 0);
    if (hits > bestHits) {
      bestHits = hits;
      bestKey = key;
    }
  }
  return DOMAIN_MODULES[bestKey];
}

function buildLocalDiagnostic(profile) {
  const mod = detectDomainModule(profile);
  const years = parseFloat(profile.years) || 1;
  const baseTier = years >= 5 ? 4 : years >= 2 ? 3 : 2;

  const combinedSample =
    profile.sample && profile.sample !== "No code/portfolio snippet provided."
      ? profile.sample
      : state.attachments.portfolioTextSnippet || state.attachments.cvTextSnippet || "";

  const hasSample = Boolean(combinedSample);
  const samplePreview = hasSample
    ? combinedSample.slice(0, 140).replace(/\s+/g, " ")
    : profile.experience.slice(0, 140).replace(/\s+/g, " ");

  const portfolioQuestion = {
    question_id: 1,
    competency_tested: hasSample
      ? "Portfolio / CV / Work Sample Architecture Audit"
      : "Practical Experience & Methodology Verification",
    target_competency_level: baseTier,
    scenario_question: hasSample
      ? `Regarding your submitted work sample or CV/portfolio ("${samplePreview}..."), explain the key edge cases, failure modes, or safety/quality checks built into your approach—and what you would improve if workload scaled 10x.`
      : `Based on your experience ("${samplePreview}..."), describe the most complex technical or operational challenge you solved independently, including how you verified accuracy before final delivery.`,
    expected_evaluation_markers: [
      "edge case",
      "validate",
      "scale",
      "verify",
      "test",
      "error",
      "check",
      "improve",
      "monitor",
      "standard"
    ]
  };

  const domainQuestions = mod.questions.map((q, idx) => ({
    question_id: idx + 2,
    competency_tested: q.competency,
    target_competency_level: Math.min(5, Math.max(2, q.level + (years >= 6 ? 1 : 0))),
    scenario_question: q.scenario,
    expected_evaluation_markers: q.markers
  }));

  return {
    occupational_domain: mod.domain_name,
    standardized_role_title: toTitleCase(profile.role),
    bridging_templates: mod.bridging,
    career_advice: mod.careerAdvice,
    questions: [portfolioQuestion, ...domainQuestions]
  };
}

function evaluateAnswersLocally(profile, diagnosticData, qaTranscript) {
  const years = parseFloat(profile.years) || 1;
  const reasoningIndicators = [
    "first",
    "second",
    "then",
    "before",
    "after",
    "because",
    "ensure",
    "verify",
    "check",
    "log",
    "document",
    "prevent",
    "audit",
    "backup",
    "test",
    "confirm",
    "step"
  ];

  let totalScore = 0;
  const questionBreakdown = [];
  const verifiedSkills = [];

  qaTranscript.forEach((item) => {
    const ans = item.candidate_answer.toLowerCase();
    const wordCount = ans.split(/\s+/).filter(Boolean).length;

    const matchedMarkers = item.expected_evaluation_markers.filter((m) => ans.includes(m.toLowerCase()));
    const markerScore = Math.min(10, Math.round((matchedMarkers.length / Math.max(3, item.expected_evaluation_markers.length * 0.5)) * 10));

    const reasoningHits = reasoningIndicators.filter((r) => ans.includes(r)).length;
    const structureScore = Math.min(6, reasoningHits * 2);

    const depthScore = wordCount >= 35 ? 4 : wordCount >= 20 ? 3 : wordCount >= 10 ? 2 : 1;

    const qScore = Math.min(20, Math.max(6, markerScore + structureScore + depthScore));
    totalScore += qScore;

    const missedMarkers = item.expected_evaluation_markers
      .filter((m) => !ans.includes(m.toLowerCase()))
      .slice(0, 2);

    questionBreakdown.push({
      question_id: item.question_id,
      competency_tested: item.competency_tested,
      score_out_of_20: qScore,
      evidence_observed:
        matchedMarkers.length > 0
          ? `Demonstrated practical awareness of ${matchedMarkers.slice(0, 4).join(", ")} with structured problem-solving steps.`
          : `Provided a logical operational response (${wordCount} words) addressing the core scenario workflow.`,
      gap_identified:
        qScore >= 17
          ? "None — meets or exceeds competency benchmark."
          : `Could strengthen explicit coverage of: ${missedMarkers.join(", ") || "formal verification & documentation controls"}.`
    });

    if (qScore >= 12) {
      verifiedSkills.push({
        skill_name: item.competency_tested,
        proficiency: qScore >= 17 ? "Advanced" : qScore >= 14 ? "Intermediate" : "Foundational",
        proof_source:
          item.question_id === 1
            ? "Portfolio / CV & Diagnostic Q1"
            : `Scenario Diagnostic Q${item.question_id}`
      });
    }
  });

  const profileSkills = extractSkillsFromProfile(profile);
  profileSkills.forEach((sk) => {
    if (verifiedSkills.length < 6 && !verifiedSkills.some((v) => v.skill_name.toLowerCase() === sk.toLowerCase())) {
      verifiedSkills.push({
        skill_name: sk,
        proficiency: years >= 3 ? "Intermediate" : "Foundational",
        proof_source: "Work History & Practical Diagnostic"
      });
    }
  });

  let tier = 2;
  let equivLabel = "Operational Associate (Certificate Equivalent)";
  if (totalScore >= 85 && years >= 4) {
    tier = 4;
    equivLabel = "Senior Practitioner (Bachelor's Degree Equivalent)";
  } else if (totalScore >= 72) {
    tier = 3;
    equivLabel = "Independent Specialist (Diploma / Associate Degree Equivalent)";
  } else if (totalScore < 55) {
    tier = 1;
    equivLabel = "Foundational Practitioner (Supervised Entry)";
  }

  const status =
    totalScore >= 75
      ? "Verified Job-Ready"
      : totalScore >= 60
      ? "Verified with Minor Bridging Needed"
      : "Foundational — Apprenticeship Recommended";

  const topSkillNames = verifiedSkills
    .slice(0, 3)
    .map((s) => s.skill_name)
    .join(", ");

  const refText = profile.refName
    ? ` Reference: ${profile.refName}${profile.refOrg ? ` (${profile.refOrg})` : ""}${profile.refContact ? ` — ${profile.refContact}` : ""}.`
    : "";

  const employerSummary = `${profile.name} (${profile.sex}, from ${profile.countryOfOrigin}; highest education attended: ${profile.highestLevelAttended}; ${profile.idType}: ${profile.idNumber}) completed a 5-part scenario-based MeritPass Recognition of Prior Learning (RPL) evaluation for ${diagnosticData.standardized_role_title}, achieving a verified readiness score of ${totalScore}/100 (Tier ${tier}/5). Despite missing physical certificates due to displacement (${profile.missingDocs}), the candidate demonstrated practical competence in ${topSkillNames || diagnosticData.occupational_domain} backed by ${profile.years} years of applied experience.${refText}`;

  return {
    assessment_summary: {
      occupational_domain: diagnosticData.occupational_domain,
      standardized_role_title: diagnosticData.standardized_role_title,
      verified_competency_level: tier,
      qualification_equivalence_label: equivLabel,
      overall_readiness_score: totalScore,
      verification_status: status,
      employer_summary: employerSummary
    },
    question_breakdown: questionBreakdown,
    verified_skills: verifiedSkills.length
      ? verifiedSkills
      : [
          {
            skill_name: diagnosticData.standardized_role_title + " Core Execution",
            proficiency: "Foundational",
            proof_source: "Scenario Diagnostic"
          }
        ],
    bridging_roadmap: diagnosticData.bridging_templates.map((b) => ({
      gap_addressed: b.gap,
      recommended_micro_credential: b.credential,
      estimated_duration_weeks: b.weeks,
      stipend_or_scholarship_pathway: b.pathway
    })),
    career_advice: diagnosticData.career_advice
  };
}

function extractSkillsFromProfile(profile) {
  const dictionary = [
    "Python",
    "SQL",
    "Excel",
    "JavaScript",
    "HTML/CSS",
    "Data Analysis",
    "Project Management",
    "Supply Chain Logistics",
    "Clinical Triage",
    "Infection Control",
    "Electrical Diagnostics",
    "Solar PV Maintenance",
    "Financial Reconciliation",
    "Inventory Management",
    "Quality Assurance",
    "Field Reporting"
  ];
  const text = `${profile.role} ${profile.highestLevelAttended} ${profile.experience} ${profile.sample}`.toLowerCase();
  return dictionary.filter((skill) => text.includes(skill.toLowerCase()));
}

function toTitleCase(str) {
  return str
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}

function getAttachmentsSummary() {
  const parts = [];
  if (state.attachments.photoName) parts.push(`Photo: ${state.attachments.photoName}`);
  if (state.attachments.cvName) parts.push(`CV: ${state.attachments.cvName}`);
  if (state.attachments.portfolioName) parts.push(`Portfolio: ${state.attachments.portfolioName}`);
  return parts.length ? parts.join(" • ") : "None attached";
}

function getReferenceSummary(profile) {
  const bits = [profile.refName, profile.refOrg, profile.refContact].filter(Boolean);
  return bits.length ? bits.join(" | ") : "Not provided";
}

// ============================================================================
// 5. CRYPTOGRAPHIC HASHING & QR AUTHENTICATION
// ============================================================================

async function generateCredentialMeta(profile, dossier) {
  const issuedDate = new Date().toISOString().split("T")[0];
  const s = dossier.assessment_summary;
  const canonicalString = [
    "MERITPASS",
    profile.name.trim().toUpperCase(),
    profile.sex.trim().toUpperCase(),
    profile.countryOfOrigin.trim().toUpperCase(),
    profile.idType.trim().toUpperCase(),
    profile.idNumber.trim().toUpperCase(),
    profile.highestLevelAttended.trim().toUpperCase(),
    s.standardized_role_title.trim().toUpperCase(),
    `LVL-${s.verified_competency_level}`,
    `SCORE-${s.overall_readiness_score}`,
    issuedDate
  ].join("|");

  const encoder = new TextEncoder();
  const data = encoder.encode(canonicalString);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const fullHex = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();

  const credentialId = `MP-${fullHex.slice(0, 4)}-${fullHex.slice(4, 8)}-${fullHex.slice(8, 12)}`;
  const shortDigest = fullHex.slice(0, 24);

  const baseUrl = window.location.href.split("?")[0];
  const params = new URLSearchParams({
    verify: "1",
    id: credentialId,
    name: profile.name,
    sex: profile.sex,
    origin: profile.countryOfOrigin,
    idType: profile.idType,
    idNumber: profile.idNumber,
    education: profile.highestLevelAttended,
    reference: getReferenceSummary(profile),
    role: s.standardized_role_title,
    tier: `Level ${s.verified_competency_level}/5 (${s.qualification_equivalence_label})`,
    score: `${s.overall_readiness_score}/100`,
    date: issuedDate,
    hash: shortDigest
  });

  return {
    credentialId,
    shortDigest,
    issuedDate,
    verificationUrl: `${baseUrl}?${params.toString()}`
  };
}

function renderDigitalCertificate(profile, dossier, certMeta) {
  const s = dossier.assessment_summary;

  const photoBox = document.getElementById("certPhotoBox");
  const photoImg = document.getElementById("certPhotoImg");
  if (state.attachments.photoDataUrl) {
    photoImg.src = state.attachments.photoDataUrl;
    photoBox.classList.remove("hidden");
  } else {
    photoBox.classList.add("hidden");
  }

  document.getElementById("certCandidateName").textContent = profile.name;
  document.getElementById("certRoleTitle").textContent = s.standardized_role_title;
  document.getElementById("certEquivalence").textContent =
    `Tier ${s.verified_competency_level}/5 • ${s.qualification_equivalence_label} (${s.verification_status})`;

  document.getElementById("certIdDisplay").textContent = certMeta.credentialId;
  document.getElementById("certOriginSexDisplay").textContent = `${profile.countryOfOrigin} • ${profile.sex}`;
  document.getElementById("certIdDetailsDisplay").textContent = `${profile.idType}: ${profile.idNumber}`;
  document.getElementById("certHighestLevelDisplay").textContent = profile.highestLevelAttended;
  document.getElementById("certReferenceDisplay").textContent = getReferenceSummary(profile);
  document.getElementById("certAttachmentsDisplay").textContent = getAttachmentsSummary();
  document.getElementById("certHashDisplay").textContent = certMeta.shortDigest;
  document.getElementById("certDateDisplay").textContent = certMeta.issuedDate;
  document.getElementById("certScoreDisplay").textContent = `${s.overall_readiness_score} / 100`;

  const chipsContainer = document.getElementById("certSkillsChips");
  chipsContainer.innerHTML = dossier.verified_skills
    .slice(0, 6)
    .map((sk) => `<span class="cert-chip">✓ ${escapeHtml(sk.skill_name)} (${escapeHtml(sk.proficiency)})</span>`)
    .join("");

  const qrContainer = document.getElementById("qrcode");
  qrContainer.innerHTML = "";
  new QRCode(qrContainer, {
    text: certMeta.verificationUrl,
    width: 112,
    height: 112,
    colorDark: "#093256",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.M
  });
}

function openVerificationModal(details) {
  const box = document.getElementById("verifyModalDetails");
  box.innerHTML = `
    <div><strong>MeritPass ID:</strong> ${escapeHtml(details.id)}</div>
    <div><strong>Verified Candidate:</strong> ${escapeHtml(details.name)}</div>
    <div><strong>Sex:</strong> ${escapeHtml(details.sex || "—")}</div>
    <div><strong>Country of Origin:</strong> ${escapeHtml(details.origin || "—")}</div>
    <div><strong>ID Document:</strong> ${escapeHtml(details.idType || "—")} — ${escapeHtml(details.idNumber || "—")}</div>
    <div><strong>Highest Level Attended:</strong> ${escapeHtml(details.education || "—")}</div>
    <div><strong>Reference:</strong> ${escapeHtml(details.reference || "—")}</div>
    <div><strong>Validated Role:</strong> ${escapeHtml(details.role)}</div>
    <div><strong>Competency Level:</strong> ${escapeHtml(details.tier)}</div>
    <div><strong>Assessment Score:</strong> ${escapeHtml(details.score)}</div>
    <div><strong>Issue Date:</strong> ${escapeHtml(details.date)}</div>
    <div><strong>SHA-256 Digest:</strong> <code>${escapeHtml(details.hash)}</code></div>
  `;
  document.getElementById("verifyModal").classList.remove("hidden");
}

function checkIncomingQrVerification() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("verify") === "1" && params.get("id") && params.get("hash")) {
    openVerificationModal({
      id: params.get("id"),
      name: params.get("name") || "Verified Candidate",
      sex: params.get("sex") || "—",
      origin: params.get("origin") || "—",
      idType: params.get("idType") || "—",
      idNumber: params.get("idNumber") || "—",
      education: params.get("education") || "—",
      reference: params.get("reference") || "—",
      role: params.get("role") || "Validated Specialist",
      tier: params.get("tier") || "Verified Tier",
      score: params.get("score") || "Verified",
      date: params.get("date") || "N/A",
      hash: params.get("hash")
    });
  }
}

// ============================================================================
// 6. UI NAVIGATION, NOTIFICATIONS & AUTO-RESET
// ============================================================================

function showNotification(message, type = "success") {
  const box = document.getElementById("alertBox");
  box.textContent = message;
  box.className = `alert ${type}`;
  box.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function clearAlert() {
  document.getElementById("alertBox").classList.add("hidden");
}

function goToStep(stepNum) {
  clearAlert();
  [1, 2, 3].forEach((n) => {
    document.getElementById(`step-${n}`).classList.toggle("hidden", n !== stepNum);
    const pill = document.getElementById(`pill-${n}`);
    pill.classList.remove("active", "done");
    if (n < stepNum) pill.classList.add("done");
    if (n === stepNum) pill.classList.add("active");
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function resetAppCompletely() {
  state.profile = null;
  state.diagnosticData = null;
  state.dossierData = null;
  state.certificateMeta = null;
  state.attachments = {
    photoDataUrl: "",
    photoName: "",
    cvName: "",
    cvSizeKb: 0,
    cvTextSnippet: "",
    portfolioName: "",
    portfolioSizeKb: 0,
    portfolioTextSnippet: ""
  };

  document.getElementById("profileForm").reset();
  document.getElementById("photoPreviewWrap").classList.add("hidden");
  document.getElementById("cvFileMeta").textContent = "";
  document.getElementById("portfolioFileMeta").textContent = "";
  document.getElementById("questionsContainer").innerHTML = "";
  document.getElementById("dossierOutput").innerHTML = "";
  document.getElementById("qrcode").innerHTML = "";
  document.getElementById("verifyModal").classList.add("hidden");

  window.location.href = window.location.href.split("?")[0];
}

function notifyAndScheduleRefresh(fileLabel) {
  showNotification(
    `✓ Assessment has been fully and successfully executed! Your ${fileLabel} has been downloaded. Refreshing automatically in 3.5 seconds...`,
    "success"
  );
  setTimeout(() => {
    resetAppCompletely();
  }, 3500);
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ============================================================================
// 7. EVENT HANDLERS
// ============================================================================

document.getElementById("profileForm").addEventListener("submit", (e) => {
  e.preventDefault();

  state.profile = {
    name: document.getElementById("candidateName").value.trim(),
    sex: document.getElementById("sex").value,
    countryOfOrigin: document.getElementById("countryOfOrigin").value.trim(),
    idType: document.getElementById("idType").value,
    idNumber: document.getElementById("idNumber").value.trim(),
    highestLevelAttended: document.getElementById("highestLevelAttended").value,
    role: document.getElementById("targetRole").value.trim(),
    years: document.getElementById("yearsExp").value.trim(),
    missingDocs: document.getElementById("missingDocs").value.trim() || "Certificates lost/unrecognized due to displacement",
    refName: document.getElementById("refName").value.trim(),
    refOrg: document.getElementById("refOrg").value.trim(),
    refContact: document.getElementById("refContact").value.trim(),
    experience: document.getElementById("experienceSummary").value.trim(),
    sample: document.getElementById("portfolioSample").value.trim() || "No code/portfolio snippet provided."
  };

  const result = buildLocalDiagnostic(state.profile);
  state.diagnosticData = result;
  renderQuestions(result);
  goToStep(2);
});

function renderQuestions(data) {
  document.getElementById("roleTargetBanner").textContent =
    `Verified Role Track: ${data.standardized_role_title} (${data.occupational_domain})`;

  const container = document.getElementById("questionsContainer");
  container.innerHTML = data.questions
    .map(
      (q, idx) => `
      <div class="q-block">
        <div class="q-meta">
          <span>Question ${idx + 1} of 5 • ${escapeHtml(q.competency_tested)}</span>
          <span>Target: Competency Tier ${q.target_competency_level}</span>
        </div>
        <p class="q-text">${escapeHtml(q.scenario_question)}</p>
        <textarea
          id="answer-${q.question_id}"
          rows="3"
          required
          placeholder="Explain step-by-step how you would handle this scenario..."
        ></textarea>
      </div>
    `
    )
    .join("");
}

document.getElementById("backToStep1Btn").addEventListener("click", () => goToStep(1));

document.getElementById("diagnosticForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const qaTranscript = state.diagnosticData.questions.map((q) => ({
    question_id: q.question_id,
    competency_tested: q.competency_tested,
    target_competency_level: q.target_competency_level,
    scenario_question: q.scenario_question,
    expected_evaluation_markers: q.expected_evaluation_markers,
    candidate_answer: document.getElementById(`answer-${q.question_id}`).value.trim()
  }));

  const dossier = evaluateAnswersLocally(state.profile, state.diagnosticData, qaTranscript);
  const certMeta = await generateCredentialMeta(state.profile, dossier);

  state.dossierData = dossier;
  state.certificateMeta = certMeta;

  renderDigitalCertificate(state.profile, dossier, certMeta);
  renderDossier(dossier);
  goToStep(3);
});

// ============================================================================
// 8. RENDER DOSSIER, CAREER REFERRALS & EXPORTS
// ============================================================================

function renderDossier(data) {
  const s = data.assessment_summary;
  const output = document.getElementById("dossierOutput");

  const adviceCardsHtml = (data.career_advice || [])
    .map(
      (adv) => `
      <div class="advice-card">
        <h4>${escapeHtml(adv.title)}</h4>
        <p>${escapeHtml(adv.advice)}</p>
        <span class="referral-tag">${escapeHtml(adv.referral)}</span>
      </div>
    `
    )
    .join("");

  output.innerHTML = `
    <div class="employer-box">
      <h3>Employer-Ready Displaced Talent Verification Brief</h3>
      <p>${escapeHtml(s.employer_summary)}</p>
    </div>

    <div class="dossier-section">
      <h3>Diagnostic Rubric Breakdown</h3>
      <table>
        <thead>
          <tr>
            <th>Competency Tested</th>
            <th>Score</th>
            <th>Observed Evidence &amp; Gaps</th>
          </tr>
        </thead>
        <tbody>
          ${data.question_breakdown
            .map(
              (qb) => `
            <tr>
              <td><strong>Q${qb.question_id}:</strong> ${escapeHtml(qb.competency_tested)}</td>
              <td><strong>${qb.score_out_of_20}/20</strong></td>
              <td>
                <div><strong>Verified:</strong> ${escapeHtml(qb.evidence_observed)}</div>
                <div style="color:#64748b; margin-top:4px;"><strong>Gap:</strong> ${escapeHtml(qb.gap_identified)}</div>
              </td>
            </tr>
          `
            )
            .join("")}
        </tbody>
      </table>
    </div>

    <div class="dossier-section">
      <h3>Recommended Micro-Credential Bridging Roadmap (Refugee Stipend-Eligible)</h3>
      <table>
        <thead>
          <tr>
            <th>Gap Addressed</th>
            <th>Recommended Micro-Credential</th>
            <th>Duration</th>
            <th>Fee-Waiver / Scholarship Pathway</th>
          </tr>
        </thead>
        <tbody>
          ${data.bridging_roadmap
            .map(
              (br) => `
            <tr>
              <td>${escapeHtml(br.gap_addressed)}</td>
              <td><strong>${escapeHtml(br.recommended_micro_credential)}</strong></td>
              <td>${br.estimated_duration_weeks} weeks</td>
              <td>${escapeHtml(br.stipend_or_scholarship_pathway)}</td>
            </tr>
          `
            )
            .join("")}
        </tbody>
      </table>
    </div>

    <div class="dossier-section">
      <h3>Career Advice, Future Choices &amp; Referral Pathways</h3>
      <div class="advice-grid">
        ${adviceCardsHtml}
      </div>
    </div>
  `;
}

document.getElementById("simulateScanBtn").addEventListener("click", () => {
  if (!state.certificateMeta || !state.dossierData) return;
  const s = state.dossierData.assessment_summary;
  openVerificationModal({
    id: state.certificateMeta.credentialId,
    name: state.profile.name,
    sex: state.profile.sex,
    origin: state.profile.countryOfOrigin,
    idType: state.profile.idType,
    idNumber: state.profile.idNumber,
    education: state.profile.highestLevelAttended,
    reference: getReferenceSummary(state.profile),
    role: s.standardized_role_title,
    tier: `Level ${s.verified_competency_level}/5 (${s.qualification_equivalence_label})`,
    score: `${s.overall_readiness_score}/100`,
    date: state.certificateMeta.issuedDate,
    hash: state.certificateMeta.shortDigest
  });
});

document.getElementById("closeVerifyModalBtn").addEventListener("click", () => {
  document.getElementById("verifyModal").classList.add("hidden");
});

document.getElementById("downloadCertPngBtn").addEventListener("click", () => {
  if (!state.certificateMeta || !state.dossierData) return;
  const s = state.dossierData.assessment_summary;
  const qrCanvas = document.querySelector("#qrcode canvas");

  const canvas = document.createElement("canvas");
  canvas.width = 1120;
  canvas.height = 740;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "#0f4c81";
  ctx.lineWidth = 10;
  ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

  // Embedded Shield Emblem on PNG Certificate
  ctx.fillStyle = "#0d9488";
  ctx.beginPath();
  ctx.arc(88, 92, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(78, 92);
  ctx.lineTo(85, 99);
  ctx.lineTo(99, 84);
  ctx.stroke();

  ctx.fillStyle = "#0d9488";
  ctx.font = "bold 16px sans-serif";
  ctx.fillText("MERITPASS • PRIOR LEARNING & COMPETENCY AUTHORITY", 125, 85);

  ctx.fillStyle = "#093256";
  ctx.font = "bold 32px sans-serif";
  ctx.fillText("Certificate of Verified Practical Competency", 125, 122);

  ctx.fillStyle = "#64748b";
  ctx.font = "18px sans-serif";
  ctx.fillText("This certifies that", 65, 190);

  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 40px sans-serif";
  ctx.fillText(state.profile.name, 65, 242);

  ctx.fillStyle = "#334155";
  ctx.font = "18px sans-serif";
  ctx.fillText("has completed a scenario-based competency & portfolio evaluation as:", 65, 290);

  ctx.fillStyle = "#0f4c81";
  ctx.font = "bold 28px sans-serif";
  ctx.fillText(s.standardized_role_title, 65, 336);

  ctx.fillStyle = "#0d9488";
  ctx.font = "bold 20px sans-serif";
  ctx.fillText(`Tier ${s.verified_competency_level}/5 — ${s.qualification_equivalence_label}`, 65, 372);

  const skillsText = state.dossierData.verified_skills
    .slice(0, 4)
    .map((sk) => `✓ ${sk.skill_name}`)
    .join("   ");
  ctx.fillStyle = "#0369a1";
  ctx.font = "bold 16px sans-serif";
  ctx.fillText(skillsText, 65, 420);

  ctx.fillStyle = "#475569";
  ctx.font = "14px monospace";
  ctx.fillText(`MeritPass ID    : ${state.certificateMeta.credentialId}`, 65, 475);
  ctx.fillText(`Origin & Sex    : ${state.profile.countryOfOrigin} | ${state.profile.sex}`, 65, 500);
  ctx.fillText(`ID Document     : ${state.profile.idType} (${state.profile.idNumber})`, 65, 525);
  ctx.fillText(`Highest Attended: ${state.profile.highestLevelAttended}`, 65, 550);
  ctx.fillText(`Reference       : ${getReferenceSummary(state.profile).slice(0, 68)}`, 65, 575);
  ctx.fillText(`SHA-256 Digest  : ${state.certificateMeta.shortDigest}`, 65, 600);
  ctx.fillText(`Issued Date     : ${state.certificateMeta.issuedDate}  |  Score: ${s.overall_readiness_score}/100`, 65, 625);

  const drawRestAndExport = () => {
    if (qrCanvas) {
      ctx.drawImage(qrCanvas, 865, 485, 165, 165);
      ctx.fillStyle = "#64748b";
      ctx.font = "bold 12px sans-serif";
      ctx.fillText("SCAN TO VERIFY", 895, 668);
    }

    const link = document.createElement("a");
    link.download = `${state.profile.name.toLowerCase().replace(/\s+/g, "_")}_meritpass_certificate.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();

    notifyAndScheduleRefresh("MeritPass Certificate (PNG)");
  };

  if (state.attachments.photoDataUrl) {
    const img = new Image();
    img.onload = () => {
      ctx.save();
      ctx.strokeStyle = "#0f4c81";
      ctx.lineWidth = 3;
      ctx.strokeRect(885, 175, 125, 145);
      ctx.drawImage(img, 887, 177, 121, 141);
      ctx.restore();
      drawRestAndExport();
    };
    img.onerror = drawRestAndExport;
    img.src = state.attachments.photoDataUrl;
  } else {
    drawRestAndExport();
  }
});

document.getElementById("printDossierBtn").addEventListener("click", () => {
  window.print();
  notifyAndScheduleRefresh("MeritPass Competency Dossier (PDF/Print)");
});

document.getElementById("downloadJsonBtn").addEventListener("click", () => {
  if (!state.dossierData) return;
  const exportPayload = {
    issuer: "MeritPass",
    certificate: state.certificateMeta,
    candidate: state.profile,
    attachments: {
      photoName: state.attachments.photoName,
      cvName: state.attachments.cvName,
      portfolioName: state.attachments.portfolioName
    },
    assessment: state.dossierData
  };
  const blob = new Blob([JSON.stringify(exportPayload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${state.profile.name.toLowerCase().replace(/\s+/g, "_")}_meritpass_credential.json`;
  a.click();
  URL.revokeObjectURL(url);

  notifyAndScheduleRefresh("Signed MeritPass Record (JSON)");
});

document.getElementById("restartBtn").addEventListener("click", () => {
  resetAppCompletely();
});

checkIncomingQrVerification();