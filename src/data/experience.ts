export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  achievements: string[];
}

export const experiences: Experience[] = [
  {
    role: 'Jefe de Proyecto / Analista de Sistemas',
    company: 'Bekeff',
    period: 'Sep 2021 – Ene 2026',
    description:
      'Liderazgo de equipo y desarrollo Backend enfocado en la transición de arquitecturas monolíticas a microservicios altamente escalables.',
    achievements: [
      'Liderazgo en la migración de microservicios críticos, mejorando el rendimiento en un 40%.',
      'Implementación de protocolos de seguridad avanzados para protección de datos.',
    ],
  },
  {
    role: 'Backend Developer',
    company: 'Dacodes',
    period: 'Feb 2019 – Sep 2021',
    description:
      'Diseño e implementación de APIs RESTful críticas y dashboards interactivos para gestión de datos masivos.',
    achievements: [
      'Diseño de arquitecturas cloud-native para clientes del sector retail en Latam.',
      'Optimización de consultas SQL complejas reduciendo tiempos de respuesta en un 60%.',
    ],
  },
  {
    role: 'Encargado de Desarrollo y TI',
    company: 'Grupo Solutions',
    period: 'Abr 2018 – Ene 2019',
    description:
      'Responsable de la infraestructura tecnológica y el ciclo de vida de desarrollo de software interno.',
    achievements: [],
  },
];
