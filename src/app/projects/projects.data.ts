export interface Project {
  nombre: string;
  contexto: string;
  estado: string;
  descripcion: string;
  destacados: string[];
  reto?: string;
  rol: string;
  tecnologias: string[];
  codigo: string;
  demo?: string;
}

const EN_EQUIPO = $localize`:@@projects.team:University team project`;
const FINALIZADO = $localize`:@@projects.finished:Completed`;

export const PROJECTS: Project[] = [
  {
    nombre: $localize`:@@inventory.name:Inventory System`,
    contexto: EN_EQUIPO,
    estado: FINALIZADO,
    descripcion: $localize`:@@inventory.description:Android app to register equipment and manage its support tickets. It evolved from a Kotlin console version and now has a mobile interface and cloud data.`,
    destacados: [
      $localize`:@@inventory.h1:Sign-in with email or a Google account`,
      $localize`:@@inventory.h2:Inventory and tickets synced in real time`,
      $localize`:@@inventory.h3:History showing who created and closed each ticket`
    ],
    reto: $localize`:@@inventory.challenge:Integrating Firebase for authentication and data, working from its documentation.`,
    rol: $localize`:@@role.developer:Developer`,
    tecnologias: ['Kotlin', 'Jetpack Compose', 'Firebase Auth', 'Cloud Firestore'],
    codigo: 'https://github.com/ManuelDuran95/Sistema_Inventario_UI'
  },
  {
    nombre: $localize`:@@marvel.name:Marvel Characters API`,
    contexto: $localize`:@@projects.test:Technical test`,
    estado: FINALIZADO,
    descripcion: $localize`:@@marvel.description:REST API that queries the public Marvel API to find characters by name, comic or series, with protected access and a log of each user's searches.`,
    destacados: [
      $localize`:@@marvel.h1:Sign-up and sign-in with JWT`,
      $localize`:@@marvel.h2:Different permissions for users and administrators`,
      $localize`:@@marvel.h3:Search audit log available only to administrators`
    ],
    reto: $localize`:@@marvel.challenge:Implementing authentication with Spring Security 6 by studying its official documentation.`,
    rol: $localize`:@@role.backend:Backend developer`,
    tecnologias: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'MySQL', 'Docker'],
    codigo: 'https://github.com/ManuelDuran95/MarvelAPI_pruebatecnica'
  },
  {
    nombre: $localize`:@@finance.name:Finance App`,
    contexto: EN_EQUIPO,
    estado: FINALIZADO,
    descripcion: $localize`:@@finance.description:Web app to keep track of money: record income and expenses, review them and see the balance.`,
    destacados: [
      $localize`:@@finance.h1:Income and expense records`,
      $localize`:@@finance.h2:Balance chart with Chart.js`,
      $localize`:@@finance.h3:Downloadable PDF report`
    ],
    reto: $localize`:@@finance.challenge:Generating the PDF report with pdfmake, including the balance chart and the transaction tables.`,
    rol: $localize`:@@role.frontend:Frontend developer`,
    tecnologias: ['Angular', 'TypeScript', 'Tailwind CSS', 'Chart.js', 'pdfmake'],
    codigo: 'https://github.com/ManuelDuran95/finanzas-app-frontend'
  }
];
