
export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  imageUrl: string;
  imageAlt: string;
  category: string;
  screenshots?: { src: string; alt: string }[];
}

export const PROJECTS: Project[] = [
  {
    id: 'pathway-career-readiness',
    title: 'Pathway to Career Readiness',
    description:
      'A collaborative career readiness platform designed to help students explore career paths, assess their skills, identify skill gaps, access learning resources, and build personalized career roadmaps.',
    technologies: ['React', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    githubUrl:
      'https://github.com/divyashreems0077-gif/Pathway-to-Career-Readiness',
    liveDemoUrl:
      'https://pathway-to-career-readiness-ey8uxjhyc.vercel.app',
    imageUrl:
      '/src/assets/images/pathway/Screenshot 2026-12-08 194935.png',
    imageAlt: 'Pathway to Career Readiness dashboard',
    category: 'Team Project',
    screenshots: [
      {
        src: '/src/assets/images/pathway/Screenshot 2026-12-08 194935.png',
        alt: 'Pathway dashboard',
      },
      {
        src: '/src/assets/images/pathway/Screenshot 2026-12-08 194951.png',
        alt: 'Career Explorer',
      },
      {
        src: '/src/assets/images/pathway/Screenshot 2026-12-08 195003.png',
        alt: 'Learning Resources',
      },
      {
        src: '/src/assets/images/pathway/Screenshot 2026-12-08 195019.png',
        alt: 'My Profile',
      },
      {
        src: '/src/assets/images/pathway/Screenshot 2026-12-08 195100.png',
        alt: 'Skill Assessment',
      },
      {
        src: '/src/assets/images/pathway/Screenshot 2026-12-08 195130.png',
        alt: 'Skill Gap Analyzer',
      },
    ],
  },
  {
    id: 'campus-lost-found',
    title: 'Campus Lost & Found',
    description:
      'A campus-focused web application designed to help students manage and report lost and found belongings, with a simple interface for organizing information.',
    technologies: ['JavaScript', 'HTML', 'CSS'],
    githubUrl:
      'https://github.com/divyashreems0077-gif/Campus-Lost-Found',
    liveDemoUrl:
      'https://campuslostfound-pw5chi36w-divyashreems0077-1143s-projects.vercel.app',
    imageUrl:
      '/src/assets/images/project_campus_lost_found_1795950541917.jpg',
    imageAlt: 'Campus Lost & Found web application',
    category: 'Web Application',
  },
  {
    id: 'responsive-booking',
    title: 'Responsive Booking',
    description:
      'A responsive booking website interface designed to provide a user-friendly experience across different screen sizes and devices.',
    technologies: ['HTML', 'CSS'],
    githubUrl:
      'https://github.com/divyashreems0077-gif/responsive-booking',
    liveDemoUrl:
      'https://responsivebooking-ksopavwhn-divyashreems0077-1143s-projects.vercel.app',
    imageUrl:
      '/src/assets/images/project_responsive_booking_1795950541652.jpg',
    imageAlt: 'Responsive Booking interface',
    category: 'Responsive UI',
  },
];
