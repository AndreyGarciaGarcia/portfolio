export const profile = {
  name: "Andrey García",
  fullName: "Andrey García García",
  initials: "AG",
  photo: "andrey.jpg",
  role: "Desarrollador junior · Java y backend",
  location: "Madrid, España",
  email: "andreygg300@gmail.com",
  github: "https://github.com/AndreyGarciaGarcia",
  linkedin: "https://www.linkedin.com/in/andrey-garc%C3%ADa-garc%C3%ADa-8ba29b302/",
  cv: "CVAGG.pdf",
  available: true,
  tagline: "Construyendo soluciones digitales.",
  intro:
    "Soy Andrey, de Madrid. Acabo de terminar DAM en Teide IV y sigo metido en proyectos propios para no perder el ritmo. Busco mi primer trabajo como desarrollador Java o backend, y mientras tanto no paro de tocar APIs, apps de escritorio y alguna que otra cosa de cifrado.",
};

export const facts = [
  { label: "Formación", value: "DAM · Teide IV" },
  { label: "Idiomas", value: "Español nativo · Inglés B1" },
  { label: "Metodologías", value: "Scrum · Kanban · Waterfall" },
  { label: "Disponibilidad", value: "Inmediata · Jornada completa" },
];

export const experience = [
  {
    period: "MAR — MAY 2026",
    role: "Desarrollo web",
    company: "CDM FP",
    description:
      "Desarrollo y mantenimiento de la página web del centro educativo.",
    type: "WEB",
  },
  {
    period: "ABR — MAY 2025",
    role: "Técnico de soporte IT",
    company: "Kuiper",
    description:
      "Diagnóstico y reparación de equipos, resolviendo incidencias de hardware y software.",
    type: "SOPORTE",
  },
  {
    period: "ABR — JUN 2024",
    role: "Mantenimiento informático",
    company: "Centro González Cañadas",
    description:
      "Mantenimiento preventivo, gestión de registros y organización de datos junto al equipo técnico.",
    type: "SISTEMAS",
  },
];

export const education = [
  {
    year: "2024 — 2026",
    title: "Desarrollo de Aplicaciones Multiplataforma",
    level: "Técnico Superior · Teide IV",
    details: ["Java & POO", "Android", "Web", "APIs REST", "Bases de datos", "Git"],
  },
  {
    year: "2022 — 2024",
    title: "Sistemas Microinformáticos y Redes",
    level: "Técnico · Teide IV",
    details: ["Sistemas", "Redes", "Soporte IT"],
  },
];

export const certificates = [
  {
    title: "Ethical Hacker",
    issuer: "Cisco Networking Academy",
    date: "OCT 2026",
    file: "certificados/Cisco_Ethical_hacker.pdf",
  },
  {
    title: "Introducción a Ciberseguridad",
    issuer: "Cisco Networking Academy",
    date: "OCT 2026",
    file: "certificados/Cisco_Introduccion_ciberseguridad.pdf",
  },
  {
    title: "Inteligencia Artificial Avanzada",
    issuer: "Odilo",
    date: "OCT 2026",
    hours: "7,5 horas",
    file: "certificados/Odilo_Inteligencia_artificial_avanzada.pdf",
  },
  {
    title: "Prompt Engineering",
    issuer: "Odilo",
    date: "OCT 2026",
    hours: "7,5 horas",
    file: "certificados/Odilo_Prompt_engineering.pdf",
  },
  {
    title: "Microsoft Copilot",
    issuer: "Santander",
    date: "OCT 2024",
    hours: "8 horas · 2 módulos",
    file: "certificados/Santander_Copilot.pdf",
  },
];

export const skills = [
  {
    title: "Desarrollo",
    subtitle: "Lenguajes y fundamentos",
    items: [
      { name: "Java", note: "Uso habitual", level: 80 },
      { name: "JavaScript", note: "Uso habitual", level: 75 },
      { name: "Python", note: "Lo básico", level: 50 },
      { name: "PHP", note: "Lo básico", level: 45 },
      { name: "HTML", note: "Uso habitual", level: 85 },
      { name: "CSS", note: "Uso habitual", level: 80 },
    ],
  },
  {
    title: "Backend y datos",
    subtitle: "Servicios, lógica y persistencia",
    items: [
      { name: "POO", note: "Uso habitual", level: 78 },
      { name: "APIs REST", note: "Uso habitual", level: 72 },
      { name: "SQL", note: "Uso habitual", level: 70 },
      { name: "MySQL", note: "Uso habitual", level: 68 },
      { name: "Spring Boot", note: "Aprendiendo", level: 40 },
    ],
  },
  {
    title: "Herramientas",
    subtitle: "Entorno de trabajo diario",
    items: [
      { name: "Git", note: "Uso habitual", level: 75 },
      { name: "GitHub", note: "Uso habitual", level: 80 },
      { name: "IntelliJ IDEA", note: "Uso habitual", level: 80 },
      { name: "VS Code", note: "Uso habitual", level: 85 },
      { name: "XAMPP", note: "Lo básico", level: 60 },
    ],
  },
];

export const softSkills = [
  "Aprendizaje autónomo",
  "Trabajo en equipo",
  "Resolución de problemas",
  "Organización",
  "Atención al detalle",
  "Responsabilidad",
];

