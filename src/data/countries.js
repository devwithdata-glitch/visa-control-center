export const countries = [
  {
    name: "Canada",
    flag: "🇨🇦",
    minimumGPA: 3.0,
    minimumBudget: 2000000,
    requiresIELTS: true,
    costLevel: 'high',
    riskLevel: 'medium',
    allowsGoal: ['study', 'work', 'pr'],
    paths: {
      study: {
        minGPA: 3.0,
        minBudget: 1500000,
        ieltsRequired: true,
        difficulty: "moderate",
        risk: "medium",
        cost: "high",
        processingTime: "8–12 weeks"
      },
      work: {
        minExperience: 2,
        minBudget: 500000,
        ieltsRequired: true,
        difficulty: "moderate",
        risk: "medium",
        cost: "medium",
        processingTime: "6–16 weeks"
      },
      pr: {
        minExperience: 3,
        minBudget: 800000,
        minGPA: 2.5,
        ieltsRequired: true,
        difficulty: "hard",
        risk: "medium",
        cost: "medium",
        processingTime: "6–12 months"
      }
    },
    realityCheck: [
      "PR is points-based and highly competitive — cut-off scores fluctuate with every draw",
      "Many students struggle to transition to PR without skilled work experience in Canada",
      "High cost of living in major cities like Toronto and Vancouver"
    ]
  },
  {
    name: "Germany",
    flag: "🇩🇪",
    minimumGPA: 2.5,
    minimumBudget: 1000000,
    requiresIELTS: false,
    costLevel: 'low',
    riskLevel: 'low',
    allowsGoal: ['study', 'work', 'pr'],
    paths: {
      study: {
        minGPA: 2.5,
        minBudget: 1000000,
        ieltsRequired: false,
        difficulty: "easy",
        risk: "low",
        cost: "low",
        processingTime: "4–8 weeks"
      },
      work: {
        minExperience: 1,
        minBudget: 400000,
        ieltsRequired: false,
        difficulty: "moderate",
        risk: "low",
        cost: "low",
        processingTime: "4–12 weeks"
      },
      pr: {
        minExperience: 4,
        minBudget: 500000,
        minGPA: 0,
        ieltsRequired: false,
        difficulty: "moderate",
        risk: "low",
        cost: "low",
        processingTime: "21–33 months via EU Blue Card"
      }
    },
    realityCheck: [
      "Low tuition doesn't mean free life — blocked account (€11,208/yr) is strictly enforced",
      "German language is practically mandatory for job security and long-term integration",
      "Bureaucracy is paper-heavy and slow; EU Blue Card is the fastest PR route"
    ]
  },
  {
    name: "USA",
    flag: "🇺🇸",
    minimumGPA: 3.2,
    minimumBudget: 3500000,
    requiresIELTS: true,
    costLevel: 'high',
    riskLevel: 'high',
    allowsGoal: ['study', 'work', 'pr'],
    paths: {
      study: {
        minGPA: 3.2,
        minBudget: 3500000,
        ieltsRequired: true,
        difficulty: "moderate",
        risk: "medium",
        cost: "high",
        processingTime: "4–8 weeks"
      },
      work: {
        minExperience: 2,
        minBudget: 1000000,
        ieltsRequired: true,
        difficulty: "hard",
        risk: "high",
        cost: "low",
        processingTime: "3–6 months (H-1B lottery dependent)"
      },
      pr: {
        minExperience: 5,
        minBudget: 1500000,
        minGPA: 0,
        ieltsRequired: true,
        difficulty: "very hard",
        risk: "high",
        cost: "medium",
        processingTime: "5–15+ years (EB category dependent)"
      }
    },
    realityCheck: [
      "H-1B work visa is a randomized lottery — strong profile does not guarantee selection",
      "Green Card (PR) wait times for Indian nationals can exceed 10–15 years in most categories",
      "Highest cost of tuition and healthcare among all destinations in this list"
    ]
  },
  {
    name: "United Kingdom",
    flag: "🇬🇧",
    minimumGPA: 2.8,
    minimumBudget: 2500000,
    requiresIELTS: true,
    costLevel: 'medium',
    riskLevel: 'medium',
    allowsGoal: ['study', 'work', 'pr'],
    paths: {
      study: {
        minGPA: 2.8,
        minBudget: 2500000,
        ieltsRequired: true,
        difficulty: "easy",
        risk: "low",
        cost: "medium",
        processingTime: "3–8 weeks"
      },
      work: {
        minExperience: 2,
        minBudget: 600000,
        ieltsRequired: true,
        difficulty: "hard",
        risk: "high",
        cost: "medium",
        processingTime: "8–16 weeks"
      },
      pr: {
        minExperience: 5,
        minBudget: 1000000,
        minGPA: 0,
        ieltsRequired: true,
        difficulty: "hard",
        risk: "medium",
        cost: "medium",
        processingTime: "5 years on Skilled Worker Visa then ILR"
      }
    },
    realityCheck: [
      "Skilled Worker Visa sponsorship is becoming increasingly scarce — employer must hold a sponsor licence",
      "Post-study Graduate Route visa is only 2 years (3 for PhD) — plan PR route early",
      "ILR requires 5 continuous years and continuous employment on qualifying visa"
    ]
  },
  {
    name: "Australia",
    flag: "🇦🇺",
    minimumGPA: 3.0,
    minimumBudget: 2500000,
    requiresIELTS: true,
    costLevel: 'high',
    riskLevel: 'low',
    allowsGoal: ['study', 'work', 'pr'],
    paths: {
      study: {
        minGPA: 3.0,
        minBudget: 2500000,
        ieltsRequired: true,
        difficulty: "moderate",
        risk: "low",
        cost: "high",
        processingTime: "4–8 weeks"
      },
      work: {
        minExperience: 3,
        minBudget: 800000,
        ieltsRequired: true,
        difficulty: "hard",
        risk: "medium",
        cost: "medium",
        processingTime: "2–6 months"
      },
      pr: {
        minExperience: 3,
        minBudget: 1500000,
        minGPA: 0,
        ieltsRequired: true,
        difficulty: "hard",
        risk: "low",
        cost: "medium",
        processingTime: "12–24 months via SkillSelect"
      }
    },
    realityCheck: [
      "PR requires nominating an occupation on the MLTSSL skills list — check before committing",
      "High initial cost of study and accommodation, especially in Sydney and Melbourne",
      "Regional study and work experience can significantly improve PR points score"
    ]
  }
];
