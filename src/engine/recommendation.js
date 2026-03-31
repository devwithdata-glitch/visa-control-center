import { countries } from '../data/countries';
export { countries };

export function normalizeScore(score) {
  // Cap at 98 per user requirements to avoid giving 100% false certainty
  return Math.min(98, Math.max(0, Math.round(score)));
}

function getLabel(score) {
  if (score >= 75) return "Strong";
  if (score >= 50) return "Moderate";
  return "Risky";
}

export function evaluateCountry(user, country) {
  let score = 50; 
  let reasons = [];
  let risks = [];
  let improvements = [];
  
  const pathConfig = country.paths[user.goal];
  if (!pathConfig) {
    return { 
      name: country.name,
      score: 0, 
      label: "Risky", 
      reasons: [], 
      risks: ["Country does not support this pathway."],
      improvements: ["Select a different country or goal."],
      costRange: "N/A" 
    };
  }

  // Country Modifiers
  if (pathConfig.difficulty === 'easy') {
    score += 10;
  } else if (pathConfig.difficulty === 'hard') {
    score -= 10;
    improvements.push("Due to inherent difficulty, ensure your documentation is immaculate.");
  } else if (pathConfig.difficulty === 'very hard') {
    score -= 20;
    improvements.push("Consider aligning with specialized immigration lawyers given extreme baseline difficulty.");
  }

  if (pathConfig.risk === 'high') {
    risks.push(`Historically high visa rejection rate for ${user.goal}.`);
  }
  if (pathConfig.risk === 'low') score += 5;

  // GOAL: STUDY
  if (user.goal === 'study') {
    const ugpa = user.gpa ? parseFloat(user.gpa) : 0;
    if (ugpa >= pathConfig.minGPA) {
      score += 20;
      reasons.push(`GPA (${ugpa}) meets or exceeds the minimum requirement of ${pathConfig.minGPA}.`);
      if (ugpa >= pathConfig.minGPA + 0.5) score += 15;
    } else {
      score -= 30;
      risks.push(`GPA (${ugpa}) is below the common minimum requirement (${pathConfig.minGPA}).`);
      improvements.push("Identify university pathway programs designed for lower GPAs.");
    }

    if (user.englishTest !== 'none') {
      score += 15;
      reasons.push(`Valid English proficiency metric strengthens profile.`);
    } else if (pathConfig.ieltsRequired) {
      score -= 25;
      risks.push(`English test (IELTS/TOEFL) is practically mandatory but missing.`);
      improvements.push("Register and prepare for an IELTS/TOEFL exam immediately.");
    }
  }

  // GOAL: WORK
  if (user.goal === 'work') {
    const uexp = user.experience ? parseInt(user.experience, 10) : 0;
    if (uexp >= pathConfig.minExperience) {
      score += 20;
      reasons.push(`Possesses the minimum required experience (${uexp} years).`);
      if (uexp >= pathConfig.minExperience + 3) score += 15;
    } else {
      score -= 25;
      risks.push(`Experience is below the standard requirement (${pathConfig.minExperience} years).`);
      improvements.push(`Gain ${Math.max(1, pathConfig.minExperience - uexp)} more year(s) of local experience before pursuing international roles.`);
    }

    if (user.domain === 'tech' || user.domain === 'healthcare') {
      score += 10;
      reasons.push(`Your domain (${user.domain}) is in high critical demand.`);
    }

    if (user.englishLevel === 'fluent') {
      score += 10;
      reasons.push(`Fluent English maximizes corporate hiring viability.`);
    } else if (user.englishLevel === 'beginner') {
      score -= 15;
      risks.push(`Beginner English drastically reduces communication-heavy job prospects.`);
      improvements.push("Invest in intensive corporate English language courses.");
    }
  }

  // GOAL: PR
  if (user.goal === 'pr') {
    const uage = user.age ? parseInt(user.age, 10) : 0;
    const uexp = user.experience ? parseInt(user.experience, 10) : 0;

    if (uage > 0 && uage <= 30) {
      score += 15;
      reasons.push(`Prime age bracket maximizes demographic points.`);
    } else if (uage > 40) {
      score -= 15;
      risks.push(`Age over 40 penalizes points-based PR significantly.`);
    }

    if (user.education === 'masters' || user.education === 'phd') {
      score += 15;
      reasons.push(`Highest degree category boosts CRS/Points calculation.`);
    } else {
      improvements.push("Pursuing a Master's degree will dramatically boost your points equivalent.");
    }

    if (uexp >= pathConfig.minExperience) {
      score += 15;
      reasons.push(`Experience meets PR threshold requirements.`);
    } else {
      score -= 20;
      risks.push(`Lacks enough documented work experience for independent PR.`);
      improvements.push("Do not apply for Independent PR until experience quotas are securely met.");
    }

    if (user.englishScore === 'high') {
      score += 15;
      reasons.push(`Maximum language test metrics secured.`);
    } else if (user.englishScore === 'low') {
      score -= 20;
      risks.push(`Low language scores make competitive PR draws nearly impossible.`);
      improvements.push("Retake IELTS to achieve Band 7.5 or higher to recover missing language points.");
    }
  }

  const finalScore = normalizeScore(score);
  
  let costRange = "Varies";
  if (pathConfig.cost === 'low') costRange = "₹5L - ₹12L";
  else if (pathConfig.cost === 'medium') costRange = "₹12L - ₹25L";
  else if (pathConfig.cost === 'high') costRange = "₹25L - ₹50L+";

  return {
    country: country.name,
    score: finalScore,
    label: getLabel(finalScore),
    reasons: reasons.length ? reasons : ["Profile meets baseline eligibility requirements."],
    risks: risks.length ? risks : ["General immigration competition applies."],
    improvements: improvements.length ? improvements : ["Maintain your current trajectory; consult an advisor to ensure documents are formatted correctly."],
    costRange
  };
}

