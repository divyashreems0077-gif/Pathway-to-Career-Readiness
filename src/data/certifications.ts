export interface Certification {
  id: string;
  title: string;
  issuer: string;
  focus: string;
  /**
   * Replace imageUrl with a scanned certificate image path later if desired.
   */
  imageUrl: string;
  imageAlt: string;
  /**
   * Add a verified credential URL later when available.
   */
  credentialUrl?: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'idm-python',
    title: 'Python',
    issuer: 'IDM',
    focus: 'Core Python programming syntax, logic building, and problem-solving fundamentals.',
    imageUrl: '/src/assets/images/cert_python_idm_1795950541976.jpg',
    imageAlt: 'Python certification emblem for IDM credential',
  },
  {
    id: 'udemy-dsa-python',
    title: 'Programming, Data Structures and Algorithms Using Python',
    issuer: 'Udemy',
    focus: 'Structured algorithmic thinking, data structures implementation, and Python problem solving.',
    imageUrl: '/src/assets/images/cert_dsa_udemy_1795950541929.jpg',
    imageAlt: 'Data Structures and Algorithms in Python visual representation',
  },
];
