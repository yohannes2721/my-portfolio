import medguardScreenshot from '../assets/medguard-screenshot.png'
import dormitoryScreenshot from '../assets/dormitory-screenshot.png'
import ngoScreenshot from '../assets/ngo-screenshot.png'

const projects = [
  {
    slug: 'ai-medguard',
    number: '01',
    name: 'AI MedGuard',
    category: 'Medicine inventory · Featured project',
    description: 'A medicine inventory management system focused on clear, organized stock records.',
    role: 'Full-stack development',
    year: 'Personal project',
    stack: ['Medicine inventory', 'AI MedGuard', 'Application development'],
    visual: 'medguard',
    image: medguardScreenshot,
    overview:
      'AI MedGuard is a medicine inventory management project developed to make medicine stock information easier to organize and manage.',
    challenge:
      'Medicine inventory depends on clear, up-to-date records. The project focuses on bringing that inventory work into a dedicated digital system.',
    outcome:
      'A focused medicine inventory application that represents my interest in building practical software for important, real-world workflows.',
  },
  {
    slug: 'dormitory-management',
    number: '02',
    name: 'Dormitory Management System',
    category: 'Management system · 2025',
    description: 'A software solution for organizing student accommodation information and dormitory records.',
    role: 'Frontend Developer',
    year: '2025',
    stack: ['Frontend development', 'Student accommodation', 'Database concepts'],
    visual: 'dormitory',
    image: dormitoryScreenshot,
    overview:
      'The Dormitory Management System is a software solution for organizing student accommodation information and dormitory records.',
    challenge:
      'Dormitory operations involve student accommodation information and records that need to be organized and accessible.',
    outcome:
      'I worked on the frontend and applied software development and database management concepts to the dormitory management solution.',
  },
  {
    slug: 'ngo-management',
    number: '03',
    name: 'NGO Management System',
    category: 'Learning management · 2026',
    description: 'An ongoing contribution to an NGO system, focused on its Learning Management System module.',
    role: 'LMS module contributor',
    year: '2026 · In progress',
    stack: ['Course management', 'Student enrollment', 'Learning materials'],
    visual: 'ngo',
    image: ngoScreenshot,
    overview:
      'I am contributing to the Learning Management System module of an NGO Management System.',
    challenge:
      'The LMS work centers on course management, student enrollment, and learning materials, while exploring frontend and backend integration.',
    outcome:
      'An ongoing project that is helping me develop practical experience connecting learning workflows with frontend and backend development.',
  },
]

export default projects
