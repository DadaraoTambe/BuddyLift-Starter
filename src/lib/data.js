// src/lib/data.js

export const CURRENT_USER = {
  id: 'u1', name: 'John Doe', email: 'john.doe@example.com',
  phone: '+91 98765 43210', location: 'Bangalore, India',
  role: 'Frontend Developer', experience: '2 Years',
  avatar: null,
  skills: ['React', 'JavaScript', 'HTML', 'CSS', 'Node.js', 'Git', 'Tailwind CSS', 'Redux'],
  bio: 'Frontend Developer with 2 years of experience in building responsive web apps using React and modern JavaScript.',
  isLegacy: true, subscriptionExpiry: '2026-01-31',
}

export const JOBS = [
  { id: 'j1', title: 'Frontend Developer', company: 'Google', companyIcon: '🔵', location: 'Remote', type: 'Full-time', salary: '₹10 LPA - ₹16 LPA', skills: ['React', 'JavaScript', 'HTML', 'CSS'], postedAt: '2 days ago', applications: 12, referrals: 5, description: 'Build world-class web experiences for billions of Google users. You will work on core products like Search, Maps, and YouTube using modern frontend technologies.', active: true },
  { id: 'j2', title: 'React Engineer', company: 'Microsoft', companyIcon: '🟦', location: 'Hyderabad', type: 'Full-time', salary: '₹15 LPA - ₹22 LPA', skills: ['React', 'TypeScript', 'Node.js'], postedAt: '3 days ago', applications: 8, referrals: 3, description: 'Join Microsoft\'s Azure team to build enterprise-grade React applications. Work with a global team to shape the future of cloud computing interfaces.', active: true },
  { id: 'j3', title: 'Full Stack Developer', company: 'Amazon', companyIcon: '🟠', location: 'Bangalore', type: 'Full-time', salary: '₹10 LPA - ₹16 LPA', skills: ['JavaScript', 'React', 'Node.js', 'MongoDB'], postedAt: '5 days ago', applications: 15, referrals: 7, description: 'Work on Amazon\'s e-commerce platform serving millions of customers. Build scalable full-stack features from product pages to checkout flows.', active: true },
  { id: 'j4', title: 'UI Developer', company: 'Zoho', companyIcon: '🔴', location: 'Chennai', type: 'Full-time', salary: '₹8 LPA - ₹12 LPA', skills: ['HTML', 'CSS', 'JavaScript', 'React'], postedAt: '1 week ago', applications: 6, referrals: 2, description: 'Design and develop beautiful UI components for Zoho\'s suite of business applications used by 75 million users worldwide.', active: true },
  { id: 'j5', title: 'Backend Developer', company: 'Infosys', companyIcon: '🟢', location: 'Pune', type: 'Full-time', salary: '₹12 LPA - ₹18 LPA', skills: ['Node.js', 'Python', 'PostgreSQL', 'AWS'], postedAt: '1 week ago', applications: 20, referrals: 10, description: 'Build robust backend services and APIs for enterprise clients across banking, retail, and healthcare verticals.', active: true },
  { id: 'j6', title: 'DevOps Engineer', company: 'Wipro', companyIcon: '🟣', location: 'Hyderabad', type: 'Full-time', salary: '₹14 LPA - ₹20 LPA', skills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD'], postedAt: '2 weeks ago', applications: 9, referrals: 4, description: 'Manage and improve CI/CD pipelines, cloud infrastructure, and deployment processes for large-scale enterprise applications.', active: true },
]

export const REFERRALS = [
  { id: 'r1', jobTitle: 'Frontend Developer', company: 'Google', companyIcon: '🔵', requestedAt: '2 days ago', status: 'pending' },
  { id: 'r2', jobTitle: 'React Engineer', company: 'Microsoft', companyIcon: '🟦', requestedAt: '5 days ago', status: 'approved' },
  { id: 'r3', jobTitle: 'Full Stack Developer', company: 'Amazon', companyIcon: '🟠', requestedAt: '1 week ago', status: 'rejected' },
  { id: 'r4', jobTitle: 'UI Developer', company: 'Zoho', companyIcon: '🔴', requestedAt: '1 week ago', status: 'pending' },
]

export const USERS = [
  { id: 'u2', name: 'Rahul Sharma', email: 'rahul@example.com', joinedAt: '2 days ago', role: 'Frontend Dev', company: 'TCS' },
  { id: 'u3', name: 'Amit Verma', email: 'amit@example.com', joinedAt: '3 days ago', role: 'Backend Dev', company: 'Infosys' },
  { id: 'u4', name: 'Priya Singh', email: 'priya@example.com', joinedAt: '5 days ago', role: 'Full Stack', company: 'Wipro' },
  { id: 'u5', name: 'Neha Patel', email: 'neha@example.com', joinedAt: '1 week ago', role: 'UI Developer', company: 'HCL' },
  { id: 'u6', name: 'Vikram Reddy', email: 'vikram@example.com', joinedAt: '1 week ago', role: 'DevOps', company: 'Cognizant' },
]

export const RESUME_MATCH = [
  { jobTitle: 'Frontend Developer', company: 'Google', companyIcon: '🔵', match: 95 },
  { jobTitle: 'React Engineer', company: 'Microsoft', companyIcon: '🟦', match: 90 },
  { jobTitle: 'UI Developer', company: 'Zoho', companyIcon: '🔴', match: 85 },
]
