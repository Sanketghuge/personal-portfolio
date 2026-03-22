const portfoliodata = {
  personal: {
    name: "Sanket Shivnath Ghuge", 
    title: "Software Engineer",
    email: "ghugesanket25@gmail.com",
    phone: "+918806145880",
    location: "Baner, Pune",
    github: "https://github.com/Sanketghuge",
    linkedin: "https://www.linkedin.com/in/sanket-ghuge",
    bio: " I’m a passionate full-stack developer skilled in Java, Spring Boot, Angular, and TypeScript, focused on building scalable applications and clean, user-friendly interfaces while continuously improving performance, security, and user experience."
  },
  
  education: [
    {
      id: 1,
      degree: "Bachelor of Engineering in Computer Science",
      institution: "Rastrasant Tukdoji Maharaj Nagpur University",
      location: "Hingna, Nagpur",
      period: "2020 - 2024",
      description: "Specialized in Software Engineering, Full-Stack Development, and Scalable Web Applications.",
      achievements: [
        "Developed full-stack applications using Java, Spring Boot, Angular, and TypeScript",
        "Designed and implemented RESTful APIs with secure authentication and RBAC",
        "Built database-driven systems using MySQL and MongoDB with optimized queries",
        "Worked on real-world projects like E-commerce platform and secure cloud file division system"
      ]
    }
  ],
  
  experience: [
      {
    id: 1,
    title: "Software Engineer",
    company: "Infimatrix Technology Pvt. Ltd.",
    location: "Baner, Pune",
    period: "March 2025 – Present",
    tech: ["Java", "Spring Boot", "Angular","ReactJS", "TypeScript", "MySQL", "MongoDB"],
    points: [
      "Developing and maintaining full-stack applications using Java, Spring Boot, and Angular",
      "Designing and implementing RESTful APIs with secure authentication and RBAC",
      "Managing and optimizing databases using MySQL and MongoDB",
      "Working on real-world modules like FollowUp, Reminder systems, and E-commerce platforms",
      "Implementing features such as file upload, PDF generation, and cloud-based data handling"
    ]
  }
  ],
  
  skills: {
      frontend: [
    { name: "Angular", level: 90, icon: "FaAngular" },
    { name: "JavaScript", level: 90, icon: "FaJs" },
    { name: "TypeScript", level: 85, icon: "SiTypescript" },
    { name: "HTML5/CSS3", level: 90, icon: "FaHtml5" }
  ],
    backend: [
      { name: "Java", level: 95, icon: "FaJava" },
      { name: "Spring Boot", level: 90, icon: "FaLeaf" },
      { name: "Python", level: 90, icon: "FaPython" },
      
    ],
      databases: [
    { name: "MySQL", level: 90, icon: "FaDatabase" },
    { name: "PostgreSQL", level: 80, icon: "SiPostgresql" },
    { name: "MongoDB", level: 75, icon: "FaLeaf" }
    ],
    tools: [
      { name: "Git", level: 90, icon: "FaGitAlt" },
      { name: "Docker", level: 85, icon: "FaDocker" },
      { name: "VS Code", level: 95, icon: "FaCode" }
    ]
  },
  
  projects: [
    {
      id: 1,
      title: "ERP System with Frappe",
      description: "Custom ERP solution built with Frappe framework for business management",
      image: "/assets/projects/erp-system.jpg",
      technologies: ["Frappe", "Python", "MariaDB", "JavaScript"],
      github: "https://github.com/yourusername/erp-system",
      live: "https://yourproject.com",
      featured: true
    },
    {
      id: 2,
      title: "Openbravo Customization",
      description: "Custom modules and extensions for Openbravo ERP",
      image: "/assets/projects/openbravo.jpg",
      technologies: ["Openbravo", "Java", "Spring Boot", "MySQL"],
      github: "https://github.com/yourusername/openbravo-modules",
      live: "https://yourproject.com",
      featured: true
    },
    {
      id: 3,
      title: "3D Data Visualization",
      description: "Interactive 3D data visualization using Three.js and D3.js",
      image: "/assets/projects/3d-viz.jpg",
      technologies: ["Three.js", "D3.js", "React", "JavaScript"],
      github: "https://github.com/yourusername/3d-viz",
      live: "https://yourproject.com",
      featured: true
    }
  ]
};

export default portfoliodata;