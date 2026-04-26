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

    // English — unified englishScore scale
    if (user.englishScore === 'exceptional') {
      score += 20;
      reasons.push(`Exceptional English score (Band 8.0+ / 100+ TOEFL) maximises admission competitiveness.`);
    } else if (user.englishScore === 'high') {
      score += 15;
      reasons.push(`Strong English score (Band 7.0–7.5) meets most university entry requirements.`);
    } else if (user.englishScore === 'moderate') {
      score += 5;
      if (pathConfig.ieltsRequired) {
        risks.push(`Moderate English score (Band 6.0–6.5) may restrict access to top-tier institutions.`);
        improvements.push("Retake IELTS targeting Band 7.0+ for stronger university applications.");
      }
    } else {
      if (pathConfig.ieltsRequired) {
        score -= 25;
        risks.push(`English test is required but not taken or below minimum band — a likely rejection trigger.`);
        improvements.push("Register and prepare for IELTS/TOEFL immediately; most institutions require Band 6.5+.");
      }
    }

    // Field of study
    if (user.fieldOfStudy === 'stem') {
      score += 10;
      reasons.push(`STEM fields have strong visa approval rates and post-study work demand.`);
    } else if (user.fieldOfStudy === 'medicine') {
      score += 8;
      reasons.push(`Healthcare / Medical fields are globally in-demand and improve post-study PR prospects.`);
    } else if (user.fieldOfStudy === 'arts') {
      score -= 5;
      risks.push(`Arts/Humanities face higher visa scrutiny due to lower projected earnings.`);
      improvements.push("Emphasise specific career outcomes and financial self-sufficiency in your Statement of Purpose.");
    }

    // Financial proof (budget category)
    const budgetValues = { low: 500000, medium: 1500000, high: 3000000, very_high: 6000000 };
    const userBudget = budgetValues[user.budget] || 0;
    if (userBudget >= pathConfig.minBudget) {
      score += 10;
      reasons.push(`Proof of funds meets or exceeds destination requirements.`);
    } else if (user.budget === 'low' || !user.budget) {
      score -= 15;
      risks.push(`Insufficient proof of funds — the #1 documented cause of student visa rejection.`);
      improvements.push("Secure a scholarship, education loan letter, or bank statement before applying.");
    } else {
      score -= 5;
      risks.push(`Funds are below the recommended threshold; consider supplementing with a scholarship or loan.`);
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
      improvements.push(`Gain ${Math.max(1, pathConfig.minExperience - uexp)} more year(s) of experience before pursuing international roles.`);
    }

    // Job offer — single most important work visa factor
    if (user.hasJobOffer === 'yes') {
      score += 25;
      reasons.push(`Confirmed job offer removes the biggest barrier — employer sponsorship is typically mandatory.`);
    } else {
      score -= 10;
      risks.push(`No job offer — most skilled worker visa routes require employer sponsorship.`);
      improvements.push("Actively apply to international roles and target companies with a history of visa sponsorship.");
    }

    // Domain — expanded
    if (user.domain === 'tech') {
      score += 10;
      reasons.push(`Technology / Software is on every country's critical skills shortage list.`);
    } else if (user.domain === 'healthcare') {
      score += 10;
      reasons.push(`Healthcare professionals are prioritised in immigration queues globally.`);
    } else if (user.domain === 'engineering') {
      score += 8;
      reasons.push(`Engineering occupations feature prominently on skilled occupation lists.`);
    } else if (user.domain === 'finance') {
      score += 5;
      reasons.push(`Finance / Accounting has structured migration pathways in most destinations.`);
    }

    // English — unified englishScore scale
    if (user.englishScore === 'exceptional') {
      score += 15;
      reasons.push(`Exceptional English (Band 8.0+) opens senior corporate and international client-facing roles.`);
    } else if (user.englishScore === 'high') {
      score += 10;
      reasons.push(`Professional English (Band 7.0–7.5) satisfies employer and visa communication benchmarks.`);
    } else if (user.englishScore === 'moderate') {
      score += 2;
      risks.push(`Intermediate English may limit access to roles requiring strong written/verbal communication.`);
      improvements.push("Improve English to Band 7.0+ — many visa sponsors require a formal English test result.");
    } else {
      score -= 15;
      risks.push(`Low or untested English significantly reduces international hiring viability.`);
      improvements.push("Invest in intensive English training and obtain a formal test score before applying abroad.");
    }
  }

  // GOAL: PR
  if (user.goal === 'pr') {
    const uage = user.age ? parseInt(user.age, 10) : 0;
    const uexp = user.experience ? parseInt(user.experience, 10) : 0;

    if (uage > 0 && uage <= 30) {
      score += 15;
      reasons.push(`Prime age bracket (≤30) maximises demographic points under CRS/points systems.`);
    } else if (uage > 30 && uage <= 35) {
      score += 8;
      reasons.push(`Good age bracket — modest point deduction compared to under-30 applicants.`);
    } else if (uage > 40) {
      score -= 15;
      risks.push(`Age over 40 carries significant point penalties under CRS and Australian points systems.`);
      improvements.push("Prioritise applying before age thresholds reduce your score further.");
    }

    if (user.education === 'phd') {
      score += 18;
      reasons.push(`Doctorate degree earns maximum education points under CRS and SkillSelect.`);
    } else if (user.education === 'masters') {
      score += 15;
      reasons.push(`Master's degree puts you in the highest education bracket for CRS points.`);
    } else if (user.education === 'bachelors') {
      score += 5;
      improvements.push("A Master's degree adds 15–20 CRS points over a Bachelor's — worth considering.");
    } else {
      score -= 5;
      improvements.push("Completing at least a Bachelor's degree is the minimum competitive baseline for PR.");
    }

    if (uexp >= pathConfig.minExperience) {
      score += 15;
      reasons.push(`Work experience meets the PR threshold (${pathConfig.minExperience}+ years required).`);
    } else {
      score -= 20;
      risks.push(`Lacks documented skilled work experience required for independent PR pathways.`);
      improvements.push("Do not apply for Independent PR until the experience quota is securely met.");
    }

    if (user.englishScore === 'exceptional') {
      score += 22;
      reasons.push(`Exceptional language score (CLB 10+ / Band 8.0+) — maximum language CRS points locked in.`);
    } else if (user.englishScore === 'high') {
      score += 15;
      reasons.push(`Strong language score (CLB 9 / Band 7.5+) — strong CRS language contribution.`);
    } else if (user.englishScore === 'moderate') {
      score -= 5;
      risks.push(`Moderate language score leaves significant CRS points on the table.`);
      improvements.push("Retake IELTS targeting Band 7.5+ (CLB 9) — language is the single biggest CRS lever.");
    } else if (user.englishScore === 'low') {
      score -= 20;
      risks.push(`Low language score makes competitive PR draws nearly impossible at current cut-offs.`);
      improvements.push("Achieving Band 7.5 or higher is the single highest-ROI action for your PR score.");
    }

    // French language bonus (especially Canada)
    if (user.frenchLanguage === 'fluent') {
      score += 18;
      reasons.push(`Fluent French qualifies for francophone PNP streams and adds up to 50 CRS points.`);
    } else if (user.frenchLanguage === 'proficient') {
      score += 10;
      reasons.push(`Tested French proficiency (CLB 5+) adds CRS points and francophone pathway eligibility.`);
    } else if (user.frenchLanguage === 'basic') {
      score += 3;
      improvements.push("Improving French to CLB 5+ (TEF tested) unlocks meaningful CRS bonus points.");
    }

    if (user.hasJobOffer === 'yes') {
      score += 20;
      reasons.push(`Valid job offer contributes 50–200 additional CRS points (LMIA-backed).`);
    }

    if (user.hasPNP === 'yes') {
      score += 35;
      reasons.push(`Provincial Nomination adds 600 CRS points — effectively guarantees an Invitation to Apply.`);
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
    costRange,
    processingTime: pathConfig.processingTime || 'Varies'
  };
}

