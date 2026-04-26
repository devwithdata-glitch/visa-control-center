import { opportunities } from '../data/opportunities';

const msPerDay = 1000 * 60 * 60 * 24;

export function normalizeScore(score) {
  return Math.min(100, Math.max(0, Math.round(score)));
}

const levelBoost = {
  PhD: 10,
  PG: 6,
  UG: 4
};

const fundingBoost = {
  'fully funded': 12,
  partial: 6
};

export function evaluateOpportunity(user, opp) {
  let score = 40;
  const uGPA = user.gpa ? parseFloat(user.gpa) : 0;
  const uEng = user.englishScore && user.englishScore !== 'none';
  const tags = opp.tags ? [...opp.tags] : [];
  let explanation = '';

  if (levelBoost[opp.level]) {
    score += levelBoost[opp.level];
  }

  if (fundingBoost[opp.funding?.toLowerCase()]) {
    score += fundingBoost[opp.funding.toLowerCase()];
    if (!tags.includes(opp.funding === 'fully funded' ? 'Fully Funded' : 'Partial Funding')) {
      tags.push(opp.funding === 'fully funded' ? 'Fully Funded' : 'Partial Funding');
    }
  }

  if (opp.minGPA) {
    if (uGPA >= opp.minGPA) {
      score += 25;
    } else {
      score -= 15;
    }
  }

  if (opp.requiresIELTS) {
    if (uEng) {
      score += 15;
    } else {
      score -= 20;
    }
  } else {
    score += 5;
  }

  if (opp.minGPA && uGPA >= opp.minGPA && (!opp.requiresIELTS || uEng)) {
    explanation = `Your GPA (${uGPA || 'N/A'}) and English skills align well with the ${opp.level} expectations.`;
  } else if (opp.minGPA && uGPA < opp.minGPA) {
    explanation = `Boost your GPA — the current ${uGPA || 'N/A'} is below the ${opp.minGPA} cutoff.`;
  } else if (opp.requiresIELTS && !uEng) {
    explanation = `You still need to submit IELTS/TOEFL scores to unlock this scholarship.`;
  } else {
    explanation = `Solid academic posture; ensure documentation remains current for the ${opp.level} review.`;
  }

  let daysUntilDeadline = null;
  let isDeadlineSoon = false;
  let deadlineFriendly = 'Deadline TBD';

  if (opp.deadline) {
    const rawDate = new Date(`${opp.deadline}T00:00:00Z`);
    if (!Number.isNaN(rawDate.getTime())) {
      const diff = Math.ceil((rawDate - new Date()) / msPerDay);
      daysUntilDeadline = diff;
      deadlineFriendly = new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }).format(rawDate);
      if (diff >= 0 && diff <= 30) {
        isDeadlineSoon = true;
        score += 5;
        if (!tags.includes('Deadline Soon')) tags.push('Deadline Soon');
      }
    }
  }

  if (score >= 80 && !tags.includes('High Match')) {
    tags.unshift('High Match');
  }

  return {
    ...opp,
    matchScore: normalizeScore(score),
    explanation,
    tags,
    daysUntilDeadline,
    isDeadlineSoon,
    deadlineFriendly
  };
}

export function generateLabRecommendations(user) {
  const evaluated = opportunities.map(opp => evaluateOpportunity(user, opp));
  return evaluated.sort((a, b) => {
    if (a.isDeadlineSoon && !b.isDeadlineSoon) return -1;
    if (!a.isDeadlineSoon && b.isDeadlineSoon) return 1;
    return b.matchScore - a.matchScore;
  });
}