export function getRecommendations(user) {
  const selectedCountries = countries.filter(c => c.allowsGoal.includes(user.goal));
  const evaluations = selectedCountries.map(country => evaluateCountry(user, country));
  evaluations.sort((a, b) => b.score - a.score);
  
  return {
    confidence: "High", 
    rankings: evaluations
  };
}

export function evaluateVisaPaths(user, country) {
  let filledCount = 0;
  if (user.gpa !== undefined && user.gpa !== '') filledCount++;
  if (user.experience !== undefined && user.experience !== '') filledCount++;
  if (user.englishTest !== undefined && user.englishTest !== 'none') filledCount++;
  if (user.age !== undefined && user.age !== '') filledCount++;

  if (filledCount === 0) {
    return { status: "incomplete", message: "We need a few details to give you accurate guidance." };
  }

  let dataConfidence = "Low";
  if (filledCount >= 3) dataConfidence = "High";
  else if (filledCount >= 1) dataConfidence = "Medium";

  // Evaluate the three routes for this country
  const studyUser = { ...user, goal: 'study' };
  const workUser = { ...user, goal: 'work' };
  const prUser = { ...user, goal: 'pr' };

  const mapPath = (evalData, goal) => ({
    path: goal,
    score: evalData.score,
    probability: evalData.score, // map score to probability
    label: evalData.label,
    icon: goal === 'study' ? '🎓' : goal === 'work' ? '💼' : '🌍',
    primaryReason: evalData.reasons[0] || "Viable pathway based on inputs.",
    strengths: evalData.reasons,
    warnings: evalData.risks,
    compCost: evalData.costRange,
    compDiff: goal === 'pr' ? 'Hard' : 'Moderate'
  });

  const pStudy = mapPath(evaluateCountry(studyUser, country), 'study');
  const pWork = mapPath(evaluateCountry(workUser, country), 'work');
  const pPr = mapPath(evaluateCountry(prUser, country), 'pr');

  const allPaths = [pStudy, pWork, pPr].sort((a, b) => b.score - a.score);
  const bestPath = allPaths[0];

  return {
    status: "evaluated",
    dataConfidence,
    bestPath,
    allPaths,
    dynamicWarnings: allPaths.flatMap(p => p.warnings),
    humanizedHeading: `${country.name} evaluated.`,
    humanizedSubtext: `Based on your profile, here are your ${country.name} options.`,
    summary: `${country.name} is a ${bestPath.label} option.`
  };
}
