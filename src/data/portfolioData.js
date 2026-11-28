// Portfolio sample data
import legalmindImage from '../assets/projects/legalmind.webp';
import legalDatasetImage from '../assets/projects/legal-dataset.webp';
import harborreadsImage from '../assets/projects/harborreads.webp';
import tomatoDiseaseImage from '../assets/projects/tomato-disease.webp';
import musicWebsiteImage from '../assets/projects/music-website.webp';
import ecommerceImage from '../assets/projects/ecommerce.webp';
import invoiceImage from '../assets/projects/invoice.webp';
import mobileEcommerceImage from '../assets/projects/mobile-ecommerce.webp';
import patientStockImage from '../assets/projects/patient-stock.webp';
import socialMediaImage from '../assets/projects/social-media.webp';
import tourismImage from '../assets/projects/tourism.webp';

export const projects = [
  {
    id: 1,
    title: "LegalMind - AI-Powered Sinhala Legal document summarization and Analysis",
    description: "A web system that summarizes and analyzes Sinhala legal documents using AI. It turns dense language from contracts, court rulings, and regulations into plainer text for non-expert Sri Lankan citizens, where NLP tools for Sinhala legal text are limited.",
    image: legalmindImage,
    technologies: ["React", "Node.js", "Express", "XAMPP","SQL", "FASTAPI", "Tailwind CSS" , "MT5 model Fine-tuning"],
    features: [
      "Summarize Sinhala Legal Documents",
      "Analyze Legal Content and identify Key Information",
      "User-Friendly Interface",
      "Admin Dashboard for Document Management",
      "Search and Filter Capabilities"
    ],
    github: "https://github.com/ChaminduNevandith/Sinhala_Legal_Document-_Summarizer_and_Analyzer.git",
    liveDemo: "https://youtu.be/A137YKC0OtY",
  },
  {
    id: 2,
    title: "Dataset Creation for Sinhala Legal Document Summarization and Analysis",
    description: "A dataset for an AI legal-document summarization project. I collected and organized Sinhala contracts, court rulings, and regulations to support summarization and analysis, where NLP resources are limited.",
    image: legalDatasetImage,
    technologies: ["Python", "Tesseract OCR", "Validation"],
    features: [
      "Dataset Creation for Sinhala Legal Document Summarization and Analysis",
    ],
    github: "https://github.com/ChaminduNevandith/Legal_document_Dataset_and_Model_tranning.git",
    liveDemo: "https://youtu.be/A_uOii2eE04",
  },
  {
    id: 3,
    title: "HarborReads - Book recommendation Chatbot ",
    description: "University group project: a chatbot-based book recommendation app built with React, Node.js, LangChain, and OpenAI.",
    image: harborreadsImage,
    technologies: ["React","Node", "MongoDB", "Tailwind CSS", "Docker", "Lang chain","openAI"],
    features: [
      "Create, update, and delete tasks",
      "Real-time collaboration",
      "Team workspace management",
      "Task priorities and deadlines",
      "Progress tracking and analytics",
      "Dark mode support"
    ],
    github: "https://github.com/HarborReads",
    liveDemo: "https://drive.google.com/file/d/1Rwbnn61aQFIVgVbeOUtGgVPPKS3pV2Ww/view?usp=drive_link",
  },
  {
    id: 4,
    title: "Tomato Disease Detection System",
    description: "A machine learning system that detects and classifies diseases in tomato plants.",
    image: tomatoDiseaseImage,
    technologies: [ "EfficientNetV2B0 Fine-tuning", "Python", "Google Colab"],
    features: [
      "Tomato leaf image classification",
      "Identify and classify common tomato diseases",
    ],
    github: "https://colab.research.google.com/drive/15DfH4VK_1gzohIn2wkNdUuPLe8kPle3h?usp=sharing",
    liveDemo: "https://colab.research.google.com/drive/15DfH4VK_1gzohIn2wkNdUuPLe8kPle3h?usp=sharing",
  },
  {
    id: 5,
    title: "Music Website",
    description: "University group project about the history of music — rock, pop, hip hop, rap, and key groups — built with HTML, CSS, and JavaScript.",
    image: musicWebsiteImage,
    technologies: ["HTML", "CSS", "JavaScript"],
    features: [
      "Mussic history timeline",
      "Music instruments information",
      "Shop for music instruments",
    ],
    github: "https://github.com/yourusername/ai-chat",
    liveDemo: " ",
  },
  {
    id: 6,
    title: "E-commerce Website",
    description: "An online store built with React, Node.js, MySQL, and Tailwind CSS, with product updates, accounts, cart, checkout, and order tracking.",
    image: ecommerceImage,
    technologies: ["React", "Node.js", "MYSQL" , "Tailwind CSS"],
    features: [
      "Real-time product updates",
      "Buyer authentication and profile management",
      "Location search",
      "Shopping cart and checkout",
      "Order history and tracking",
    ],
    github: "https://github.com/malithonline/ecommerce-website-demo.git",
    liveDemo: " ",
  },
];

