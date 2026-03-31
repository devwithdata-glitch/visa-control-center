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
        cost: "high"
      },
      work: {
        minExperience: 2,
        minBudget: 500000,
        ieltsRequired: true,
        difficulty: "moderate",
        risk: "medium",
        cost: "medium"
      },
      pr: {
        minExperience: 3,
        minBudget: 800000,
        minGPA: 2.5,
        ieltsRequired: true,
        difficulty: "hard",
        risk: "medium",
        cost: "medium"
      }
    },
    realityCheck: [
      "PR is points-based and highly competitive",
      "Many students struggle to transition to PR without skilled work",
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
    allowsGoal: ['study', 'work'],
    paths: {
      study: {
        minGPA: 2.5,
        minBudget: 1000000,
        ieltsRequired: false,
        difficulty: "easy",
        risk: "low",
        cost: "low"
      },
      work: {
        minExperience: 1,
        minBudget: 400000,
        ieltsRequired: false,
        difficulty: "moderate",
        risk: "low",
        cost: "low"
      },
      pr: {
        minExperience: 4,
        minBudget: 500000,
        minGPA: 0,
        ieltsRequired: false,
        difficulty: "moderate",
        risk: "low",
        cost: "low"
      }
    },
    realityCheck: [
      "Low tuition doesn't mean free life—blocked account is strictly enforced",
      "German language is practically mandatory for job security",
      "Bureaucracy is paper-heavy and slow"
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
    allowsGoal: ['study', 'work'],
    paths: {
      study: {
        minGPA: 3.2,
        minBudget: 3500000,
        ieltsRequired: true,
        difficulty: "moderate",
        risk: "medium",
        cost: "high"
      },
      work: {
        minExperience: 2,
        minBudget: 1000000,
        ieltsRequired: true,
        difficulty: "hard",
        risk: "high",
        cost: "low"
      },
      pr: {
        minExperience: 5,
        minBudget: 1500000,
        minGPA: 0,
        ieltsRequired: true,
        difficulty: "very hard",
        risk: "high",
        cost: "medium"
      }
    },
    realityCheck: [
      "High cost of tuition and healthcare",
      "Visa rejection rate is significantly higher at interviews",
      "Work visa (H1B) relies heavily on a randomized lottery system"
    ]
  },
  {
    name: "UK",
    flag: "🇬🇧",
    minimumGPA: 2.8,
    minimumBudget: 2500000,
    requiresIELTS: true,
    costLevel: 'medium',
    riskLevel: 'medium',
    allowsGoal: ['study', 'work'],
    paths: {
      study: {
        minGPA: 2.8,
        minBudget: 2500000,
        ieltsRequired: true,
        difficulty: "easy",
        risk: "low",
        cost: "medium"
      },
      work: {
        minExperience: 2,
        minBudget: 600000,
        ieltsRequired: true,
        difficulty: "hard",
        risk: "high",
        cost: "medium"
      },
      pr: {
        minExperience: 5,
        minBudget: 1000000,
        minGPA: 0,
        ieltsRequired: true,
        difficulty: "hard",
        risk: "medium",
        cost: "medium"
      }
    },
    realityCheck: [
      "Moderate cost due to shorter 1-year Master's programs",
      "Limited post-study work duration (2 years Graduate Route)",
      "Sponsorship for Skilled Worker Visa is becoming increasingly scarce"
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
        cost: "high"
      },
      work: {
        minExperience: 3,
        minBudget: 800000,
        ieltsRequired: true,
        difficulty: "hard",
        risk: "medium",
        cost: "medium"
      },
      pr: {
        minExperience: 3,
        minBudget: 1500000,
        minGPA: 0,
        ieltsRequired: true,
        difficulty: "hard",
        risk: "low",
        cost: "medium"
      }
    },
    realityCheck: [
      "Extremely high initial cost of study and housing",
      "PR is possible but requires regional study/work and is very competitive",
      "Strict geographic limitations often apply to visas"
    ]
  }
];
