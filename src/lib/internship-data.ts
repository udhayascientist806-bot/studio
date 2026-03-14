export type Internship = {
  id: string;
  company: string;
  role: string;
  requiredSkills: string[];
  location: string;
  duration: string;
  stipend: string;
  description: string;
};

export const internships: Internship[] = [
  {
    id: "1",
    company: "TechNova Solutions",
    role: "Frontend Developer Intern",
    requiredSkills: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Figma"],
    location: "Remote / San Francisco",
    duration: "6 Months",
    stipend: "$2500/month",
    description: "Build cutting-edge user interfaces for our AI-driven analytics platform."
  },
  {
    id: "2",
    company: "DataStream AI",
    role: "Machine Learning Intern",
    requiredSkills: ["Python", "PyTorch", "SQL", "Pandas", "Scikit-learn"],
    location: "New York",
    duration: "3 Months",
    stipend: "$3000/month",
    description: "Develop predictive models for high-frequency trading data."
  },
  {
    id: "3",
    company: "CloudScale Systems",
    role: "DevOps Engineer Intern",
    requiredSkills: ["Docker", "Kubernetes", "AWS", "Linux", "Bash"],
    location: "Austin, TX",
    duration: "6 Months",
    stipend: "$2800/month",
    description: "Automate infrastructure deployment and monitoring."
  },
  {
    id: "4",
    company: "SecureLink Cyber",
    role: "Cybersecurity Analyst Intern",
    requiredSkills: ["Networking", "Python", "Linux", "Security Compliance", "Penetration Testing"],
    location: "Washington D.C.",
    duration: "4 Months",
    stipend: "$2200/month",
    description: "Assist in vulnerability assessments and threat modeling."
  },
  {
    id: "5",
    company: "GrowthOps Marketing",
    role: "Digital Marketing Specialist",
    requiredSkills: ["SEO", "Google Ads", "Content Writing", "Analytics", "Social Media"],
    location: "Remote",
    duration: "3 Months",
    stipend: "$1500/month",
    description: "Help scale our brand presence across digital channels."
  },
  {
    id: "6",
    company: "Nexus Fintech",
    role: "Fullstack Developer Intern",
    requiredSkills: ["Node.js", "React", "PostgreSQL", "Redis", "Docker"],
    location: "Chicago",
    duration: "6 Months",
    stipend: "$3200/month",
    description: "Working on low-latency payment processing gateways."
  },
  {
    id: "7",
    company: "Innovate Labs",
    role: "UI/UX Designer Intern",
    requiredSkills: ["Figma", "Adobe XD", "Prototyping", "User Research", "Visual Design"],
    location: "London, UK",
    duration: "4 Months",
    stipend: "£1800/month",
    description: "Design intuitive user journeys for our new mobile application."
  },
  {
    id: "8",
    company: "GreenEnergy Tech",
    role: "Backend Engineer Intern",
    requiredSkills: ["Go", "Microservices", "GRPC", "PostgreSQL", "Kafka"],
    location: "Berlin, DE",
    duration: "6 Months",
    stipend: "€2000/month",
    description: "Build scalable backend services for renewable energy monitoring."
  }
];
