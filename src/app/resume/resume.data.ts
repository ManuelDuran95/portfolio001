export interface Experience {
  puesto: string;
  empresa: string;
  lugar: string;
  /** Primer día del mes, en formato aaaa-mm-dd */
  inicio: string;
  /** Sin valor: empleo actual */
  fin?: string;
  tareas: string[];
  tecnologias: string[];
}

export const EXPERIENCE: Experience[] = [
  {
    puesto: $localize`:@@serfinsa.role:Java Developer`,
    empresa: 'Serfinsa',
    lugar: $localize`:@@place.sanSalvadorHybrid:San Salvador, El Salvador · Hybrid`,
    inicio: '2026-09-01',
    tareas: [],
    tecnologias: ['Java']
  },
  {
    puesto: 'Cloud Support Engineer',
    empresa: 'TELUS Digital',
    lugar: $localize`:@@place.antiguo:Antiguo Cuscatlán, El Salvador · On-site`,
    inicio: '2024-08-01',
    fin: '2026-08-01',
    tareas: [
      $localize`:@@telus.t1:Provided technical support to Google Cloud Platform (GCP) customers, resolving incidents through cases and tickets.`,
      $localize`:@@telus.t2:Specialized in serverless services such as Cloud Run, Cloud Tasks, Cloud Workstations and App Engine.`,
      $localize`:@@telus.t3:Diagnosed and solved GCP infrastructure issues to keep customers running.`,
      $localize`:@@telus.t4:Collaborated with internal teams and guided customers in understanding and using GCP products.`
    ],
    tecnologias: ['Google Cloud', 'Cloud Run', 'App Engine', 'Bash']
  },
  {
    puesto: $localize`:@@latintop.role:Full Stack Developer`,
    empresa: 'Latin Top Jobs Group',
    lugar: $localize`:@@place.remote:El Salvador · Remote`,
    inicio: '2024-03-01',
    fin: '2025-02-01',
    tareas: [],
    tecnologias: []
  },
  {
    puesto: $localize`:@@role.software:Software Engineer`,
    empresa: $localize`:@@freelance:Freelance`,
    lugar: '',
    inicio: '2023-11-01',
    fin: '2024-01-01',
    tareas: [],
    tecnologias: ['Java']
  },
  {
    puesto: 'DevOps Engineer',
    empresa: 'SDSAL S.A. de C.V.',
    lugar: $localize`:@@place.sanSalvadorRemote:San Salvador, El Salvador · Remote`,
    inicio: '2023-03-01',
    fin: '2023-11-01',
    tareas: [
      $localize`:@@sdsal.t1:Managed AWS services to configure instances and infrastructure resources.`,
      $localize`:@@sdsal.t2:Set up monitoring for application and infrastructure performance.`,
      $localize`:@@sdsal.t3:Implemented cloud security practices and optimized cloud resources.`,
      $localize`:@@sdsal.t4:Automated the maintenance of instances and other resources.`,
      $localize`:@@sdsal.t5:Managed services for infrastructure resilience and high availability.`
    ],
    tecnologias: ['AWS', 'Bash']
  },
  {
    puesto: $localize`:@@lam.role:Angular Developer`,
    empresa: 'Latin American Mobile',
    lugar: $localize`:@@place.onsite:El Salvador · On-site`,
    inicio: '2022-02-01',
    fin: '2023-11-01',
    tareas: [
      $localize`:@@lam.t1:Developed responsive applications.`,
      $localize`:@@lam.t2:Built REST APIs with Java.`,
      $localize`:@@lam.t3:Administered Oracle databases and Apache Directory.`,
      $localize`:@@lam.t4:Fixed bugs to improve existing applications.`
    ],
    tecnologias: ['Angular', 'Java', 'Oracle', 'Apache Directory']
  },
  {
    puesto: $localize`:@@role.software:Software Engineer`,
    empresa: $localize`:@@soyapango.company:Municipality of Soyapango, Church Liaison Unit`,
    lugar: $localize`:@@place.soyapango:Soyapango, El Salvador · Hybrid`,
    inicio: '2021-10-01',
    fin: '2021-12-01',
    tareas: [
      $localize`:@@soyapango.t1:Analyzed, developed and deployed the system that tracks the aid delivered by the unit.`,
      $localize`:@@soyapango.t2:Managed the project with Jira.`
    ],
    tecnologias: ['Jira']
  }
];
