import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar, GraduationCap, ChevronRight, ChevronLeft, ChevronUp, Code2,
  Sun, Moon, CloudSun, Cloud, CloudRain, CloudSnow, CloudLightning,
} from "lucide-react";
import { profile, experience, education, certificates, projects } from "./data.js";
import {
  CalendarIcon, SettingsIcon, WeatherIcon, FilesIcon, MusicIcon,
  ProjectsIcon, SafariIcon, MessagesIcon, ContactIcon, NotesIcon,
} from "./appIcons.jsx";
import {
  CalendarApp, SettingsApp, WeatherApp, FilesApp, MusicApp,
  ProjectsApp, SafariApp, MessagesApp, ContactApp, NotesApp,
} from "./apps.jsx";

/* ---------- definición de las 10 apps ---------- */
const APPS = [
  { id: "calendar", label: "Experiencia", icon: CalendarIcon, color: "#ff453a", Component: CalendarApp, subtitle: "Prácticas y trabajos" },
  { id: "settings", label: "Perfil", icon: SettingsIcon, color: "#8e8e93", Component: SettingsApp, subtitle: "Sobre mí, datos y CV" },
  { id: "weather", label: "Disponible", icon: WeatherIcon, color: "#0a84ff", Component: WeatherApp, subtitle: "Situación y disponibilidad" },
  { id: "files", label: "Formación", icon: FilesIcon, color: "#5e5ce6", Component: FilesApp, subtitle: "Titulaciones" },
  { id: "music", label: "Tecnologías", icon: MusicIcon, color: "#ff375f", Component: MusicApp, subtitle: "Lenguajes y herramientas" },
  { id: "projects", label: "Proyectos", icon: ProjectsIcon, color: "#0a84ff", Component: ProjectsApp, subtitle: "Cosas que he hecho" },
  { id: "safari", label: "Enlaces", icon: SafariIcon, color: "#1ec8f5", Component: SafariApp, subtitle: "GitHub, LinkedIn y CV" },
  { id: "messages", label: "Mensajes", icon: MessagesIcon, color: "#30d158", Component: MessagesApp, subtitle: "Escríbeme" },
  { id: "contact", label: "Contacto", icon: ContactIcon, color: "#30d158", Component: ContactApp, subtitle: "Datos de contacto" },
  { id: "notes", label: "Notas", icon: NotesIcon, color: "#ffd60a", Component: NotesApp, subtitle: "Lo que tengo entre manos" },
];

const DOCK = ["contact", "projects", "safari", "messages"];
const DAYS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const EASE = [0.22, 1, 0.36, 1];

/* ---------- animaciones ---------- */
const homeVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.03, delayChildren: 0.04 } },
  exit: { opacity: 0, scale: 1.03, transition: { duration: 0.26, ease: EASE } },
};
const pop = {
  hidden: { opacity: 0, y: 12, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 380, damping: 26 } },
};

/* ---------- reloj ---------- */
function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 5000);
    return () => clearInterval(t);
  }, []);
  return now;
}
const pad = (n) => String(n).padStart(2, "0");

/* ---------- iconos de la barra de estado ---------- */
function StatusIcons() {
  return (
    <div className="status-right">
      <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor" aria-hidden="true">
        <rect x="0" y="8" width="3" height="4" rx="1" />
        <rect x="4.6" y="6" width="3" height="6" rx="1" />
        <rect x="9.2" y="3.5" width="3" height="8.5" rx="1" />
        <rect x="13.8" y="1" width="3" height="11" rx="1" />
      </svg>
      <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
        <path d="M1.5 4.2 C5.2 1.1 10.8 1.1 14.5 4.2" />
        <path d="M4 6.9 C6.3 4.9 9.7 4.9 12 6.9" />
        <circle cx="8" cy="10" r="1.1" fill="currentColor" stroke="none" />
      </svg>
      <svg width="27" height="13" viewBox="0 0 27 13" fill="none" aria-hidden="true">
        <rect x="0.7" y="0.7" width="22" height="11.6" rx="3.5" stroke="currentColor" strokeOpacity=".45" strokeWidth="1.2" />
        <rect x="2.4" y="2.4" width="17.5" height="8.2" rx="2" fill="currentColor" />
        <path d="M24.4 4.6 V8.4 C25.4 8 25.9 7.1 25.9 6.5 C25.9 5.9 25.4 5 24.4 4.6 Z" fill="currentColor" fillOpacity=".5" />
      </svg>
    </div>
  );
}

