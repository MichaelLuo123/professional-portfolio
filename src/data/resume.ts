import { HomeIcon, GithubIcon, LinkedinIcon, GlobeIcon } from "lucide-react";

export type SocialLink = {
  url: string;
  navbar: boolean;
  icon?: typeof LinkedinIcon;
};

export const DATA = {
  name: "Michael Luo",
  url: "https://professional-portfolio-25pe.vercel.app/",
  location: "San Diego, CA",
  locationLink: "https://www.google.com/maps/place/San+Diego",
  description:
    "Aspiring Data Scientist and Software Engineer passionate about building impactful solutions and advancing AI research.",
  summary:
    "I’m a third-year Data Science student at the University of California, San Diego, with a focus on software engineering, data science, and AI. I’m passionate about building practical, scalable systems and leveraging data-driven approaches to solve real-world problems. Outside of class, I work on side projects that combine machine learning, product thinking, and clean software design. I’m currently seeking internships in software engineering, data science, or AI/ML, where I can contribute to impactful projects and continue growing as a developer and problem solver.",
  skills: [
    "Java",
    "JavaScript",
    "Typescript",
    "Python",
    "SQL",
    "C++",
    "React",
    "Node.js",
    "TensorFlow",
    "PyTorch",
    "Pandas",
    "Scikit-learn",
    "Docker",
    "Git",
    "Tailwind CSS",
    "Next.js",
    "Vercel",
  ],
  contact: {
    email: "mluo.lion@gmail.com",
    tel: "408-916-8827",
  },
  education: [
    {
      school: "University of California, San Diego",
      degree: "B.S. Data Science",
      start: "2023",
      end: "2027",
      location: "San Diego, CA",
      href: "https://ucsd.edu",
      logoUrl: "/ucsd.png",
      description:
        "Relevant Coursework: Data Structures and Algorithms, Object-Oriented Programming, Linear Algebra, Operating Systems, Database Management, Artificial Intelligence, Machine Learning, Data Visualization",
    },
  ],
  work: [
    {
      company: "San Diego Supercomputer Center",
      title: "Software Engineering Intern",
      start: "Summer 2025",
      end: "Fall 2025",
      location: "San Diego, CA",
      logoUrl: "/sdsc.png",
      description:
        "Contributed to a full-stack mobile app in a cross-functional Agile team environment used by 100+ UCSD students. Developed RESTful API features with Node.js/Express, implementing 10+ endpoints backed by PostgreSQL. Built user-facing flows in React Native for onboarding and event discovery, improving usability metrics by 25%. Deployed backend services to SDSC cloud servers with Docker/SSH, reducing testing cycle time by 50%.",
    },
    {
      company: "Halıcıoglu Data Science Institute",
      title: "Undergraduate Researcher",
      start: "Summer 2025",
      end: "Present",
      location: "San Diego, CA",
      logoUrl: "/hdsi.png",
      description:
        "Led a competitively funded research project (HDSI Scholarship) on emotional perception in AI-generated speech. Developed feature extraction pipelines (Librosa, pyAudioAnalysis) to quantify pitch, tone, and spectral cues. Trained classifiers to predict emotional tone with high F1 scores; contributed to ethical voice assistant design. Presented findings to 100+ attendees at HDSI Showcase; integrated feedback for future system iterations.",
    },
  ],
  projects: [
    {
      name: "NBA Akinator Clone and Draft Assistant",
      href: "https://nba-akinator-clone.vercel.app/",
      description:
        "A web app that identifies NBA players using 20-questions logic, custom classifiers, and real-time data ingestion. Built with React, Node.js, and Python backend.",
      tech: ["React", "Next.js", "TypeScript", "TailwindCSS", "Python", "Pandas"],
      dates: "2024",
    },
    {
      name: "Cramr",
      href: "https://github.com/MichaelLuo123/Study-group-finder",
      description:
        "A mobile app that helps students find and join study groups on campus based on their classes and location. It makes it easy to connect with peers, discover new study opportunities, and collaborate with others in a convenient, user-friendly way.",
      tech: ["React Native", "TypeScript", "Node.js", "PostgreSQL", "Google Maps API", "Expo SDK"],
      dates: "2024",
    },
    {
      name: "Personal Portfolio",
      href: "https://professional-portfolio-25pe.vercel.app/",
      description:
        "Modern portfolio website built with Next.js, Tailwind CSS, and Vercel. Showcases projects, resume, and contact information.",
      tech: ["Next.js", "Tailwind CSS", "Vercel"],
      dates: "2025",
    },
    {
      name: "Medical Gait Data Analyzer",
      href: "https://yihsuankuo.github.io/DSC-106-Final-Project/",
      description:
        "A web app that lets users explore how walking patterns relate to neurological health. Users can record and visualize their own walking rhythms and compare them to typical patterns, making it easier to understand movement differences and their potential connections to neurological conditions.",
      tech: ["JavaScript", "HTML", "CSS", "D3.js", "Pandas"],
      dates: "2023",
    },
  ],
  hackathons: [
    {
      title: "LelandHacks 2022",
      dates: "2022",
      location: "San Jose, CA",
      description:
        "Built a 2D platformer game with custom sprites and levels that won Best Beginner Project. Designed engaging mechanics, created unique levels, and implemented interactive player controls, earning recognition for creativity and execution,"
    },
    {
      title: "UCSD Smash & NSF HDR ML Challenge Hackathon",
      dates: "2025",
      location: "UC San Diego, CA",
      description:
        "Developed a machine learning model to predict sea-level anomalies at 12 US East Coast stations using 20 years of daily measurements and North Atlantic elevation data. The challenge focused on advanced ML for anomaly detection and forecasting, requiring participants to predict anomalies for the next 10 years. Explored time series analysis, feature engineering, and model evaluation in a real-world scientific context.",
    },
    {
      title: "DataHacks 2025",
      dates: "2025",
      location: "UC San Diego, CA",
      description:
        "Created an NBA Akinator Clone: engineered a web app that identifies NBA players using 20-questions logic, custom classifiers, and real-time data ingestion. Led frontend and backend development, achieving high accuracy and rapid player identification.",
    },
  ],
  navbar: [
    {
      href: "/",
      label: "Home",
      icon: HomeIcon,
    },
    {
      href: "https://github.com/MichaelLuo123",
      label: "Github",
      icon: GithubIcon,
    },
    {
      href: "https://www.linkedin.com/in/michael-luo1/",
      label: "LinkedIn",
      icon: LinkedinIcon,
    },
  ],
};
