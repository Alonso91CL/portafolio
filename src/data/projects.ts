export interface Project {
  title: string;
  description: string;
  tags: string[];
  type: 'image' | 'card';
  image?: string;
  icon?: string;
  category?: string;
  featured?: boolean;
  link?: string;
}

export const projects: Project[] = [
  {
    title: 'Plataforma Educativa LMS (Bekeff)',
    description:
      'Refactorización de arquitectura monolítica a microservicios en AWS, soportando +50k usuarios activos con alta disponibilidad.',
    tags: ['AWS Cloud', 'Microservices'],
    type: 'image',
    featured: true,
    link: '#',
  },
  {
    title: 'Gestión Inmobiliaria',
    description: 'APIs RESTful y dashboard de alto volumen transaccional.',
    tags: ['Real Estate'],
    type: 'image',
    featured: true,
    link: '#',
  },
  {
    title: 'Inventory Management API',
    description:
      'Sistema escalable con Node.js, TypeScript, y MongoDB con autenticación JWT.',
    tags: ['NodeJS', 'TypeScript'],
    type: 'card',
    icon: 'code',
    category: 'Personal Project',
    link: '#',
  },
  {
    title: 'Cloud Automation Tool',
    description:
      'Automatización basada en AWS Lambda para optimización de costos de infraestructura.',
    tags: ['AWSLambda', 'Python'],
    type: 'card',
    icon: 'settings_suggest',
    category: 'Cloud Automation',
    link: '#',
  },
];