/* ---------- pantalla de carga ---------- */
function Loading({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1900);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      className="loading"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: EASE }}
    >
      <motion.h1
        className="loading-title"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE }}
      >
        Hola.
      </motion.h1>
      <motion.p
        className="loading-sub"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25, duration: 0.5 }}
      >
        Portfolio de Andrey García
      </motion.p>
      <div className="loading-bar"><span /></div>
    </motion.div>
  );
}

/* ---------- Dynamic Island ---------- */
function Island() {
  return (
    <div className="island" aria-hidden="true">
      <span className="island-cam" />
    </div>
  );
}

/* ---------- barra de estado ---------- */
function StatusBar({ now }) {
  return (
    <div className="status-bar" aria-hidden="true">
      <span className="status-time">{pad(now.getHours())}:{pad(now.getMinutes())}</span>
      <StatusIcons />
    </div>
  );
}

/* ---------- pantalla de bloqueo ---------- */
function LockScreen({ now, onUnlock }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Enter" || e.key === " " || e.key === "ArrowUp") {
        e.preventDefault();
        onUnlock();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onUnlock]);

  const dayName = DAYS[now.getDay()];
  const dateLabel = `${dayName.charAt(0).toUpperCase()}${dayName.slice(1)}, ${now.getDate()} de ${MONTHS[now.getMonth()]}`;

  return (
    <motion.div
      className="lock"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ y: -120, opacity: 0, transition: { duration: 0.42, ease: EASE } }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      <motion.div
        className="lock-drag"
        drag="y"
        dragConstraints={{ top: -340, bottom: 0 }}
        dragElastic={0.24}
        dragSnapToOrigin
        dragMomentum={false}
        style={{ touchAction: "none" }}
        onDragEnd={(_, info) => {
          if (info.offset.y < -90 || info.velocity.y < -450) onUnlock();
        }}
      >
        <div className="lock-top">
          <svg className="lock-glyph" width="18" height="22" viewBox="0 0 18 22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="2.5" y="9.5" width="13" height="10" rx="3" />
            <path d="M5.5 9.5V6.8a3.5 3.5 0 0 1 7 0v2.7" />
          </svg>
          <div className="lock-date">{dateLabel}</div>
          <div className="lock-time">{pad(now.getHours())}:{pad(now.getMinutes())}</div>
        </div>

        <button type="button" className="lock-slide" onClick={onUnlock} aria-label="Deslizar para abrir">
          <ChevronUp size={16} className="lock-chev" />
          <span className="lock-slide-text">Desliza para abrir</span>
        </button>
      </motion.div>
    </motion.div>
  );
}

/* ---------- icono de app ---------- */
function AppIcon({ app, onOpen, dock = false }) {
  const Icon = app.icon;
  return (
    <motion.button
      type="button"
      className={`app-icon ${dock ? "in-dock" : ""}`}
      variants={pop}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 420, damping: 26 }}
      onClick={() => onOpen(app.id)}
      aria-label={`Abrir ${app.label}`}
    >
      <span className="icon-tile svg-tile">
        <Icon />
      </span>
      {!dock && <span className="icon-label">{app.label}</span>}
    </motion.button>
  );
}

/* ---------- tiempo de Madrid (Open-Meteo) ---------- */
const WEATHER_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=40.4168&longitude=-3.7038" +
  "&current=temperature_2m,weather_code,is_day" +
  "&daily=temperature_2m_max,temperature_2m_min" +
  "&timezone=Europe%2FMadrid&forecast_days=1";

