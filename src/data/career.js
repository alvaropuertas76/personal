// Trayectoria profesional. Fuente: el CV de Álvaro; Gekko, de esta misma web.
// Cada texto va en español (es) e inglés (en). Para añadir un puesto, copia un bloque.
const logo = (file) => `./assets/images/logos/${file}`;

export const JOBS = [
  {
    id: 'gekko', company: 'Gekko Technology', logo: logo('gekko_technology_brand_logo.jpeg'), from: '2025-07', to: null,
    role: { es: 'Core Engine IT Manager', en: 'Core Engine IT Manager' },
    sector: { es: 'Turismo · Gekko Group (Accor)', en: 'Travel · Gekko Group (Accor)' },
    summary: {
      es: 'Dirijo el equipo del motor de reservas: su rendimiento, su escalabilidad y su fiabilidad.',
      en: 'I lead the team behind the booking engine: its performance, scalability and reliability.',
    },
    points: {
      es: [
        'Liderar el equipo y asegurar entregas a tiempo, alineadas con las prioridades de negocio.',
        'Optimizar el middleware y los tiempos de respuesta de las API de búsqueda y reserva.',
        'Garantizar la tolerancia a fallos y la alta disponibilidad de un sistema distribuido.',
        'Mejorar el procesamiento de datos en tiempo real.',
        'Seguir los indicadores internos y resolver cuellos de botella de rendimiento.',
      ],
      en: [
        'Lead the team and ensure on-time delivery, aligned with business priorities.',
        'Optimize middleware and response times across the search and booking APIs.',
        'Ensure fault tolerance and high availability in a distributed system.',
        'Improve real-time data processing.',
        'Track internal KPIs and resolve performance bottlenecks.',
      ],
    },
    tech: ['AWS', 'Kubernetes', 'Microservices', 'Cloud Architecture'],
  },
  {
    id: 'knowmad', company: 'Knowmad Mood', logo: logo('knowmad_mood_logo.jpeg'), from: '2023-10', to: '2025-07',
    role: { es: 'Arquitecto de soluciones', en: 'Solution Architect' },
    sector: { es: 'Consultoría IT · Seguros', en: 'IT consulting · Insurance' },
    summary: {
      es: 'Arquitectura para tres clientes del sector asegurador.',
      en: 'Architecture for three clients in the insurance sector.',
    },
    projects: [
      {
        name: 'TIREA',
        text: {
          es: 'Modernización de sistemas heredados de seguros, con GitHub Copilot para acelerar el desarrollo y mejorar la calidad del código.',
          en: 'Modernization of legacy insurance systems, using GitHub Copilot to speed up development and improve code quality.',
        },
      },
      {
        name: 'Mapfre Malta',
        text: {
          es: 'Líder técnico y arquitecto en las oficinas del cliente. Análisis de la arquitectura actual (AS-IS) y diseño de la futura (TO-BE).',
          en: 'On-site technical lead and architect. Assessment of the current architecture (AS-IS) and design of the target one (TO-BE).',
        },
      },
      {
        name: 'Santa Lucía Seguros',
        text: {
          es: 'Gobierno de la arquitectura empresarial (TOGAF): patrones, estándares de desarrollo y gestión de la configuración de entornos.',
          en: 'Enterprise architecture governance (TOGAF): patterns, development standards and environment configuration management.',
        },
      },
    ],
    tech: ['Azure', 'Java 17', 'Spring Boot', 'Apache Camel', 'Red Hat Fuse', 'Kafka', 'OAuth2', 'ELK', 'Prometheus', 'Argo CD', 'API First'],
  },
  {
    id: 'smallworld', company: 'Small World Financial Services', logo: logo('small_world_financial_services_logo.jpeg'), from: '2021-09', to: '2023-10',
    role: { es: 'Arquitecto de soluciones', en: 'Solution Architect' },
    sector: { es: 'Servicios financieros · Londres', en: 'Financial services · London' },
    summary: {
      es: 'Gobierno de la arquitectura empresarial (TOGAF) y diseño de los servicios principales.',
      en: 'Enterprise architecture governance (TOGAF) and design of the core services.',
    },
    points: {
      es: [
        'Definir el modelo, los patrones y los estándares de desarrollo.',
        'Gestionar el sistema de integración continua y la metodología de despliegue y versionado.',
        'Dar soporte técnico y funcional experto y mantener la documentación de arquitectura.',
      ],
      en: [
        'Define the software development model, patterns and standards.',
        'Manage continuous integration and the deployment and versioning methodology.',
        'Provide expert technical and functional support and maintain the architecture documentation.',
      ],
    },
    tech: ['AWS', 'Kubernetes', 'Docker', 'Java 17', 'Spring Boot', 'GraphQL', 'Kafka', 'Redis', 'PostgreSQL', 'MongoDB', 'DynamoDB', 'Argo CD', 'Instana'],
  },
  {
    id: 'bancamarch', company: 'Banca March', logo: logo('banca_march_logo.jpeg'), from: '2020-03', to: '2021-09',
    role: { es: 'Analista funcional', en: 'Functional Analyst' },
    sector: { es: 'Banca · Palma de Mallorca', en: 'Banking · Palma de Mallorca' },
    summary: {
      es: 'Proyecto Wealth: análisis, definición y diseño de nuevas funcionalidades sobre las comisiones de custodia, en la tecnología propia del banco.',
      en: 'Wealth project: analysis, definition and design of new custody-commission features on the bank’s own technology.',
    },
    tech: ['COBOL', 'CICS', 'DB2'],
  },
  {
    id: 'barcelo-2017', company: 'Barceló Viajes (Ávoris)', logo: logo('avoris.jpeg'), from: '2017-01', to: '2020-03',
    role: { es: 'Jefe de arquitectura', en: 'Head of Architecture' },
    sector: { es: 'Turismo · Palma de Mallorca', en: 'Travel · Palma de Mallorca' },
    summary: {
      es: 'Arquitectura e integración continua de más de 200 repositorios y 3 millones de líneas de código, con el paso a la nube en marcha.',
      en: 'Architecture and continuous integration for over 200 repositories and 3 million lines of code, during the move to the cloud.',
    },
    points: {
      es: [
        'Gobierno de la arquitectura empresarial (TOGAF) en las capas de presentación, servicios y datos.',
        'Microservicios transversales: autenticación, configuración, logs y trazas.',
        'Interfaces de los motores de integración y del modelo de producto.',
        'Despliegues en entornos propios y en la nube, en más de 200 servidores de aplicaciones.',
      ],
      en: [
        'Enterprise architecture governance (TOGAF) across the front, service and data layers.',
        'Cross-cutting microservices: authentication, configuration, logging and tracing.',
        'Interfaces for the integration engines and the product model.',
        'Deployments on premises and in the cloud, across more than 200 application servers.',
      ],
    },
    tech: ['AWS', 'OpenShift 4', 'Java 8', 'Spring Boot', 'GraphQL', 'Kafka', 'Redis', 'PostgreSQL', 'MongoDB', 'Jenkins', 'SonarQube', 'Cucumber'],
  },
  {
    id: 'hotelbeds', company: 'Hotelbeds', logo: logo('hotelbeds_group_logo.jpeg'), from: '2016-06', to: '2017-01',
    role: { es: 'Arquitecto de soluciones', en: 'Solution Architect' },
    sector: { es: 'Turismo · Palma de Mallorca', en: 'Travel · Palma de Mallorca' },
    summary: {
      es: 'Responsable del motor de integración hotelera (Caronte) y del sistema de control financiero (gestión de tesorería y de divisas).',
      en: 'In charge of the hotel integration engine (Caronte) and the financial control system (cash and FX management).',
    },
  },
  {
    id: 'barcelo-2014', company: 'Barceló Viajes (Ávoris)', logo: logo('avoris.jpeg'), from: '2014-04', to: '2016-06',
    role: { es: 'Jefe de arquitectura', en: 'Head of Architecture' },
    sector: { es: 'Turismo · Palma de Mallorca', en: 'Travel · Palma de Mallorca' },
    summary: {
      es: 'Primera etapa en la compañía: gobierno de la arquitectura (TOGAF), estándares de desarrollo e integración continua, en entornos propios.',
      en: 'First period at the company: architecture governance (TOGAF), development standards and continuous integration, on premises.',
    },
    tech: ['Jira', 'Bitbucket', 'SonarQube', 'Bamboo', 'Artifactory', 'API Gateway'],
  },
];