export const uiuxDesigns = [
  {
    id: 1,
    title: "POS and invoice management system design",
    description: "Interface design for POS billing, invoices, inventory, customers, payments, and reports.",
    image: invoiceImage,
    category: "Design System",
    tools: ["Figma", "Prototyping", "UI Components"],
    highlights: [
      "Fast and easy POS billing",
      "Accessibility Guidelines",
      "Real-time inventory management",
      "Customer and supplier tracking",
    ],
    figma: "https://www.figma.com/design/iDttKZnsrfKJ8qeBUj9vQ4/Invoice?node-id=0-1&t=hFHfDzGaF7wunlEk-1",
  },
  {
    id: 2,
    title: "E-Commerce Platform UI",
    description: "E-commerce UI covering product pages, browsing, and checkout, with conversion in mind.",
    image: ecommerceImage,
    category: "UI Design",
    tools: ["Figma", "Wireframing", "User Testing"],
    highlights: [
      "Product Display Optimization",
      "Checkout Flow Redesign",
      "Mobile-First Approach",
      "User Research Insights",
    ],
    figma: "https://www.figma.com/design/V4flhdh3chWAe9ELVBsfrx/E-commerce-website?node-id=0-1&t=jKvIY93yyveWMiHR-1",
  },
  {
    id: 3,
    title: "Mobile E-commerce website",
    description: "A mobile commerce design with accessible components, consistent branding, and small interaction details.",
    image: mobileEcommerceImage,
    category: "UI Design",
    tools: ["Figma", "Wireframing", "Prototyping"],
    highlights: [
      "Product Display Optimization",
      "Checkout Flow Redesign",
      "Mobile-First Approach",
      "User Research Insights",
    ],
    figma: "https://www.figma.com/design/knN4jMLHjfawxYjWIxv3vk/Mobile-e-commerce-website?node-id=0-1&t=77Nf0PTxYhvACV72-1",
  },
  {
    id: 4,
    title: "Social media website",
    description: "Responsive social site design: profiles, posts, likes, comments, follows, and live updates.",
    image: socialMediaImage,
    category: "Social Media",
    tools: ["Figma", "Animation", "User Journey"],
    highlights: [
      "User profiles and customizationg",
      "Create and share posts",
      "Like, comment, and react to content",
      "Follow and connect with users",
    ],
    figma: "https://www.figma.com/design/0ABqY7F2QV4CwlKrXQssHe/Social-media-site?node-id=0-1&p=f&t=EelLlXJDcbRML01k-0",
  },
  {
    id: 5,
    title: "patient and stock management system design",
    description: "Healthcare app UI for patient records, appointments, and stock tasks, with privacy and accessibility in mind.",
    image: patientStockImage,
    category: "Medical App",
    tools: ["Figma", "Accessibility", "Wireframing"],
    highlights: [
      "Accessibility Standards",
      "Patient Dashboard",
      "Appointment Booking UI",
    ],
    figma: "https://www.figma.com/design/tWgjd9iheabSo1tiBwldBl/Codez-project-2-patient-and-stock-management-system?node-id=207-17131&t=5zfUowrhRFWdHtFt-0",
  },
  {
    id: 6,
    title: "Toursim website design",
    description: "Travel site design for destinations, tour packages, stays, and booking, with simple browsing and trip planning.",
    image: tourismImage,
    category: "Web Design",
    tools: ["Figma", "User Testing", "Design Audit"],
    highlights: [
      "Attractive destination showcases",
      "Tour package listings and details",
      "Online booking and reservation system",
      "Travel guides and recommendations",
    ],
    figma: "https://www.figma.com/design/o4hSkOlUVMieYjamUvZcgJ/Tours?node-id=0-1&t=B2A69ciIM7tByssr-1",
  },
];

