import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import {
    ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin,
    Code2, Database, Globe, GraduationCap, BriefcaseBusiness, FolderGit2, Award
} from "lucide-react";

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
};

function Reveal({ children, delay = 0, className = "" }) {
    return (
        <motion.div
            className={className}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
        >
            {children}
        </motion.div>
    );
}

const skills = [
    { icon: Code2, title: "Desarrollo", items: ["Java", "JavaScript", "Python", "PHP", "HTML", "CSS", "SQL"] },
    { icon: Database, title: "Backend & datos", items: ["POO", "APIs REST", "MVC", "MySQL", "SQLite", "JDBC", "Express", "JUnit", "Spring · en formación"] },
    { icon: Globe, title: "Herramientas", items: ["Git", "GitHub", "GitHub Actions", "Docker", "Vite", "XAMPP", "IntelliJ IDEA", "VS Code", "Render"] }
];

const experience = [
    { period: "MAR — MAY 2026", role: "Desarrollo web", company: "CDM FP", description: "Desarrollo y mantenimiento de la página web del centro educativo.", type: "WEB" },
    { period: "ABR — MAY 2025", role: "Técnico de soporte IT", company: "Kuiper", description: "Diagnóstico y reparación de equipos, resolviendo incidencias de hardware y software.", type: "SOPORTE" },
    { period: "ABR — JUN 2024", role: "Mantenimiento informático", company: "Centro González Cañadas", description: "Mantenimiento preventivo, gestión de registros y organización de datos junto al equipo técnico.", type: "SISTEMAS" }
];

const education = [
    { year: "2024 — 2026", title: "Desarrollo de Aplicaciones Multiplataforma", level: "Técnico Superior · Teide IV", details: ["Java & POO", "Android", "Web", "APIs REST", "Bases de datos", "Git"] },
    { year: "2022 — 2024", title: "Sistemas Microinformáticos y Redes", level: "Técnico · Teide IV", details: ["Sistemas", "Redes", "Soporte IT"] }
];

const certificates = [
    { title: "Ethical Hacker", issuer: "Cisco Networking Academy", date: "OCT 2026", file: "certificados/Cisco_Ethical_hacker.pdf" },
    { title: "Introducción a Ciberseguridad", issuer: "Cisco Networking Academy", date: "OCT 2026", file: "certificados/Cisco_Introduccion_ciberseguridad.pdf" },
    { title: "Inteligencia Artificial Avanzada", issuer: "Odilo", date: "OCT 2026", hours: "7,5 horas", file: "certificados/Odilo_Inteligencia_artificial_avanzada.pdf" },
    { title: "Prompt Engineering", issuer: "Odilo", date: "OCT 2026", hours: "7,5 horas", file: "certificados/Odilo_Prompt_engineering.pdf" },
    { title: "Microsoft Copilot", issuer: "Santander", date: "OCT 2024", hours: "8 horas · 2 módulos", file: "certificados/Santander_Copilot.pdf" }
];

