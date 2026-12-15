export type Category = "All" | "AI & Vision" | "Data Analytics" | "Systems & Web";

export interface Project {
  title: string;
  category: Exclude<Category, "All">;
  summary: string;
  metric: string;
  stack: string[];
  githubUrl: string;
  demoUrl?: string;
}

export interface TimelineItem {
  role: string;
  organization: string;
  period: string;
  details: string;
}

export const PORTFOLIO = {
  name: "Shital Digambar Bhadre",
  headline: "Software Developer · Data Analyst · AI & HPC Systems Engineer",
  availability: "Open to full-time & remote roles in Software, Data & AI",
  bio: "Engineering graduate with a B.E. in Electronics & Telecommunication and a Diploma in Computer Engineering. Experienced in C++, Python, SQL, web development, deep learning, and high-performance computing.",
  email: "shitalbhadre2002@gmail.com",
  location: "Pune, Maharashtra, India",
  web3formsAccessKey: "239a3c90-f1c4-4a51-a87e-df47bfa19684",
  github: "https://github.com/B-shital-B",
  linkedin: "https://linkedin.com/in/shital-bhadre",
  resumePath: "/resume.pdf",
  projects: [
    {
      
      title: "Multiple Fruit Quality Assessment System",
      category: "AI & Vision",
      summary:
        "Real-time embedded vision system classifying fruits and grading quality (Good, Average, Bad) using MobileNetV2 transfer learning, OpenCV preprocessing, and cloud logging via Google Drive API.",
      metric: "Deployed via TensorFlow Lite on Raspberry Pi 4B",
      stack: ["Python", "TensorFlow", "TensorFlow Lite", "OpenCV", "Raspberry Pi"],
      githubUrl: "https://github.com/B-shital-B/Multiple-fruit-quality-assessment",
      demoUrl: "https://www.youtube.com/watch?v=DMkw4FQuWWo",
    
    },
    {
      title: "OpenCV Image Effects Studio",
      category: "AI & Vision",
      summary:
        "Modular C++ and OpenCV image processing application supporting real-time visual filters, edge detection, and matrix transformations.",
      metric: "Real-time C++ computer vision pipeline",
      stack: ["C++", "OpenCV", "Git", "GitHub"],
      githubUrl: "https://github.com/B-shital-B/opencv-image-effects-studio",
    },
    {
      title: "Real-Time Object Detection with ESP32-CAM",
      category: "AI & Vision",
      summary:
        "Embedded computer vision pipeline combining an ESP32-CAM module, FTDI serial interface, and Python OpenCV for live object detection and identification.",
      metric: "End-to-end embedded edge vision workflow",
      stack: ["Python", "OpenCV", "ESP32-CAM", "Arduino IDE"],
      githubUrl: "https://github.com/B-shital-B",
    },
    {
      title: "Retail Market Basket & Customer Segmentation",
      category: "Data Analytics",
      summary:
        "Unsupervised analytics workflow combining Apriori association rule mining on online retail transactions with PCA-reduced K-Means clustering.",
      metric: "Extracted high-lift product bundles & customer segments",
      stack: ["Python", "Pandas", "Scikit-learn", "PCA", "K-Means"],
      githubUrl: "https://github.com/B-shital-B",
    },
    {
      title: "Automated Bare-Metal HPC Cluster Provisioning",
      category: "Systems & Web",
      summary:
        "Reproducible multi-node HPC cluster setup integrating Warewulf/xCAT provisioning, Ansible automation, Slurm scheduling, and Prometheus/Grafana telemetry.",
      metric: "Automated cluster provisioning & acceptance testing",
      stack: ["Linux", "Slurm", "Ansible", "MPI", "Docker"],
      githubUrl: "https://github.com/B-shital-B/ACC_HPC-AI",
    },
  ] as Project[],
  skills: {
    Languages: ["C++", "C", "Python", "SQL", "JavaScript", "PHP", "HTML", "CSS"],
    "Data & AI": [
      "TensorFlow",
      "TensorFlow Lite",
      "PyTorch",
      "OpenCV",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Scikit-learn",
    ],
    "Systems, HPC & Tools": [
      "Linux",
      "MySQL",
      "Git/GitHub",
      "Docker",
      "SLURM",
      "OpenMP/MPI",
      "cPanel",
      "Raspberry Pi",
    ],
  },
  timeline: [
    {
      role: "Advanced Certificate Course in HPC-AI",
      organization: "C-DAC ACTS, Pune",
      period: "2026",
      details:
        "Intensive training and labs covering Linux, Operating Systems, High Performance Computing (OpenMP, MPI, CUDA, SLURM), Computer Networking, and AI.",
    },
    {
      role: "Trainee Engineer (Web Development)",
      organization: "Sanvidhi Tech Pvt. Ltd.",
      period: "Mar 2026 – Sep 2026",
      details:
        "Developed and maintained PHP and MySQL web features, debugged application and database issues, and managed hosting configurations in cPanel.",
    },
    {
      role: "B.E. in Electronics and Telecommunication",
      organization: "P.E.S. Modern College of Engineering, Pune",
      period: "2025 · 8.01 CGPA",
      details:
        "Graduated with First Class with Distinction; focused on embedded systems, computer networks, and machine vision.",
    },
    {
      role: "Diploma in Computer Engineering",
      organization: "Jaywantrao Sawant Polytechnic, Pune",
      period: "2021 · 82.91%",
      details:
        "Built strong fundamentals in C/C++, data structures, object-oriented programming, databases, and software engineering.",
    },
  ] as TimelineItem[],
};