export const skills = {
  design: [
    { name: "UI/UX Design", level: "Expert" },
    { name: "Figma", level: "Expert" },
    { name: "Wireframing", level: "Expert" },
    { name: "Prototyping", level: "Expert" },
    { name: "Design Systems", level: "Expert" },
    { name: "User Research", level: "Expert" },
    { name: "Canva", level: "Expert" },
  ],
  frontend: [
    { name: "React", level: "Expert" },
    { name: "JavaScript", level: "Expert" },
    { name: "TypeScript", level: "Expert" },
    { name: "Tailwind CSS", level: "Expert" },
    { name: "HTML/CSS", level: "Expert" },
    { name: "Framer Motion", level: "Expert" },
    { name: "Next.js", level: "Expert" },
  ],
  backend: [
    { name: "Node.js", level: "Expert" },
    { name: "Express", level: "Expert" },
    { name: "Python", level: "Expert" },
    { name: "REST APIs", level: "Expert" },
    { name: "Authentication", level: "Expert" },
  ],

  database: [
    { name: "MongoDB", level: "Expert" },
    { name: "MySQL", level: "Expert" },
    { name: "Firebase", level: "Expert" },

  ],
  tools: [
    { name: "Git/GitHub", level: "Expert" },
    { name: "VS Code", level: "Expert" },
    { name: "Figma", level: "Expert" },
    { name: "Canva", level: "Expert" },
  ],

  other: [
    { name: "Full-Stack Development", level: "Expert" },
    { name: "Responsive Design", level: "Expert" },
    { name: "UI/UX Design", level: "Expert" },
    { name: "Problem Solving", level: "Expert" },
  ],
};

export const experience = [
  {
    id: 1,
    title: "UI UX Designer",
    company: "Codez Solutions",
    location: "Aluthwala, Sri Lanka",
    duration: "2023 - 2024",
    description: "Designed web and mobile interfaces, including wireframes, prototypes, and finished screens, while working with developers.",
  },
  {
    id: 2,
    title: "Developer",
    company: "Asipiya Soft Solution",
    location: "Kalaniya, Sri Lanka",
    duration: "2024 - 2025",
    description: "Built and maintained web apps, adding features across both the front end and back end.",
  },
  {
    id: 3,
    title: "Freelancer",
    company: "Self employed",
    location: "Kalaniya, Sri Lanka",
    duration: "2025 - present",
    description: "Worked as a freelance designer-developer, taking ideas from research, wireframes, and prototypes through front-end and back-end implementation, testing, and launch.",
  },
];

export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/ChaminduNevandith",
    icon: "Github",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/chamindu-nevandith-1691b9278/",
    icon: "Linkedin",
  },
  {
    name: "Email",
    url: "mailto:cnewandith123@gmail.com",
    icon: "Mail",
  },
];

export const contactInfo = {
  email: "cnewandith123@gmail.com",
  phone: "+94 703 672 198",
  location: "106 / A, Halpita , Polgasowita",
};