const projects = [
    { title: "MotorPress", description: "Revista digital de coches con catalogo, comparador, buscador, API REST y panel de administracion propio.", stack: ["PHP", "MySQL", "JavaScript", "CSS", "MVC"], github: "https://github.com/AndreyGarciaGarcia/revista-coches", type: "Full-stack" },
    { title: "Inventario de productos", description: "Aplicación full-stack para gestionar productos con CRUD completo, API REST y base de datos SQLite.", stack: ["Node.js", "Express", "SQLite", "JavaScript", "HTML", "CSS"], github: "https://github.com/AndreyGarciaGarcia/inventario-productos", demo: "https://inventario-productos-43xh.onrender.com/", type: "Full-stack" },
    { title: "Gestor de usuarios", description: "Panel de administración para gestionar usuarios con búsqueda, edición y persistencia en base de datos.", stack: ["Node.js", "Express", "SQLite", "JavaScript", "HTML", "CSS"], github: "https://github.com/AndreyGarciaGarcia/gestor-de-usuarios", demo: "https://gestor-usuarios.onrender.com", type: "Full-stack" },
    { title: "Portfolio personal", description: "Portfolio web para presentar mi perfil, experiencia, formación y proyectos como desarrollador.", stack: ["React", "Vite", "Framer Motion", "CSS"], github: "https://github.com/AndreyGarciaGarcia/portfolio", demo: "https://andreygarciagarcia.github.io/portfolio/", type: "Frontend" },
    { title: "Calculadora web", description: "Calculadora sencilla con operaciones basicas, interfaz limpia y manejo de errores como division entre cero.", stack: ["HTML", "CSS", "JavaScript"], github: "https://github.com/AndreyGarciaGarcia/Calculadora", demo: "https://andreygarciagarcia.github.io/Calculadora/", type: "Frontend" },
    { title: "Expanding Card", description: "Galería de tarjetas expandibles donde solo un panel se despliega a la vez, con transiciones suaves y diseño adaptable a móvil.", stack: ["HTML", "CSS", "JavaScript"], github: "https://github.com/AndreyGarciaGarcia/Expanding-card", demo: "https://andreygarciagarcia.github.io/Expanding-card/", type: "Frontend" },
    { title: "Laboratorio de cifrado", description: "Aplicación educativa para cifrar y descifrar mensajes con César, Vigenère y AES-GCM, mostrando el proceso paso a paso.", stack: ["React", "Python", "FastAPI", "Ruby", "Docker"], github: "https://github.com/AndreyGarciaGarcia/Laboratorio-de-cifrado", type: "Full-stack" },
    { title: "Gestor de tareas", description: "Aplicación de escritorio para crear, organizar y seguir tareas, con persistencia en MySQL y pruebas con JUnit.", stack: ["Java", "Swing", "MySQL", "JDBC", "JUnit 4"], github: "https://github.com/AndreyGarciaGarcia/gestor-tareas", type: "Desktop" },
    { title: "Agenda", description: "Aplicación full-stack de calendario para organizar tareas y eventos, con categorías, recordatorios y búsqueda.", stack: ["React", "Node.js", "Express", "SQLite", "Docker"], github: "", type: "Full-stack" }
];

function Header() {
    return (
        <header className="nav">
            <a className="brand" href="#home">
                <span className="brand-mark">AG</span>
                <span>Andrey García</span>
            </a>
            <nav>
                <a href="#about">Sobre mí</a>
                <a href="#experience">Experiencia</a>
                <a href="#projects">Proyectos</a>
                <a href="#skills">Tecnologías</a>
                <a href="#contact" className="nav-contact">Contactar</a>
            </nav>
        </header>
    );
}