export const EARLIER_JOBS = [
  { company: 'Brújula Tecnologías de la Información', from: '2012-10', to: '2014-04', role: { es: 'Jefe de proyecto y de arquitectura', en: 'Project Manager and Head of Architecture' }, detail: { es: 'Turismo · Palma de Mallorca', en: 'Travel · Palma de Mallorca' } },
  { company: 'Avalon Tecnologías de la Información', from: '2011-03', to: '2012-07', role: { es: 'Responsable de desarrollo', en: 'IT Development Manager' }, detail: { es: 'Gobierno de Cantabria · Santander', en: 'Government of Cantabria · Santander' } },
  { company: 'CIC Consulting Informático', from: '2008-12', to: '2011-03', role: { es: 'Jefe de proyecto', en: 'Project Manager' }, detail: { es: 'Gobierno de Cantabria, British Telecom y E.ON · Santander', en: 'Government of Cantabria, British Telecom and E.ON · Santander' } },
  { company: 'Atos Origin', from: '2005-07', to: '2008-12', role: { es: 'Analista y jefe de proyecto', en: 'Analyst and Project Manager' }, detail: { es: 'Gobierno de Cantabria, Telefónica, Vodafone y Endesa · Santander', en: 'Government of Cantabria, Telefónica, Vodafone and Endesa · Santander' } },
  { company: 'Globalia', from: '2001-10', to: '2005-07', role: { es: 'Analista y jefe de proyecto', en: 'Analyst and Project Manager' }, detail: { es: 'Turismo y aeronáutica · Madrid', en: 'Travel and aviation · Madrid' } },
  { company: 'INSA (IBM Global Services)', from: '2000-09', to: '2001-10', role: { es: 'Profesor y desarrollador sénior', en: 'Teacher and Senior Developer' }, detail: { es: 'Servicios IT · Madrid', en: 'IT services · Madrid' } },
  { company: 'Teficar', from: '1999-07', to: '2000-06', role: { es: 'Desarrollador', en: 'Developer' }, detail: { es: 'Servicios IT · Santander', en: 'IT services · Santander' } },
];

