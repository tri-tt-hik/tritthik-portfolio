export const personalInfo = {
  name: "A S Tritthik Thilagar",
  shortName: "Tritthik",
  role: "Integrated M.Tech CSE Student | AI & Full-Stack Developer",
  location: "Chennai, Tamil Nadu, India",
  email: "tritthik2005@gmail.com",
  phone: "+91 9043360212",
  linkedin: "https://linkedin.com/in/tritthik-thilagar-267698305",
  github: "https://github.com/tri-tt-hik",
  tagline:
    "I build intelligent web systems that connect machine learning, computer vision, and full-stack engineering into usable products.",
  summary:
    "Computer Science student at SSN College of Engineering with hands-on work across GANs, deepfake detection, real-time computer vision, Django backends, React dashboards, and data tools.",
  background: "I build internal business applications that connect the people using them with the systems behind them. My experience spans front-end interfaces, back-end services, and API integrations, including ERP and payment workflows.",
  approach: "I enjoy translating requirements from non-technical users into working software. In my hospital assistance internship, that meant connecting clinical review, prescriptions, invoice generation, and financial auditing within a shared workflow.",
  resume: "/Tritthik_Resume.pdf"
}

export const education = [
  {
    degree: "Integrated M.Tech in Computer Science and Engineering",
    institution: "Sri Sivasubramaniya Nadar College of Engineering",
    year: "2023 - Present",
    grade: "CGPA: 8.43"
  },
  {
    degree: "Higher Secondary Education (Class XII)",
    institution: "Padma Seshadri Bala Bhavan Senior Secondary School",
    year: "2008 - 2023",
    grade: "Percentage: 96.2%"
  }
]

export const experience = [
  {
    role: "AI Software Engineer Trainee Intern",
    company: "DriveThruData LLP, Chennai",
    year: "May 2026 – Jul 2026",
    desc: "Worked on MedAudit AI, a hospital document review, billing, and insurance workflow.",
    details: [
      "Contributed to an AI-powered hospital assistance system that let doctors review patient medical records, view AI-generated insights, and compare current findings against automatically retrieved historical reports.",
      "Built workflow support for capturing prescriptions and doctor comments, feeding structured data downstream into automated invoice generation for the management team.",
      "Integrated invoice generation with the hospital's ERP system, supporting dual payment paths – insurance-based and self-pay/cash – for patients and insurance providers.",
      "Enabled the financial team to audit billing documents and surface financial insights directly through the platform."
    ],
    github: "https://github.com/tri-tt-hik/DriveThru_Internship_Work"
  },
  {
    role: "Web Team Member",
    company: "ICCIDS 2026 International Conference",
    year: "2026",
    desc: "Developed and maintained the official conference website, focusing on high availability, clear navigation, and a smooth user experience.",
    details: [
      "Designed the official website for ICCIDS 2026, coordinating with the organizing committee to represent conference tracks, schedules, and submission guidelines for an international academic audience."
    ]
  }
]

export const skills = {
  languages: ["Python", "Java", "C", "SQL", "JavaScript"],
  aiml: ["Machine Learning", "Deep Learning", "GANs", "Computer Vision", "NLP"],
  frameworks: ["PyTorch", "TensorFlow", "TensorFlow Lite", "OpenCV", "YOLO", "spaCy"],
  web: ["HTML", "CSS", "React", "ReactFlow", "Django"],
  backend: ["Django", "REST API Design & Integration", "System/ERP Integration"],
  tools: ["Apache Kafka", "Apache Spark", "MySQL", "Git", "NumPy", "yt-dlp"]
}

export const focusAreas = [
  {
    title: "AI Product Engineering",
    desc: "Turning models into interfaces, dashboards, and backend workflows that people can actually use."
  },
  {
    title: "Computer Vision Systems",
    desc: "Working with video streams, object detection, model inference, and real-time confidence feedback."
  },
  {
    title: "Full-Stack Execution",
    desc: "Building React frontends and Django services with practical integrations and responsive UI flows."
  }
]

export const projects = [
  {
    title: "MedAudit AI — Hospital Document Intelligence",
    desc: "Built a hospital workflow that carries incoming reports from reception through clinician review, ERPNext billing, and insurance settlement.",
    highlights: [
      "Established patient registration IDs and visit history so clinicians can compare reports for the same patient.",
      "Built a separate drag-and-drop ReactFlow editor for composing document ingestion, analysis, and reporting pipelines."
    ],
    tech: ["React", "FastAPI", "SQLite", "ERPNext", "PyMuPDF", "EasyOCR", "ReactFlow"],
    github: "https://github.com/tri-tt-hik/DriveThru_Internship_Work"
  },
  {
    title: "GAN-based Monet Style Image Generation",
    desc:
      "Designed and trained a Generative Adversarial Network to transform real-world images into Monet-style paintings.",
    highlights: [
      "Built an image-to-style generation workflow using deep learning.",
      "Experimented with GAN training for visual domain transfer."
    ],
    tech: ["Python", "GANs", "Deep Learning", "Computer Vision", "PyTorch", "TensorFlow"],
    github: "https://github.com/tri-tt-hik/CycleGAN-Based-Monet-Style-Transfer"
  },
  {
    title: "Real-time Deepfake Detection System",
    desc:
      "Developed a detection system for uploaded videos and live YouTube streams using a quantized deep learning model.",
    highlights: [
      "Integrated backend inference with a responsive web interface.",
      "Displayed segment-wise predictions and real-time confidence updates."
    ],
    tech: ["Python", "Django", "TensorFlow Lite", "OpenCV", "NumPy", "yt-dlp", "JavaScript"],
    github: "https://github.com/tri-tt-hik/Real-time-deepfake-detection"
  },
  {
    title: "Vehicle Maintenance & Driver Assistance Dashboard",
    desc:
      "Built a dashboard to monitor vehicle health metrics and assist drivers with video-based obstacle detection.",
    highlights: [
      "Implemented real-time object detection on video streams.",
      "Added audio alerts through the Speech Synthesis API."
    ],
    tech: ["React", "Django", "OpenCV", "YOLOv4", "Speech Synthesis API"],
    github: "https://github.com/tri-tt-hik/Smart-Driver-Aid-System"
  }
]

export const achievements = [
  {
    type: "research",
    title: "Paper Presentation",
    desc:
      'Won First Prize at the paper presentation competition conducted by Madras Institute of Technology, for the paper titled "AI-Based Fire Station Location Optimization for Enhanced Fire and Rescue Coverage in Tamil Nadu."'
  },
  {
    type: "sport",
    title: "Roller Skating",
    desc:
      "Represented Tamil Nadu at the National Speed Slalom Skating Championship, demonstrating discipline, endurance, and competitive excellence."
  },
  {
    type: "coding",
    title: "150+ problems solved on LeetCode",
    url: "https://leetcode.com/u/t_r_i_tt_h_i_k/"
  }
]