export const projects = [
  {
    name: "Laboratorio de cifrado",
    year: "2026",
    status: "Destacado",
    cover: "linear-gradient(135deg,#0a84ff,#bf5af2)",
    stack: ["React", "FastAPI", "Ruby", "Docker"],
    description:
      "Aplicación educativa para cifrar y descifrar con César, Vigenère y AES-GCM mostrando el proceso paso a paso. Proyecto políglota: React + Vite, API en Python, CLI en Ruby y todo orquestado con Docker.",
    link: "https://github.com/AndreyGarciaGarcia/Laboratorio-de-cifrado",
  },
  {
    name: "Gestor de usuarios",
    year: "2026",
    status: "Full-stack",
    cover: "linear-gradient(135deg,#30d158,#0a84ff)",
    stack: ["Node.js", "Express", "SQLite", "JavaScript"],
    description:
      "Aplicación full-stack para listar, crear, editar, eliminar y buscar usuarios por nombre o email, con API REST en Express y persistencia en SQLite.",
    link: "https://github.com/AndreyGarciaGarcia/gestor-de-usuarios",
  },
  {
    name: "Inventario de productos",
    year: "2026",
    status: "Full-stack",
    cover: "linear-gradient(135deg,#ff9f0a,#ffd60a)",
    stack: ["Node.js", "Express", "SQLite", "JavaScript"],
    description:
      "CRUD completo de productos con backend Node.js/Express, base de datos SQLite y frontend en HTML, CSS y JavaScript.",
    link: "https://github.com/AndreyGarciaGarcia/inventario-productos",
  },
  {
    name: "Gestor de tareas",
    year: "2026",
    status: "Java",
    cover: "linear-gradient(135deg,#5e5ce6,#ff375f)",
    stack: ["Java", "Swing", "MySQL", "JDBC"],
    description:
      "Aplicación de escritorio en Java con Swing para crear tareas con prioridad y fecha límite, marcarlas como completadas y llevar el seguimiento, con persistencia en MySQL y pruebas.",
    link: "https://github.com/AndreyGarciaGarcia/gestor-tareas",
  },
  {
    name: "Calculadora web",
    year: "2026",
    status: "Web",
    cover: "linear-gradient(135deg,#64d2ff,#5e5ce6)",
    stack: ["HTML", "CSS", "JavaScript"],
    description:
      "Calculadora adaptable a pantallas pequeñas con operaciones básicas, decimales, borrado, reinicio y control de división entre cero.",
    link: "https://github.com/AndreyGarciaGarcia/Calculadora",
  },
  {
    name: "Expanding card",
    year: "2026",
    status: "UI",
    cover: "linear-gradient(135deg,#ff375f,#ff9f0a)",
    stack: ["HTML", "CSS", "JavaScript"],
    description:
      "Tarjetas expandibles con animaciones suaves, hechas con HTML, CSS y JavaScript puros.",
    link: "https://github.com/AndreyGarciaGarcia/Expanding-card",
  },
  {
    name: "Página web CDM FP",
    year: "2026",
    status: "Entregado",
    cover: "linear-gradient(135deg,#0a84ff,#5bc8f5)",
    stack: ["HTML", "CSS", "JavaScript"],
    description:
      "Desarrollo y mantenimiento de la página web del centro educativo, con foco en claridad y mantenibilidad.",
    link: null,
  },
  {
    name: "MotorPress",
    year: "2026",
    status: "Full-stack",
    cover: "linear-gradient(135deg,#ff453a,#ff9f0a)",
    stack: ["PHP", "MySQL", "JavaScript", "CSS", "MVC"],
    description:
      "Revista digital de coches con catálogo, comparador, buscador, API REST y panel de administración propio.",
    link: null,
  },
  {
    name: "Agenda",
    year: "2026",
    status: "Full-stack",
    cover: "linear-gradient(135deg,#30d158,#5e5ce6)",
    stack: ["React", "Node.js", "Express", "SQLite", "Docker"],
    description:
      "Aplicación full-stack de calendario para organizar tareas y eventos, con categorías, recordatorios y búsqueda.",
    link: null,
  },
];

export const notes = [
  {
    title: "Buscar trabajo",
    body: "Apuntar a puestos junior de Java o backend en Madrid. Presencial o híbrido; remoto también me vale.",
    date: "Hoy",
    color: "#ffd60a",
  },
  {
    title: "Spring Boot",
    body: "Terminar la API de tareas con Spring Boot, dejarla documentada y subirla a GitHub.",
    date: "Esta semana",
    color: "#0a84ff",
  },
  {
    title: "Inglés",
    body: "Preparar el B2. Leyendo me defiendo bien; hablar y escuchar es lo que peor llevo.",
    date: "Este mes",
    color: "#30d158",
  },
  {
    title: "Antes de fin de año",
    body: "Tener tres proyectos con README claro y una demo que se pueda probar sin montar nada.",
    date: "2026",
    color: "#bf5af2",
  },
];

export const links = [
  { label: "GitHub", hint: "Código y proyectos", url: profile.github },
  { label: "LinkedIn", hint: "Perfil profesional", url: profile.linkedin },
  { label: "CV en PDF", hint: "Descargar currículum", url: profile.cv },
  { label: "Email", hint: profile.email, url: `mailto:${profile.email}` },
];

export const languages = [
  { name: "Español", level: "Nativo", pct: 100 },
  { name: "Inglés", level: "B1", pct: 55 },
];

export const conversation = [
  { from: "me", text: "Hola Andrey, ¿sigues buscando trabajo?", time: "10:02" },
  { from: "them", text: "Hola, sí. Disponibilidad inmediata.", time: "10:03" },
  { from: "me", text: "¿Qué tal andas con Java y Spring?", time: "10:03" },
  {
    from: "them",
    text: "Java lo llevo bien. Spring Boot lo estoy tocando ahora con un proyecto propio.",
    time: "10:04",
  },
  { from: "me", text: "Perfecto, ¿te escribo al correo?", time: "10:04" },
  { from: "them", text: "Claro, andreygg300@gmail.com. Respondo enseguida.", time: "10:05" },
];

export const topics = [
  "Oferta de trabajo",
  "Pregunta técnica",
  "Colaborar en algo",
  "Solo saludar",
];
