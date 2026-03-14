import { Internship, internships } from "./internship-data";

export type MatchResult = Internship & {
  score: number;
};

/**
 * A simplified version of cosine similarity/CountVectorizer logic for TypeScript.
 * In a real Flask app, we'd use Scikit-learn. Here we use Jaccard similarity
 * on skills and interests to simulate the AI matching engine.
 */
export function matchStudentToInternships(
  studentSkills: string[],
  studentInterests: string[],
  preferredLocation: string
): MatchResult[] {
  const normalizedStudentSkills = studentSkills.map(s => s.toLowerCase().trim());
  const normalizedInterests = studentInterests.map(i => i.toLowerCase().trim());

  const results = internships.map(internship => {
    const internSkills = internship.requiredSkills.map(s => s.toLowerCase());
    
    // Skill matching
    const matchingSkills = internSkills.filter(s => 
      normalizedStudentSkills.includes(s) || normalizedInterests.some(interest => s.includes(interest))
    );
    
    const skillScore = internSkills.length > 0 ? (matchingSkills.length / internSkills.length) * 0.7 : 0;
    
    // Location matching
    const locationBonus = internship.location.toLowerCase().includes(preferredLocation.toLowerCase()) ? 0.3 : 0;
    
    const totalScore = Math.min(100, Math.round((skillScore + locationBonus) * 100));

    return {
      ...internship,
      score: totalScore
    };
  });

  // Sort by score and take top 5
  return results.sort((a, b) => b.score - a.score).slice(0, 5);
}
