import { roles, Role } from '@/data/roles';

export interface MatchResult {
  role: Role;
  matchPercentage: number;
  matchedSkills: string[];
  missingSkills: string[];
  justification: string;
}

export const calculateRoleMatch = (userSkills: string[], role: Role): MatchResult => {
  const requiredSkills = role.requiredSkills;
  const matchedSkills = requiredSkills.filter(skill => userSkills.includes(skill));
  const missingSkills = requiredSkills.filter(skill => !userSkills.includes(skill));
  
  const matchPercentage = Math.round((matchedSkills.length / requiredSkills.length) * 100);
  
  let justification = '';
  if (matchPercentage >= 80) {
    justification = `Excellent match! You have ${matchedSkills.length} of ${requiredSkills.length} required skills.`;
  } else if (matchPercentage >= 60) {
    justification = `Good match! You have most skills needed. Only ${missingSkills.length} skill${missingSkills.length > 1 ? 's' : ''} to learn.`;
  } else if (matchPercentage >= 40) {
    justification = `Potential match. You have ${matchedSkills.length} relevant skills. Some training needed.`;
  } else {
    justification = `Requires significant skill development. Consider building foundational skills first.`;
  }
  
  return {
    role,
    matchPercentage,
    matchedSkills,
    missingSkills,
    justification
  };
};

export const getMatchingRoles = (userSkills: string[], minMatch: number = 40): MatchResult[] => {
  const results = roles
    .map(role => calculateRoleMatch(userSkills, role))
    .filter(result => result.matchPercentage >= minMatch)
    .sort((a, b) => b.matchPercentage - a.matchPercentage);
  
  return results;
};

export const calculateReadinessScore = (
  userSkills: string[],
  selectedRole: Role | null,
  completedSteps: string[]
): number => {
  if (!selectedRole) {
    // General readiness based on skill count
    return Math.min(100, userSkills.length * 10);
  }
  
  const matchResult = calculateRoleMatch(userSkills, selectedRole);
  let baseScore = matchResult.matchPercentage;
  
  // Add bonus for completed roadmap steps
  if (completedSteps.length > 0 && matchResult.missingSkills.length > 0) {
    const totalMissingSteps = matchResult.missingSkills.length * 3; // Assume avg 3 steps per skill
    const completionBonus = Math.min(20, (completedSteps.length / totalMissingSteps) * 20);
    baseScore = Math.min(100, baseScore + completionBonus);
  }
  
  return Math.round(baseScore);
};

export const formatSalary = (min: number, max: number): string => {
  const formatNum = (n: number) => {
    if (n >= 1000) {
      return `₹${(n / 1000).toFixed(0)}K`;
    }
    return `₹${n}`;
  };
  return `${formatNum(min)} - ${formatNum(max)}/month`;
};