export const SKILLS = [
  { name: { es: 'Arquitectura', en: 'Architecture' }, items: ['TOGAF', 'Microservices', 'API First', 'SOLID', 'Design Patterns', 'UML'] },
  { name: { es: 'Desarrollo', en: 'Development' }, items: ['Java', 'Spring Boot', 'REST', 'GraphQL', 'Apache Camel', 'GitHub Copilot'] },
  { name: { es: 'Nube y despliegue', en: 'Cloud and delivery' }, items: ['AWS', 'Azure', 'Kubernetes', 'OpenShift', 'Docker', 'Argo CD', 'Jenkins'] },
  { name: { es: 'Datos y mensajería', en: 'Data and messaging' }, items: ['PostgreSQL', 'Oracle', 'MongoDB', 'DynamoDB', 'Redis', 'Kafka'] },
  { name: { es: 'Calidad y observabilidad', en: 'Quality and observability' }, items: ['SonarQube', 'JUnit 5', 'Cucumber', 'ELK', 'Prometheus', 'Grafana', 'Instana'] },
  { name: { es: 'Gestión', en: 'Management' }, items: ['Scrum', 'Kanban', 'ITIL v4', { es: 'Equipos de más de 20 personas', en: 'Teams of more than 20 people' }] },
];

export const CERTIFICATIONS = [
  { date: '2025-05', name: 'GitHub Copilot for Developers', by: 'Dexs' },
  { date: '2025-05', name: 'Agile Practitioner', by: 'Dexs' },
  { date: '2025-02', name: 'ITIL Foundation v4', by: 'PeopleCert' },
  { date: '2025-02', name: 'Snowflake Data Platform', by: 'Dexs' },
  { date: '2024-12', name: 'AWS Cloud Practitioner Essentials', by: 'Dexs' },
  { date: '2024-11', name: 'Asynchronous Architectures (Kafka, RabbitMQ, AWS SQS, Azure QS, Red Hat Fuse)', by: 'Dexs' },
  { date: '2024-10', name: 'Secure Web Programming', by: 'Dexs' },
  { date: '2024-01', name: 'NoSQL Databases (MongoDB, Cassandra, Couchbase)', by: 'Dexs' },
  { date: '2023-11', name: 'Serverless Architectures with Java', by: 'Dexs' },
];

export const EDUCATION = [
  { date: '2000-06', name: { es: 'Técnico superior en informática, primero con honores', en: 'Computer Engineering Associate Degree, first with honors' }, by: 'CEDEFOR' },
  { date: '1998-06', name: { es: 'Geografía, especialidad en Geografía Física', en: 'Geography, specialty in Physical Geography' }, by: 'Universidad de Cantabria' },
];

export const LANGUAGES = [
  { name: { es: 'Español', en: 'Spanish' }, level: { es: 'Lengua materna', en: 'Native' } },
  { name: { es: 'Inglés', en: 'English' }, level: { es: 'B2', en: 'B2' } },
];

export const WRITING = {
  es: 'He escrito en las revistas Planeta Running y Trail Run sobre el maratón de Boston, el del lago Baikal y el ultramaratón de Rovaniemi. El maratón de Zúrich me invitó como periodista.',
  en: 'I have written for the magazines Planeta Running and Trail Run about the Boston marathon, the Lake Baikal marathon and the Rovaniemi ultramarathon. The Zurich marathon invited me as a journalist.',
};