export function getRecommendations(user) {
  const goalFields = {
    study:  ['gpa', 'englishScore', 'fieldOfStudy', 'budget'],
    work:   ['experience', 'domain', 'hasJobOffer', 'englishScore'],
    pr:     ['age', 'education', 'experience', 'englishScore', 'frenchLanguage', 'hasJobOffer', 'hasPNP'],
  };
  const relevant = goalFields[user.goal] || [];
  const filled = relevant.filter(f => user[f] !== undefined && user[f] !== '' && user[f] !== 'none').length;
  const confidence = filled >= Math.ceil(relevant.length * 0.7) ? 'High' : filled >= 2 ? 'Medium' : 'Low';

  const selectedCountries = countries.filter(c => c.allowsGoal.includes(user.goal));
  const evaluations = selectedCountries.map(country => evaluateCountry(user, country));
  evaluations.sort((a, b) => b.score - a.score);

  return { confidence, rankings: evaluations };
}

export function evaluateVisaPaths(user, country) {
  let filledCount = 0;
  if (user.gpa !== undefined && user.gpa !== '') filledCount++;
  if (user.experience !== undefined && user.experience !== '') filledCount++;
  if (user.englishTest !== undefined && user.englishTest !== 'none') filledCount++;
  if (user.age !== undefined && user.age !== '') filledCount++;
  if (user.hasJobOffer !== undefined && user.hasJobOffer !== '') filledCount++;
  if (user.hasPNP !== undefined && user.hasPNP !== '') filledCount++;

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
