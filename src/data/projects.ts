export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  /**
   * Optional verified deployment URL.
   * When provided, a "Live Demo" button automatically renders on the project card.
   */
  liveDemoUrl?: string;
  imageUrl: string;
  imageAlt: string;
  category: string;
}

/**
 * To add a new project, append a new Project object to this array.
 * It will render automatically in the Projects section.
 */
export const PROJECTS: Project[] = [
  {
    id: 'campus-lost-found',
    title: 'Campus Lost & Found',
    description:
      'A campus-focused web application designed to help students manage and report lost and found belongings, with a simple interface for organizing information.',
    technologies: ['JavaScript', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/divyashreems0077-gif/Campus-Lost-Found',
    imageUrl: '/src/assets/images/project_campus_lost_found_1795950541917.jpg',
    imageAlt: 'Campus Lost & Found web application interface displayed on a laptop',
    category: 'Web Application',
  },
  {
    id: 'responsive-booking',
    title: 'Responsive Booking',
    description:
      'A responsive booking website interface designed to provide a user-friendly experience across different screen sizes and devices.',
    technologies: ['HTML', 'CSS'],
    githubUrl: 'https://github.com/divyashreems0077-gif/responsive-booking',
    imageUrl: '/src/assets/images/project_responsive_booking_1795950541652.jpg',
    imageAlt: 'Responsive Booking interface preview across laptop and smartphone screens',
    category: 'Responsive UI',
  },
];
