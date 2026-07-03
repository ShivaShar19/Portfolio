import {
  FaServer,
  FaCode,
  FaDatabase,
  FaTools,
  FaLaptopCode,
} from "react-icons/fa";

const skills = [
  {
    category: "Backend",
    icon: FaServer,
    skills: [
      "Java",
      "Spring Boot",
      "Hibernate",
      "Spring Security",
      "REST APIs",
    ],
  },

  {
    category: "Frontend",
    icon: FaCode,
    skills: [
      "React",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
    ],
  },

  {
    category: "Database",
    icon: FaDatabase,
    skills: [
      "PostgreSQL",
      "MySQL",
    ],
  },

  {
    category: "Tools",
    icon: FaTools,
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Postman",
    ],
  },

  {
    category: "Other",
    icon: FaLaptopCode,
    skills: [
      "JWT",
      "Maven",
      "OOP",
      "Data Structures",
    ],
  },
];

export default skills;