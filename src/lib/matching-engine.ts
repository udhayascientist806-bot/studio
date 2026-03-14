import { Internship, internships } from "./internship-data";

export type MatchResult = Internship & {
  score: number;
};

/**
 * A simplified version of cosine similarity/CountVectorizer logic for TypeScript.
 * Matches student skills and interests against internship requirements.
 */
export function matchStudentToInternships(
  studentSkills: string[],
  studentInterests: string[],
  preferredLocation: string
): MatchResult[] {
  const normalizedStudentSkills = studentSkills
    .map(s => s.toLowerCase().trim())
    .filter(s => s.length > 0);
    
  const normalizedInterests = studentInterests
    .map(i => i.toLowerCase().trim())
    .filter(i => i.length > 0);

  const results = internships.map(internship => {
    const internSkills = internship.requiredSkills.map(s => s.toLowerCase());
    
    // Skill matching: Check if student has the skill OR an interest that overlaps with the skill name
    const matchingSkills = internSkills.filter(s => {
      const hasSkill = normalizedStudentSkills.includes(s);
      const hasInterestMatch = normalizedInterests.length > 0 && normalizedInterests.some(interest => s.includes(interest));
      return hasSkill || hasInterestMatch;
    });
    
    // Calculate base skill score (max 70%)
    const skillScore = internSkills.length > 0 ? (matchingSkills.length / internSkills.length) * 0.7 : 0;
    
    // Location matching bonus (max 30%)
    const locationBonus = (preferredLocation && internship.location.toLowerCase().includes(preferredLocation.toLowerCase())) ? 0.3 : 0.1; // Baseline 10% if location doesn't match
    
    const totalScore = Math.min(100, Math.round((skillScore + locationBonus) * 100));

    return {
      ...internship,
      score: totalScore
    };
  });

  // Sort by score and take top 5
  return results.sort((a, b) => b.score - a.score).slice(0, 5);
}
