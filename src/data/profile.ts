export interface ProfileConfig {
  fullName: string;
  professionalTitle: string;
  university: string;
  degreeShort: string;
  introduction: string;
  aboutParagraphs: string[];
  /**
   * To add your own profile photo later:
   * 1. Place your photo in /public/profile.jpg
   * 2. Set profileImageUrl to '/profile.jpg'
   */
  profileImageUrl: string | null;
  profileImageAlt: string;
  /**
   * To enable direct PDF download later:
   * 1. Place your PDF file in /public/resume.pdf
   * 2. Set resumeUrl to '/resume.pdf'
   */
  resumeUrl: string | null;
  resumeFileName: string;
  contact: {
    phone: string;
    phoneHref: string;
    email: string;
    emailHref: string;
    githubUrl: string;
    githubHandle: string;
    linkedinUrl: string;
    vercelUrl: string;
  };
}

export const PROFILE: ProfileConfig = {
  fullName: 'Divyashree MS',
  professionalTitle: 'Aspiring AI/ML Engineer | Software Developer',
  university: 'REVA University',
  degreeShort: 'B.Tech CSE (AI & ML)',
  introduction:
    "Hello! I'm Divyashree MS, an aspiring AI/ML Engineer and Software Developer currently pursuing my B.Tech in Computer Science with a specialization in Artificial Intelligence and Machine Learning at REVA University. I enjoy exploring technology, developing practical applications, solving problems and continuously expanding my technical knowledge.",
  aboutParagraphs: [
    "I am an undergraduate student pursuing a Bachelor of Technology in Computer Science with a specialization in Artificial Intelligence and Machine Learning at REVA University, currently in my 3rd semester with an expected graduation in 2029.",
    'My core interests lie at the intersection of artificial intelligence, software engineering, and structured problem-solving. Building on foundations in C, Python, and relational database concepts, I enjoy turning ideas into clean, practical web applications using modern frontend tools like React.js, JavaScript, HTML, and CSS.',
    'I approach engineering with curiosity and steady discipline—focusing on writing readable code, strengthening my grasp of data structures and algorithms, and continuously expanding my technical range through hands-on projects.',
  ],
  profileImageUrl: null,
  profileImageAlt: 'Portrait of Divyashree MS',
  resumeUrl: null,
  resumeFileName: 'Divyashree_MS_Resume.pdf',
  contact: {
    phone: '9019534623',
    phoneHref: 'tel:9019534623',
    email: 'divyashreems0077@gmail.com',
    emailHref: 'mailto:divyashreems0077@gmail.com',
    githubUrl: 'https://github.com/divyashreems0077-gif',
    githubHandle: 'divyashreems0077-gif',
    linkedinUrl: 'https://www.linkedin.com/in/divyashree-ms-64a953397/',
    vercelUrl: 'https://vercel.com/divyashreems0077-1143s-projects',
  },
};
