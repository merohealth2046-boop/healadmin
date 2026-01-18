
import { Post, Category } from './types';

export const MOCK_POSTS: Post[] = [
  {
    id: "1",
    title: "Optimizing Hospital Workflow in the Digital Age",
    summary: "How modern EHR systems and lean management principles are transforming inpatient care efficiency and reducing wait times.",
    content: `
      <h2>The Shift to Digital Workflow</h2>
      <p>Healthcare management is undergoing a seismic shift. The traditional paper-based systems are long gone, replaced by robust Electronic Health Records (EHR).</p>
      <h3>Lean Principles in Medicine</h3>
      <p>Borrowed from manufacturing, Lean principles focus on eliminating waste. In a hospital setting, 'waste' might be unnecessary patient wait times or redundant data entry.</p>
      <blockquote>"Efficiency in healthcare is not just about cost-cutting; it's about reclaiming time for patient-provider interaction."</blockquote>
    `,
    author: { name: "Dr. Sarah Mitchell", role: "Chief Operations Officer", avatar: "https://i.pravatar.cc/150?u=sarah" },
    date: "Oct 24, 2023",
    category: Category.Operations,
    tags: ["Efficiency", "EHR", "Workflow"],
    imageUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
    readTime: "6 min read"
  },
  {
    id: "2",
    title: "Predictive Analytics: Anticipating Patient Needs",
    summary: "Leveraging big data to identify high-risk patients before complications arise, drastically reducing readmission rates.",
    content: `
      <h2>Data-Driven Decisions</h2>
      <p>Analytics is no longer just for the finance department. Today, clinical analytics are saving lives by predicting complications like sepsis before they manifest physically.</p>
    `,
    author: { name: "Marcus Chen", role: "Director of Data Strategy", avatar: "https://i.pravatar.cc/150?u=marcus" },
    date: "Nov 02, 2023",
    category: Category.Analytics,
    tags: ["Big Data", "AI", "Safety"],
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    readTime: "8 min read"
  },
  {
    id: "3",
    title: "The Next Frontier of Remote Patient Monitoring",
    summary: "Beyond basic video calls: how wearable IoT devices are enabling hospital-at-home models for chronic disease.",
    content: `
      <h2>Beyond Telemedicine</h2>
      <p>The future of digital health lies in continuous monitoring. Wearable devices now track everything from cardiac rhythms to glucose levels in real-time, alerting care teams instantly.</p>
    `,
    author: { name: "Elena Rodriguez", role: "Digital Health Lead", avatar: "https://i.pravatar.cc/150?u=elena" },
    date: "Nov 15, 2023",
    category: Category.DigitalHealth,
    tags: ["IoT", "Wearables", "Telehealth"],
    imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800",
    readTime: "5 min read"
  },
  {
    id: "4",
    title: "Hardening Hospital Cyber Defenses",
    summary: "In an era of rising ransomware, healthcare institutions must treat cybersecurity as a critical component of patient safety.",
    content: `
      <h2>Security as Patient Safety</h2>
      <p>A compromised system isn't just a data breach; it's a disruption to life-saving care. Hospital administrators must invest in zero-trust architectures and rigorous staff training.</p>
    </`,
    author: { name: "David Vark", role: "Chief Information Security Officer", avatar: "https://i.pravatar.cc/150?u=david" },
    date: "Dec 05, 2023",
    category: Category.Operations,
    tags: ["Security", "IT", "Risk"],
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    readTime: "10 min read"
  },
  {
    id: "5",
    title: "AI in Radiology: The Radiologist's New Partner",
    summary: "How artificial intelligence is assisting diagnosticians in identifying early-stage tumors with unprecedented precision.",
    content: `<h2>The Augmented Radiologist</h2><p>AI isn't replacing doctors; it's giving them superpowers. New algorithms can scan thousands of images in seconds to flag anomalies.</p>`,
    author: { name: "Dr. Julian Low", role: "Head of Radiology", avatar: "https://i.pravatar.cc/150?u=julian" },
    date: "Dec 12, 2023",
    category: Category.Analytics,
    tags: ["Imaging", "AI", "Diagnostics"],
    imageUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800",
    readTime: "7 min read"
  },
  {
    id: "6",
    title: "Designing the Sustainable, Green Hospital",
    summary: "Exploring how architecture and renewable energy can reduce the environmental footprint of 24/7 medical facilities.",
    content: `<h2>Healing the Environment</h2><p>Hospitals are energy-intensive. By incorporating natural light, living walls, and solar arrays, we create environments that heal both patients and the planet.</p>`,
    author: { name: "Ar. Linda Song", role: "Lead Healthcare Architect", avatar: "https://i.pravatar.cc/150?u=linda" },
    date: "Jan 04, 2024",
    category: Category.Policy,
    tags: ["Sustainability", "Design", "ESG"],
    imageUrl: "https://images.unsplash.com/photo-1519494080410-f9aa76cb4283?auto=format&fit=crop&q=80&w=800",
    readTime: "9 min read"
  },
  {
    id: "7",
    title: "Value-Based Care: Shifting the Financial Model",
    summary: "Moving from fee-for-service to outcome-based reimbursement is the key to sustainable healthcare economics.",
    content: `<h2>Quality Over Quantity</h2><p>The financial future of healthcare depends on rewarding wellness rather than volume. This shift requires deep changes in how we track patient journeys.</p>`,
    author: { name: "Robert Greene", role: "Healthcare Economist", avatar: "https://i.pravatar.cc/150?u=robert" },
    date: "Jan 18, 2024",
    category: Category.Policy,
    tags: ["Finance", "Outcomes", "Policy"],
    imageUrl: "https://images.unsplash.com/photo-1454165833767-1314d693630c?auto=format&fit=crop&q=80&w=800",
    readTime: "11 min read"
  },
  {
    id: "8",
    title: "Precision Medicine: Managing Genomic Data",
    summary: "As genetic sequencing becomes routine, managing the massive datasets involved presents a unique administrative challenge.",
    content: `<h2>Individualized Care</h2><p>Every patient's DNA holds the key to their ideal treatment. The challenge for management is building the infrastructure to store and analyze this data safely.</p>`,
    author: { name: "Dr. Amy White", role: "Genomics Director", avatar: "https://i.pravatar.cc/150?u=amy" },
    date: "Feb 02, 2024",
    category: Category.DigitalHealth,
    tags: ["Genomics", "Data", "Personalized"],
    imageUrl: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&q=80&w=800",
    readTime: "12 min read"
  },
  {
    id: "9",
    title: "Combatting Physician Burnout with Lean Tech",
    summary: "Strategies to reduce the 'pajama time' spent on documentation through ambient voice technology and AI scribes.",
    content: `<h2>Reclaiming the Joy of Medicine</h2><p>Technology should serve the physician, not the other way around. Ambient AI is finally allowing doctors to look patients in the eye again.</p>`,
    author: { name: "Dr. Kevin Patel", role: "Wellness Officer", avatar: "https://i.pravatar.cc/150?u=kevin" },
    date: "Feb 15, 2024",
    category: Category.Operations,
    tags: ["Burnout", "Wellness", "AI"],
    imageUrl: "https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=800",
    readTime: "6 min read"
  },
  {
    id: "10",
    title: "Behavioral Health Integration in Primary Care",
    summary: "Breaking the silos between physical and mental health to improve overall patient wellness and system efficiency.",
    content: `<h2>Whole-Person Health</h2><p>Mental health is health. Integrating behavioral specialists into the primary care workflow reduces stigma and improves long-term outcomes.</p>`,
    author: { name: "Sarah Jenkins", role: "Mental Health Advocate", avatar: "https://i.pravatar.cc/150?u=jenkins" },
    date: "Mar 01, 2024",
    category: Category.PatientCare,
    tags: ["Mental Health", "Primary Care", "Integration"],
    imageUrl: "https://images.unsplash.com/photo-1527137342181-19aab11a8ee8?auto=format&fit=crop&q=80&w=800",
    readTime: "8 min read"
  },
  {
    id: "11",
    title: "Supply Chain Resilience in Crisis",
    summary: "Lessons learned from global disruptions: how health systems are diversifying suppliers and using predictive inventory.",
    content: `<h2>Just-in-Case Management</h2><p>Moving from 'Just-in-Time' to 'Just-in-Case'. Modern supply chains must be resilient to geopolitical and environmental shocks.</p>`,
    author: { name: "Tom Baker", role: "Logistics Manager", avatar: "https://i.pravatar.cc/150?u=tom" },
    date: "Mar 10, 2024",
    category: Category.Operations,
    tags: ["Logistics", "Inventory", "Resilience"],
    imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800",
    readTime: "7 min read"
  },
  {
    id: "12",
    title: "The Ethics of AI in Clinical Triage",
    summary: "Balancing efficiency with equity when algorithms decide which patients receive immediate attention.",
    content: `<h2>Bias in the Machine</h2><p>We must ensure that the algorithms we build to improve efficiency don't inadvertently bake in historical biases.</p>`,
    author: { name: "Prof. Michael Chen", role: "Bioethics Chair", avatar: "https://i.pravatar.cc/150?u=mike" },
    date: "Mar 22, 2024",
    category: Category.Policy,
    tags: ["Ethics", "AI", "Equity"],
    imageUrl: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&q=80&w=800",
    readTime: "10 min read"
  },
  {
    id: "13",
    title: "Interoperability: The Final Data Hurdle",
    summary: "Why medical records still don't 'talk' to each other, and the policy changes needed to unlock the data.",
    content: `<h2>Breaking the Data Silos</h2><p>Data liquidity is the holy grail of digital health. Until records move as easily as money does in banking, we won't see the full benefit of digital systems.</p>`,
    author: { name: "James Wilson", role: "Health IT Consultant", avatar: "https://i.pravatar.cc/150?u=james" },
    date: "Apr 05, 2024",
    category: Category.DigitalHealth,
    tags: ["Data", "Interoperability", "IT"],
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800",
    readTime: "9 min read"
  },
  {
    id: "14",
    title: "Pediatric Care in the Virtual Reality Age",
    summary: "Using VR for pain management and distraction therapy in children's hospitals: a new administrative standard.",
    content: `<h2>Digital Sedation</h2><p>VR is proving more effective than some pharmacological interventions for minor procedures in pediatrics. It's safe, effective, and children love it.</p>`,
    author: { name: "Dr. Lisa Ray", role: "Pediatrics Lead", avatar: "https://i.pravatar.cc/150?u=lisa" },
    date: "Apr 15, 2024",
    category: Category.PatientCare,
    tags: ["VR", "Pediatrics", "Innovation"],
    imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
    readTime: "8 min read"
  }
];

export const ALL_TAGS = Array.from(new Set(MOCK_POSTS.flatMap(p => p.tags)));
export const ALL_CATEGORIES = Object.values(Category);