function weatherLook(code) {
  if (code === 0) return { label: "Despejado", icon: "sun" };
  if (code === 1) return { label: "Mayormente despejado", icon: "sun" };
  if (code === 2) return { label: "Parcialmente nublado", icon: "partly" };
  if (code === 45 || code === 48) return { label: "Niebla", icon: "cloud" };
  if (code === 3) return { label: "Nublado", icon: "cloud" };
  if ((code >= 51 && code <= 57) || (code >= 61 && code <= 67) || (code >= 80 && code <= 82)) {
    return { label: code <= 57 ? "Llovizna" : "Lluvia", icon: "rain" };
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return { label: "Nieve", icon: "snow" };
  if (code >= 95) return { label: "Tormenta", icon: "storm" };
  return { label: "Variable", icon: "partly" };
}
const WEATHER_ICONS = { sun: Sun, partly: CloudSun, cloud: Cloud, rain: CloudRain, snow: CloudSnow, storm: CloudLightning };

function useMadridWeather() {
  const [state, setState] = useState({ status: "loading" });
  useEffect(() => {
    let alive = true;
    const ctrl = new AbortController();
    const timer = setTimeout(() => {
      if (alive) { ctrl.abort(); setState({ status: "error" }); }
    }, 7000);
    fetch(WEATHER_URL, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("http"))))
      .then((d) => {
        if (!alive) return;
        clearTimeout(timer);
        setState({
          status: "ok",
          temp: Math.round(d.current.temperature_2m),
          code: d.current.weather_code,
          isDay: d.current.is_day === 1,
          max: Math.round(d.daily.temperature_2m_max[0]),
          min: Math.round(d.daily.temperature_2m_min[0]),
        });
      })
      .catch(() => {
        if (!alive) return;
        clearTimeout(timer);
        setState((s) => (s.status === "loading" ? { status: "error" } : s));
      });
    return () => { alive = false; clearTimeout(timer); ctrl.abort(); };
  }, []);
  return state;
}

/* ---------- pantalla de inicio ---------- */
function HomeScreen({ onOpen, now }) {
  const gridApps = APPS.filter((a) => !DOCK.includes(a.id));
  const dockApps = DOCK.map((id) => APPS.find((a) => a.id === id)).filter(Boolean);
  const featured = projects[0];
  const weather = useMadridWeather();
  const wInfo = weather.status === "ok" ? weatherLook(weather.code) : null;
  const WIcon = wInfo
    ? (weather.isDay || wInfo.icon !== "sun" ? WEATHER_ICONS[wInfo.icon] : Moon)
    : CloudSun;
  const weatherTone =
    weather.status !== "ok" ? "w-loading"
      : !weather.isDay ? "w-night"
        : wInfo.icon === "rain" || wInfo.icon === "storm" ? "w-rain"
          : wInfo.icon === "cloud" || wInfo.icon === "snow" ? "w-cloud"
            : "w-clear";

  return (
    <motion.div className="home" variants={homeVariants} initial="hidden" animate="visible" exit="exit">
      <div className="home-scroll">
        <div className="widgets">
          <motion.button
            type="button"
            className="widget widget-profile"
            variants={pop}
            whileTap={{ scale: 0.98 }}
            onClick={() => onOpen("settings")}
          >
            <img className="avatar avatar-img lw-avatar" src={profile.photo} alt={profile.name} />
            <div className="wp-info">
              <div className="wp-name">{profile.name}</div>
              <div className="wp-role">{profile.role}</div>
              <div className="wp-meta"><span className="live-dot" />Disponible · {profile.location}</div>
            </div>
            <span className="wp-chev"><ChevronRight size={15} /></span>
          </motion.button>

          <div className="widget-row">
            <motion.button
              type="button"
              className={`widget widget-weather ${weatherTone}`}
              variants={pop}
              whileTap={{ scale: 0.98 }}
              onClick={() => onOpen("weather")}
              aria-label="Abrir tiempo de Madrid"
            >
              <span className="ww-top">
                <span className="ww-city">Madrid</span>
                <WIcon size={22} strokeWidth={1.8} className="ww-ico" />
              </span>
              <span className="ww-temp">{weather.status === "ok" ? `${weather.temp}°` : "--°"}</span>
              <span className="ww-bottom">
                <span className="ww-cond">
                  {weather.status === "ok" ? wInfo.label : weather.status === "error" ? "Sin datos" : "Cargando…"}
                </span>
                <span className="ww-hl">
                  {weather.status === "ok" ? `Máx. ${weather.max}° · Mín. ${weather.min}°` : "Tiempo en directo"}
                </span>
              </span>
            </motion.button>

            <div className="widget-col">
              <motion.button
                type="button"
                className="widget widget-mini mini-sm"
                variants={pop}
                whileTap={{ scale: 0.98 }}
                onClick={() => onOpen("calendar")}
              >
                <div className="wm-head">
                  <span className="mini-ico red"><Calendar size={14} /></span>
                  <span className="mini-label">Experiencia</span>
                </div>
                <span className="mini-value">{experience.length} puestos</span>
                <span className="mini-hint">Último: {experience[0].company}</span>
              </motion.button>
              <motion.button
                type="button"
                className="widget widget-mini mini-sm"
                variants={pop}
                whileTap={{ scale: 0.98 }}
                onClick={() => onOpen("files")}
              >
                <div className="wm-head">
                  <span className="mini-ico indigo"><GraduationCap size={14} /></span>
                  <span className="mini-label">Formación</span>
                </div>
                <span className="mini-value">DAM</span>
                <span className="mini-hint">{education.length} títulos · {certificates.length} certificados</span>
              </motion.button>
            </div>
          </div>

          <motion.button
            type="button"
            className="widget widget-featured"
            variants={pop}
            whileTap={{ scale: 0.98 }}
            onClick={() => onOpen("projects")}
            style={{ "--cover": featured.cover }}
          >
            <span className="wf-tile"><Code2 size={18} /></span>
            <span className="wf-body">
              <span className="wf-kicker">Proyecto destacado</span>
              <span className="wf-title">{featured.name}</span>
              <span className="wf-stack">{featured.stack.join(" · ")}</span>
            </span>
            <span className="wf-arrow"><ChevronRight size={15} /></span>
          </motion.button>
        </div>

        <div className="grid">
          {gridApps.map((app) => <AppIcon key={app.id} app={app} onOpen={onOpen} />)}
        </div>
      </div>

      <div className="dock">
        {dockApps.map((app) => <AppIcon key={app.id} app={app} onOpen={onOpen} dock />)}
      </div>
    </motion.div>
  );
}

