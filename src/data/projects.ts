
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
      'A campus-focused web application designed to help students report lost and found belongings, browse reported items, submit claims, and view submitted claims.',
    technologies: ['JavaScript', 'React', 'Supabase', 'HTML', 'CSS'],
    githubUrl:
      'https://github.com/divyashreems0077-gif/Campus-Lost-Found',
    liveDemoUrl:
      'https://campuslostfound-883l32i4t-divyashreems0077-1143s-projects.vercel.app',
    imageUrl:
      '/src/assets/images/campus-lost-found/home.png',
    imageAlt: 'Campus Lost & Found home page',
    category: 'Web Application',
    screenshots: [
      {
        src: '/src/assets/images/campus-lost-found/home.png',
        alt: 'Campus Lost & Found home page',
      },
      {
        src: '/src/assets/images/campus-lost-found/add-item.webp',
        alt: 'Add Lost & Found Item form',
      },
      {
        src: '/src/assets/images/campus-lost-found/claim-item.webp',
        alt: 'Claim an item page',
      },
      {
        src: '/src/assets/images/campus-lost-found/claims.png',
        alt: 'Submitted claims showing student names, item names and locations',
      },
    ],
  },
  {
    id: 'responsive-booking',
    title: 'Responsive Booking',
    description:
      'A responsive booking website where users can submit travel bookings, view booking summaries, explore popular destinations, and view booking details. Uses browser local storage to retain submitted bookings.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubUrl:
      'https://github.com/divyashreems0077-gif/responsive-booking',
    liveDemoUrl:
      'https://responsivebooking-ljhjoh4cp-divyashreems0077-1143s-projects.vercel.app',
    imageUrl:
      '/src/assets/images/responsive-booking/home.png',
    imageAlt: 'Responsive Booking home page',
    category: 'Responsive Web Application',
    screenshots: [
      {
        src: '/src/assets/images/responsive-booking/home.png',
        alt: 'Responsive Booking home page and booking form',
      },
      {
        src: '/src/assets/images/responsive-booking/bookings.png',
        alt: 'Booking details table with submitted bookings',
      },
      {
        src: '/src/assets/images/responsive-booking/destinations.png',
        alt: 'Popular travel destinations',
      },
      {
        src: '/src/assets/images/responsive-booking/contact.png',
        alt: 'Responsive Booking contact section',
      },
    ],
  },
  {
    id: 'taskflow-todo-mvp',
    title: 'TaskFlow – To-Do List MVP',
    description:
      'A task management application that helps users organize their work by creating, editing, deleting, and completing tasks through an intuitive interface.',
    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
    ],
    githubUrl:
      'https://github.com/divyashreems0077-gif/TaskFlow-Todo-MVP',
    liveDemoUrl:
      'https://taskflowtodomvp-six.vercel.app/',
    imageUrl:
      '/src/assets/images/taskflow/home.png',
    imageAlt: 'TaskFlow task management dashboard',
    category: 'Full Stack Web Application',
    screenshots: [
      {
        src: '/src/assets/images/taskflow/home.png',
        alt: 'TaskFlow home dashboard',
      },
      {
        src: '/src/assets/images/taskflow/add-task.png',
        alt: 'Task creation interface',
      },
      {
        src: '/src/assets/images/taskflow/task-management.png',
        alt: 'Task management dashboard',
      },
      {
        src: '/src/assets/images/taskflow/completed-tasks.png',
        alt: 'Completed tasks view',
      },
      {
        src: '/src/assets/images/taskflow/extra.png',
        alt: 'Additional TaskFlow application view',
      },
    ],
  },
];
