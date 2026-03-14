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
    id: "9",
    company: "Zomato Tech",
    role: "Software Engineering Intern",
    requiredSkills: ["Java", "Spring Boot", "Microservices", "MySQL", "Redis"],
    location: "Gurgaon, India",
    duration: "6 Months",
    stipend: "₹40,000/month",
    description: "Help scale the food delivery backbone that serves millions of hungry customers."
  },
  {
    id: "10",
    company: "Flipkart Labs",
    role: "Mobile App Developer",
    requiredSkills: ["React Native", "JavaScript", "Redux", "Node.js", "Firebase"],
    location: "Bangalore, India",
    duration: "4 Months",
    stipend: "₹35,000/month",
    description: "Working on the next generation of e-commerce mobile experiences."
  },
  {
    id: "11",
    company: "Paytm Insider",
    role: "Fullstack Web Developer",
    requiredSkills: ["MongoDB", "Express", "React", "Node.js", "AWS"],
    location: "Mumbai, India",
    duration: "3 Months",
    stipend: "₹25,000/month",
    description: "Developing seamless ticketing and event management solutions."
  },
  {
    id: "12",
    company: "Infosys Wings",
    role: "Systems Engineer Intern",
    requiredSkills: ["Python", "SQL", "Linux", "Networking", "Shell Scripting"],
    location: "Pune, India",
    duration: "6 Months",
    stipend: "₹20,000/month",
    description: "Optimize global enterprise systems and infrastructure."
  },
  {
    id: "13",
    company: "TCS Research",
    role: "Data Science Intern",
    requiredSkills: ["Python", "TensorFlow", "NLP", "Statistics", "R"],
    location: "Hyderabad, India",
    duration: "6 Months",
    stipend: "₹30,000/month",
    description: "Researching AI applications for sustainable agriculture."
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
    id: "14",
    company: "Razorpay",
    role: "Backend Engineering Intern",
    requiredSkills: ["Go", "PHP", "MySQL", "Kafka", "Docker"],
    location: "Bangalore, India",
    duration: "6 Months",
    stipend: "₹45,000/month",
    description: "Working on high-availability payment gateways and financial systems."
  }
];