/* ---------- ventana de app ---------- */
function AppWindow({ app, onClose }) {
  const Component = app.Component;

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      className="app-window"
      style={{ "--app": app.color }}
      initial={{ opacity: 0, scale: 0.88, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, y: 20, transition: { duration: 0.22, ease: [0.4, 0, 1, 1] } }}
      transition={{ type: "spring", stiffness: 360, damping: 32, mass: 0.9 }}
    >
      <div className="app-header">
        <button type="button" className="back-btn" onClick={onClose}>
          <ChevronLeft size={22} /> Inicio
        </button>
        <div className="app-title">{app.label}</div>
        <div className="app-subtitle">{app.subtitle}</div>
      </div>
      <div className="app-body">
        <Component />
      </div>
    </motion.div>
  );
}

/* ---------- app principal ---------- */
export default function App() {
  const [phase, setPhase] = useState("loading");
  const [openId, setOpenId] = useState(null);
  const now = useClock();

  const handleLoaded = useCallback(() => setPhase("locked"), []);
  const handleUnlocked = useCallback(() => setPhase("home"), []);
  const handleOpen = useCallback((id) => setOpenId(id), []);
  const handleClose = useCallback(() => setOpenId(null), []);

  const activeApp = APPS.find((a) => a.id === openId) || null;

  return (
    <div className="stage">
      <div className="phone">
        <div className="screen">
          <div className="wallpaper" aria-hidden="true">
            <span className="orb orb-1" />
            <span className="orb orb-2" />
            <span className="orb orb-3" />
          </div>

          <StatusBar now={now} />
          <Island />

          <AnimatePresence mode="wait">
            {phase === "loading" ? (
              <Loading key="loading" onDone={handleLoaded} />
            ) : phase === "locked" ? (
              <LockScreen key="locked" now={now} onUnlock={handleUnlocked} />
            ) : (
              <HomeScreen key="home" now={now} onOpen={handleOpen} />
            )}
          </AnimatePresence>

          <AnimatePresence>
            {phase === "home" && activeApp && (
              <AppWindow key={activeApp.id} app={activeApp} onClose={handleClose} />
            )}
          </AnimatePresence>

          <div className="home-indicator" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