function Hero() {
    const { scrollYProgress } = useScroll();
    const rotateXScroll = useTransform(scrollYProgress, [0, 0.3], [10, 0]);
    const scaleScroll = useTransform(scrollYProgress, [0, 0.3], [0.9, 1]);
    const yScroll = useTransform(scrollYProgress, [0, 0.3], [50, 0]);
    const opacityScroll = useTransform(scrollYProgress, [0, 0.2, 0.3], [0.5, 1, 1]);

    const ref = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const mouseXSpring = useSpring(x, { stiffness: 100, damping: 30 });
    const mouseYSpring = useSpring(y, { stiffness: 100, damping: 30 });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["20deg", "-20deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-20deg", "20deg"]);

    const handleMouseMove = (e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    const handleMouseLeave = () => { x.set(0); y.set(0); };

    return (
        <section className="hero section-wrap" id="home">
            <div className="hero-grid">
                <div className="hero-copy">
                    <motion.div className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
                        <span className="status-dot" /> DISPONIBLE
                    </motion.div>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.8 }}>
                        Construyendo<br /><span>soluciones digitales.</span>
                    </motion.h1>
                    <motion.p className="hero-description" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }}>
                        Soy Andrey, desarrollador junior con formación en DAM. Me interesa el backend, Java y crear aplicaciones útiles, cuidando también la experiencia de quien las utiliza.
                    </motion.p>
                    <motion.div className="hero-buttons" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }}>
                        <a href="#experience" className="button button-primary">Explorar perfil</a>
                        <a href="mailto:andreygg300@gmail.com" className="button button-secondary">Contactar</a>
                    </motion.div>
                </div>

                <div className="hero-visual-wrapper">
                    <motion.div
                        ref={ref}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                        className="hero-visual-3d"
                        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <motion.div style={{ rotateX: rotateXScroll, scale: scaleScroll, y: yScroll, opacity: opacityScroll, width: "100%", height: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}>
                            <div className="cube-wrapper">
                                <div className="cube">
                                    <div className="cube-face front"></div>
                                    <div className="cube-face back"></div>
                                    <div className="cube-face right"></div>
                                    <div className="cube-face left"></div>
                                    <div className="cube-face top"></div>
                                    <div className="cube-face bottom"></div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

function About() {
    return (
        <section className="section-wrap section" id="about">
            <Reveal>
                <div className="section-heading">
                    <span className="section-number">01</span>
                    <h2>Una base técnica.<br /><span>Curiosidad constante.</span></h2>
                </div>
            </Reveal>
            <div className="about-layout">
                <Reveal className="about-text">
                    <p className="about-lead">Mi recorrido combina desarrollo de aplicaciones, desarrollo web y experiencia práctica en sistemas y soporte técnico.</p>
                    <p>Ahora estoy reforzando mis conocimientos de backend mediante aprendizaje continuo y proyectos personales. Me gusta entender cómo funcionan las cosas, resolver problemas con criterio y mejorar paso a paso.</p>
                </Reveal>
                <Reveal delay={0.2} className="about-facts">
                    <div className="fact-row"><span>Formación</span> <strong>Desarrollo de Aplicaciones Multiplataforma</strong></div>
                    <div className="fact-row"><span>Idiomas</span> <strong>Español nativo · Inglés B1</strong></div>
                    <div className="fact-row"><span>Metodologías</span> <strong>Scrum · Kanban · Waterfall</strong></div>
                </Reveal>
            </div>
        </section>
    );
}

function Experience() {
    return (
        <section className="section-wrap section" id="experience">
            <Reveal>
                <div className="section-heading">
                    <span className="section-number">02</span>
                    <h2>Experiencia <span>que suma.</span></h2>
                </div>
            </Reveal>
            <div className="timeline">
                {experience.map((item, index) => (
                    <Reveal key={item.company} delay={index * 0.1}>
                        <article className="experience-card">
                            <div className="experience-date">{item.period}</div>
                            <div className="experience-content">
                                <h3>{item.role}</h3>
                                <p className="company">{item.company}</p>
                                <p className="experience-description">{item.description}</p>
                            </div>
                        </article>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}

function ProjectCard({ project }) {
    const ref = useRef(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        setMousePosition({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    return (
        <article
            ref={ref}
            onMouseMove={handleMouseMove}
            className="project-card"
            style={{
                "--mouse-x": `${mousePosition.x}px`,
                "--mouse-y": `${mousePosition.y}px`,
            }}
        >
            <div className="project-top">
                <div className="project-icon"><FolderGit2 size={24} /></div>
                <span className="project-type">{project.type}</span>
            </div>
            <h3>{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <div className="project-stack">
                {project.stack.map((tech) => <span key={tech}>{tech}</span>)}
            </div>
            <div className="project-links">
                {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link">
                        <Globe size={16} /> Demo <ArrowUpRight size={14} />
                    </a>
                )}
                {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                        <Github size={16} /> GitHub <ArrowUpRight size={14} />
                    </a>
                )}
            </div>
        </article>
    );
}

function Projects() {
    const [emblaRef] = useEmblaCarousel(
        { loop: true, align: 'start', skipSnaps: false, dragFree: false },
        [Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: true })]
    );

    return (
        <section className="section-wrap section" id="projects">
            <Reveal>
                <div className="section-heading">
                    <span className="section-number">03</span>
                    <h2>Proyectos <span>destacados.</span></h2>
                </div>
            </Reveal>

            <div className="embla" ref={emblaRef}>
                <div className="embla__container">
                    {projects.map((project) => (
                        <div className="embla__slide" key={project.title}>
                            <ProjectCard project={project} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Skills() {
    return (
        <section className="section-wrap section" id="skills">
            <Reveal>
                <div className="section-heading">
                    <span className="section-number">04</span>
                    <h2>Mi stack <span>tecnológico.</span></h2>
                </div>
            </Reveal>
            <div className="skills-grid">
                {skills.map((group, index) => {
                    const Icon = group.icon;
                    return (
                        <Reveal key={group.title} delay={index * 0.1}>
                            <article className="skill-card">
                                <div className="skill-icon"><Icon size={24} /></div>
                                <h3>{group.title}</h3>
                                <div className="skill-list">
                                    {group.items.map((skill) => <span key={skill}>{skill}</span>)}
                                </div>
                            </article>
                        </Reveal>
                    );
                })}
            </div>
        </section>
    );
}

function Education() {
    return (
        <section className="section-wrap section" id="education">
            <Reveal>
                <div className="section-heading">
                    <span className="section-number">05</span>
                    <h2>Formación <span>académica.</span></h2>
                </div>
            </Reveal>
            <div className="education-grid">
                {education.map((item, index) => (
                    <Reveal key={item.title} delay={index * 0.1}>
                        <article className="education-card">
                            <div className="education-top"> <GraduationCap size={20} /> <span>{item.year}</span></div>

                            <h3>{item.title}</h3>
                            <p className="company">{item.level}</p>
                            <div className="education-tags">
                                {item.details.map((tag) => <span key={tag}>{tag}</span>)}
                            </div>
                        </article>
                    </Reveal>
                ))}
            </div>
            <Reveal>
                <div className="soft-skills">
                    <span className="section-number">Soft Skills</span>
                    <div>
                        {["Aprendizaje autónomo", "Trabajo en equipo", "Resolución de problemas", "Organización", "Atención al detalle", "Responsabilidad"].map((item) => (
                            <span className="soft-tag" key={item}>{item}</span>
                        ))}
                    </div>
                </div>
            </Reveal>
        </section>
    );
}

function Certificates() {
    return (
        <section className="section-wrap section" id="certificates">
            <Reveal>
                <div className="section-heading">
                    <span className="section-number">06</span>
                    <h2>Certificaciones <span>extra.</span></h2>
                </div>
            </Reveal>
            <div className="certificates-grid">
                {certificates.map((cert, index) => (
                    <Reveal key={cert.title} delay={index * 0.08}>
                        <article className="certificate-card">
                            <div className="certificate-top">
                                <div className="certificate-icon"><Award size={20} /></div>
                                <span className="certificate-date">{cert.date}</span>
                            </div>
                            <h3>{cert.title}</h3>
                            <p className="certificate-issuer">{cert.issuer}</p>
                            {cert.hours && <p className="certificate-hours">{cert.hours}</p>}
                            <a href={cert.file} target="_blank" rel="noopener noreferrer" className="project-link" style={{ marginTop: "1rem" }}>
                                Ver certificado <ArrowUpRight size={14} />
                            </a>
                        </article>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}

function Contact() {
    return (
        <section className="section-wrap section" id="contact">
            <Reveal>
                <div className="contact-card">
                    <div className="contact-content">
                        <span className="section-number">07 / Contacto</span>
                        <h2>¿Construimos<br /><span>algo interesante?</span></h2>
                        <p className="contact-copy">
                            Estoy abierto a oportunidades junior donde pueda aportar, aprender y crecer como desarrollador.
                        </p>
                        <a href="mailto:andreygg300@gmail.com" className="button button-primary">
                            Hablemos <ArrowUpRight size={17} />
                        </a>
                    </div>
                    <div className="contact-links">
                        <a href="https://mail.google.com/mail/?view=cm&fs=1&to=andreygg300@gmail.com" target="_blank" rel="noopener noreferrer"><span><Mail size={18} /> Email</span> <ArrowUpRight size={16} /></a>
                        <a href="https://github.com/AndreyGarciaGarcia" target="_blank" rel="noopener noreferrer"><span><Github size={18} /> GitHub</span> <ArrowUpRight size={16} /></a>
                        <a href="https://www.linkedin.com/in/andrey-garc%C3%ADa-garc%C3%ADa-8ba29b302/" target="_blank" rel="noopener noreferrer"><span><Linkedin size={18} /> LinkedIn</span> <ArrowUpRight size={16} /></a>
                        <a href="CVAGG.pdf" target="_blank" rel="noreferrer"><span><BriefcaseBusiness size={18} /> Descargar CV</span> <ArrowUpRight size={16} /></a>
                    </div>
                </div>
            </Reveal>
        </section>
    );
}

function Footer() {
    return (
        <footer className="section-wrap footer">
            <span>© {new Date().getFullYear()} Andrey García García</span>
            <span>Diseñado y desarrollado con React</span>
            <a href="#home">Volver arriba ↑</a>
        </footer>
    );
}

export default function App() {
    return (
        <div className="app-shell">
            <a href="#home" className="skip-link">Saltar al contenido</a>
            <div className="background-grid" aria-hidden="true" />
            <Header />
            <main>
                <Hero />
                <About />
                <Experience />
                <Projects />
                <Skills />
                <Education />
                <Certificates />
                <Contact />
            </main>
            <Footer />
        </div>
    );
}