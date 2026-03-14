# **App Name**: InternLink AI

## Core Features:

- Student Profile Submission: A web form allowing students to input their name, email, academic details (CGPA), skills, interests, preferred location, and an optional resume upload. The UI will be modern and responsive.
- Internship Data Processing: Backend API to load and process internship data from a provided `internships.csv` file, making it ready for skill-matching.
- AI-Powered Matching Engine: Utilizes Scikit-learn (CountVectorizer and Cosine Similarity) via a Flask API to match student skills and interests against internship requirements.
- Personalized Internship Recommendations: Displays the top 5 recommended internships based on the AI matching engine, showing company, role, location, required skills, and a calculated matching score in a dashboard view.
- Skill Gap Analysis Tool: For each recommended internship, provides an analysis of the student's skill gaps and suggests additional skills that would improve their matching score.

## Style Guidelines:

- Color Scheme: Dark. Inspired by modern technology and professional growth. Primary accent color: A vibrant electric blue (#007BFF). Background: A deep, muted navy blue (#0B1C2E). Complementary accent: A contrasting energetic cyan (#00CACA).
- Headline and body font: 'Space Grotesk', a sans-serif typeface, to provide a clean, modern, and tech-oriented aesthetic suitable for both titles and informational text on cards and forms.
- Use sharp, modern, and outline-style icons. Icons should visually represent concepts like skills, locations, companies, and achievements, aligning with a sleek 'tech UI' look.
- Implement a modern card-based UI on a responsive grid for displaying internship recommendations. Forms should have clear, distinct sections for user input.
- Incorporate subtle hover effects on interactive elements like cards and buttons, smooth transitions for page loads or section changes, and gentle loading animations for AI recommendations.