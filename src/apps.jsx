import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin, GraduationCap, Languages, Target, BriefcaseBusiness, Mail, Download,
  CloudSun, Monitor, Clock, Zap, Timer,
  FolderOpen, Sparkles, FileText,
  Code2, Database, Globe, Play, Pause, SkipBack, SkipForward, Heart,
  Smartphone, Wrench,
  Github, Linkedin, Lock, Share, ArrowUpRight,
  Send, Phone, Search, User, Award,
  Cloud, Droplets, Wind, Thermometer, Umbrella, RefreshCw, BadgeCheck,
} from "lucide-react";
import {
  profile, facts, experience, education, certificates, skills, softSkills,
  projects, notes, links, languages, conversation, topics,
} from "./data.js";
import { fetchMadridWeather, weatherLook, weatherIcon, weatherTone } from "./weather.js";

const EASE = [0.22, 1, 0.36, 1];

/* ================= 1. EXPERIENCIA · CALENDARIO ================= */
const WEEK = ["L", "M", "X", "J", "V", "S", "D"];
const MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const DAYS = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
const JOB_TONES = { WEB: "#0a84ff", SOPORTE: "#30d158", SISTEMAS: "#ff9f0a" };

export function CalendarApp() {
  const now = new Date();
  const today = now.getDate();
  const month = now.getMonth();
  const year = now.getFullYear();
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const total = new Date(year, month + 1, 0).getDate();
  const cells = [...Array(offset).fill(null), ...Array.from({ length: total }, (_, i) => i + 1)];
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <>
      <div className="cal-hero">
        <div className="cal-hero-top">
          <div className="cal-today-num">{today}</div>
          <div className="cal-today-meta">
            <div className="cal-today-day">{DAYS[now.getDay()]}</div>
            <div className="cal-today-month">{MONTHS[month]} {year}</div>
          </div>
          <span className="cal-badge">Hoy</span>
        </div>
        <div className="cal-grid">
          {WEEK.map((d) => <span className="cal-weekday" key={d}>{d}</span>)}
          {cells.map((d, i) => (
            <span key={`c-${i}`} className={`cal-day ${d === today ? "today" : ""} ${d === null ? "empty" : ""}`}>
              {d || ""}
            </span>
          ))}
        </div>
      </div>

      <div className="section-label">Trayectoria profesional</div>
      <div className="cal-list">
        {experience.map((e) => (
          <div className="cal-card" key={e.company} style={{ "--tone": JOB_TONES[e.type] || "#0a84ff" }}>
            <div className="cal-card-head">
              <span className="cal-type">{e.type}</span>
              <span className="cal-period">{e.period}</span>
            </div>
            <div className="cal-role">{e.role}</div>
            <div className="cal-company">{e.company}</div>
            <p className="cal-desc">{e.description}</p>
          </div>
        ))}
      </div>
    </>
  );
}

/* ================= 2. PERFIL · AJUSTES ================= */
const FACT_ICONS = [GraduationCap, Languages, Target, BriefcaseBusiness];
const FACT_TONES = ["tone-indigo", "tone-orange", "tone-teal", "tone-green"];

export function SettingsApp() {
  return (
    <>
      <div className="settings-hero">
        <div className="avatar-ring big"><img className="avatar avatar-img" src={profile.photo} alt={profile.fullName} /></div>
        <div className="settings-name">{profile.fullName}</div>
        <div className="settings-role">{profile.role}</div>
        <div className="chip-row center">
          <span className="chip"><MapPin size={12} />{profile.location}</span>
          <span className="chip live"><span className="live-dot" />Disponible</span>
        </div>
      </div>

      <div className="section-label">Sobre mí</div>
      <div className="glass-card">
        <p className="prose">{profile.intro}</p>
      </div>

      <div className="section-label">Datos</div>
      <div className="ios-group">
        {facts.map((f, i) => {
          const Icon = FACT_ICONS[i] || Target;
          return (
            <div className="ios-row" key={f.label}>
              <span className={`ios-ico ${FACT_TONES[i]}`}><Icon size={15} /></span>
              <span className="ios-label">{f.label}</span>
              <span className="ios-value">{f.value}</span>
            </div>
          );
        })}
      </div>

      <div className="section-label">Idiomas</div>
      <div className="glass-card">
        {languages.map((l, i) => (
          <div className="lang-row" key={l.name}>
            <div className="lang-head">
              <span className="lang-name">{l.name}</span>
              <span className="lang-level">{l.level} · {l.pct}%</span>
            </div>
            <div className="bar">
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: `${l.pct}%` }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.12 + i * 0.1 }}
              />
            </div>
          </div>
        ))}
      </div>

      <a className="btn primary" href={`mailto:${profile.email}`}>
        <Mail size={16} /> {profile.email}
      </a>
      <a className="btn ghost" href={profile.cv} target="_blank" rel="noreferrer">
        <Download size={17} /> Descargar CV
      </a>
    </>
  );
}

/* ================= 3. DISPONIBLE · ESTADO PROFESIONAL ================= */
const AVAIL_WEEK = [
  { day: "Lun", label: "Sí", flex: false },
  { day: "Mar", label: "Sí", flex: false },
  { day: "Mié", label: "Sí", flex: false },
  { day: "Jue", label: "Sí", flex: false },
  { day: "Vie", label: "Sí", flex: false },
  { day: "Sáb", label: "Flex", flex: true },
  { day: "Dom", label: "Flex", flex: true },
];
const CONDITIONS = [
  { icon: MapPin, tone: "tone-green", label: "Ubicación", value: profile.location },
  { icon: Monitor, tone: "tone-indigo", label: "Modalidad", value: "Presencial · Híbrido · Remoto" },
  { icon: Clock, tone: "tone-teal", label: "Jornada", value: "Completa · Part-time" },
  { icon: Zap, tone: "tone-orange", label: "Incorporación", value: "Inmediata" },
  { icon: Timer, tone: "tone-indigo", label: "Respuesta", value: "< 24 horas" },
];
const SPECIALTIES = ["Java", "Backend", "APIs REST", "SQL / MySQL", "Desarrollo web", "Soporte IT"];

export function WeatherApp() {
  return (
    <>
      <div className="avail-hero">
        <div className="avail-top">
          <span className="avail-kicker">Estado profesional</span>
          <span className="avail-open"><span className="live-dot" />Abierto a ofertas</span>
        </div>
        <div className="avail-main">
          <span className="avail-check"><BadgeCheck size={28} strokeWidth={1.8} /></span>
          <div>
            <div className="avail-status">Disponible</div>
            <div className="avail-desc">Buscando primer empleo como desarrollador</div>
          </div>
        </div>
        <div className="avail-chips">
          <span className="avail-chip"><MapPin size={12} />{profile.location}</span>
          <span className="avail-chip"><Zap size={12} />Incorporación inmediata</span>
        </div>
      </div>

      <div className="section-label">Condiciones</div>
      <div className="ios-group">
        {CONDITIONS.map((c) => {
          const Icon = c.icon;
          return (
            <div className="ios-row" key={c.label}>
              <span className={`ios-ico ${c.tone}`}><Icon size={15} /></span>
              <span className="ios-label">{c.label}</span>
              <span className="ios-value">{c.value}</span>
            </div>
          );
        })}
      </div>

      <div className="section-label">Disponibilidad esta semana</div>
      <div className="avail-week">
        {AVAIL_WEEK.map((d) => (
          <div className={`avail-day ${d.flex ? "flex" : "yes"}`} key={d.day}>
            <span className="avail-day-name">{d.day}</span>
            <span className="avail-day-dot" />
            <span className="avail-day-val">{d.label}</span>
          </div>
        ))}
      </div>

      <div className="section-label">Especialidades</div>
      <div className="tag-wrap">
        {SPECIALTIES.map((s) => <span className="tag" key={s}>{s}</span>)}
      </div>

      <a className="btn primary" href={`mailto:${profile.email}`}>
        <Mail size={16} /> Escribirme
      </a>
    </>
  );
}

/* ================= 3b. TIEMPO · APP INDEPENDIENTE ================= */
export function TiempoApp() {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let alive = true;
    const ctrl = new AbortController();
    const timer = setTimeout(() => { if (alive) { ctrl.abort(); setStatus("error"); } }, 8000);
    setStatus("loading");
    fetchMadridWeather(ctrl.signal)
      .then((d) => { if (!alive) return; clearTimeout(timer); setData(d); setStatus("ok"); })
      .catch(() => { if (alive) { clearTimeout(timer); setStatus("error"); } });
    return () => { alive = false; clearTimeout(timer); ctrl.abort(); };
  }, [reload]);

  if (status === "loading") {
    return (
      <div className="tiempo-loading">
        <CloudSun size={34} strokeWidth={1.5} />
        <span>Cargando el tiempo de Madrid…</span>
      </div>
    );
  }

  if (status === "error" || !data) {
    return (
      <div className="tiempo-loading">
        <Cloud size={34} strokeWidth={1.5} />
        <span>No se ha podido cargar el tiempo.</span>
        <button type="button" className="btn ghost" onClick={() => setReload((n) => n + 1)}>
          <RefreshCw size={15} /> Reintentar
        </button>
      </div>
    );
  }

  const info = weatherLook(data.code);
  const HeroIcon = weatherIcon(data.code, data.isDay);
  const tone = weatherTone(data.code, data.isDay);
  const weekMin = Math.min(...data.daily.map((d) => d.min));
  const weekMax = Math.max(...data.daily.map((d) => d.max));
  const span = Math.max(1, weekMax - weekMin);

  return (
    <>
      <div className={`tiempo-hero w-${tone}`}>
        <div className="tiempo-top">
          <span className="tiempo-city"><MapPin size={13} /> Madrid, España</span>
          <span className="tiempo-live"><span className="live-dot" /> En directo</span>
        </div>
        <div className="tiempo-main">
          <div>
            <div className="tiempo-temp">{data.temp}°</div>
            <div className="tiempo-cond">{info.label}</div>
            <div className="tiempo-hl">Máx. {data.max}° · Mín. {data.min}°</div>
          </div>
          <div className="tiempo-ico"><HeroIcon size={70} strokeWidth={1.4} /></div>
        </div>
      </div>

      <div className="section-label">Próximas horas</div>
      <div className="hourly-strip">
        {data.hourly.map((h, i) => {
          const HIcon = weatherIcon(h.code, h.isDay);
          return (
            <div className="hour-cell" key={i}>
              <span className="hour-name">{h.label}</span>
              <HIcon size={17} strokeWidth={1.7} />
              <span className="hour-val">{h.temp}°</span>
            </div>
          );
        })}
      </div>

      <div className="section-label">Previsión · 7 días</div>
      <div className="daily-card">
        {data.daily.map((d, i) => {
          const DIcon = weatherIcon(d.code, true);
          const left = ((d.min - weekMin) / span) * 100;
          const width = Math.max(8, ((d.max - d.min) / span) * 100);
          return (
            <div className="day-row" key={i}>
              <span className="day-name">{d.label}</span>
              <span className="day-ico"><DIcon size={17} strokeWidth={1.7} /></span>
              <span className="day-min">{d.min}°</span>
              <span className="day-bar"><span style={{ left: `${left}%`, width: `${width}%` }} /></span>
              <span className="day-max">{d.max}°</span>
            </div>
          );
        })}
      </div>

      <div className="section-label">Condiciones actuales</div>
      <div className="cond-grid">
        <div className="cond-tile">
          <span className="cond-label"><Thermometer size={12} /> Sensación</span>
          <span className="cond-value">{data.feels}°</span>
        </div>
        <div className="cond-tile">
          <span className="cond-label"><Droplets size={12} /> Humedad</span>
          <span className="cond-value">{data.humidity}%</span>
        </div>
        <div className="cond-tile">
          <span className="cond-label"><Wind size={12} /> Viento</span>
          <span className="cond-value">{data.wind} km/h</span>
        </div>
        <div className="cond-tile">
          <span className="cond-label"><Umbrella size={12} /> Lluvia</span>
          <span className="cond-value">{data.rain != null ? `${data.rain}%` : "—"}</span>
        </div>
      </div>

      <p className="tiempo-note">Datos en directo de Open-Meteo · Madrid</p>
    </>
  );
}

/* ================= 4. FORMACIÓN · ARCHIVOS ================= */
export function FilesApp() {
  return (
    <>
      <div className="files-head">
        <div className="files-head-ico"><FolderOpen size={22} /></div>
        <div className="files-head-info">
          <div className="files-head-title">Formación académica</div>
          <div className="files-hint">{education.length} titulaciones · {certificates.length} certificados</div>
        </div>
        <span className="files-count">{education.length}</span>
      </div>

      <div className="section-label">Titulaciones</div>
      <div className="file-list">
        {education.map((e, i) => (
          <div className="file-card" key={e.title}>
            <div className="file-top">
              <div className={`file-ico f${i}`}><GraduationCap size={19} /></div>
              <div className="file-main">
                <div className="file-year">{e.year}</div>
                <div className="file-title">{e.title}</div>
                <div className="file-level">{e.level}</div>
              </div>
            </div>
            <div className="tag-wrap">
              {e.details.map((d) => <span className="tag" key={d}>{d}</span>)}
            </div>
          </div>
        ))}
      </div>

      <div className="section-label">Certificados · {certificates.length}</div>
      <div className="file-list">
        {certificates.map((c) => (
          <a className="file-card file-card-link" key={c.title} href={c.file} target="_blank" rel="noreferrer">
            <div className="file-top">
              <div className="file-ico f1"><Award size={19} /></div>
              <div className="file-main">
                <div className="file-year">{c.date}{c.hours ? ` · ${c.hours}` : ""}</div>
                <div className="file-title">{c.title}</div>
                <div className="file-level">{c.issuer}</div>
              </div>
              <span className="store-open"><ArrowUpRight size={13} /></span>
            </div>
          </a>
        ))}
      </div>

      <div className="section-label">Habilidades blandas</div>
      <div className="glass-card">
        <div className="tag-wrap">
          {softSkills.map((s) => (
            <span className="tag soft" key={s}><Sparkles size={11} />{s}</span>
          ))}
        </div>
      </div>

      <a className="btn ghost" href={profile.cv} target="_blank" rel="noreferrer">
        <FileText size={16} /> Ver CV completo
      </a>
    </>
  );
}

/* ================= 5. TECNOLOGÍAS · MÚSICA ================= */
const TRACK_ICONS = [Code2, Database, Globe];
const COVERS = [
  "linear-gradient(140deg,#ff375f,#ff9f0a)",
  "linear-gradient(140deg,#0a84ff,#bf5af2)",
  "linear-gradient(140deg,#30d158,#0a84ff)",
];

export function MusicApp() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const track = skills[index % skills.length];
  const TrackIcon = TRACK_ICONS[index % TRACK_ICONS.length];
  const prev = () => setIndex((i) => (i - 1 + skills.length) % skills.length);
  const next = () => setIndex((i) => (i + 1) % skills.length);

  return (
    <>
      <div className="now-playing">
        <div className="np-art" style={{ background: COVERS[index % COVERS.length] }}>
          <TrackIcon size={58} strokeWidth={1.5} />
          <div className={`equalizer ${playing ? "on" : ""}`} aria-hidden="true">
            <span /><span /><span /><span />
          </div>
        </div>
        <div className="np-meta">
          <div className="np-top">
            <span className="np-kicker">Sonando ahora</span>
            <Heart size={15} />
          </div>
          <div className="np-title">{track.title}</div>
          <div className="np-artist">{track.subtitle}</div>
          <div className="np-progress">
            <span style={{ width: `${((index + 1) / skills.length) * 100}%` }} />
          </div>
          <div className="np-controls">
            <button type="button" onClick={prev} aria-label="Pista anterior"><SkipBack size={19} /></button>
            <button type="button" className="np-play" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pausar" : "Reproducir"}>
              {playing ? <Pause size={20} /> : <Play size={20} />}
            </button>
            <button type="button" onClick={next} aria-label="Pista siguiente"><SkipForward size={19} /></button>
          </div>
        </div>
      </div>

      <div className="section-label">{track.title} · {track.items.length} habilidades</div>
      <div className="glass-card">
        {track.items.map((s) => (
          <div className="skill-row" key={s.name}>
            <div className="skill-head">
              <span className="skill-name">{s.name}</span>
              <span className="skill-pct">{s.note || `${s.level}%`}</span>
            </div>
            <div className="bar">
              <motion.span
                key={`${index}-${s.name}`}
                initial={{ width: 0 }}
                animate={{ width: `${s.level}%` }}
                transition={{ duration: 0.75, ease: EASE }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="section-label">Lista · Stack técnico</div>
      <div className="track-list">
        {skills.map((g, i) => {
          const Icon = TRACK_ICONS[i % TRACK_ICONS.length];
          const active = i === index;
          return (
            <button
              type="button"
              className={`track-row ${active ? "active" : ""}`}
              key={g.title}
              onClick={() => { setIndex(i); setPlaying(true); }}
            >
              <span className="track-ico" style={{ background: COVERS[i % COVERS.length] }}><Icon size={16} /></span>
              <span className="track-info">
                <span className="track-name">{g.title}</span>
                <span className="track-sub">{g.items.slice(0, 3).map((x) => x.name).join(" · ")}</span>
              </span>
              {active && playing ? (
                <span className="mini-bars" aria-hidden="true"><i /><i /><i /></span>
              ) : (
                <span className="track-num">{String(i + 1).padStart(2, "0")}</span>
              )}
            </button>
          );
        })}
      </div>
    </>
  );
}

/* ================= 6. PROYECTOS · APP STORE ================= */
const PROJECT_ICONS = [Globe, Database, Smartphone, Wrench];

export function ProjectsApp() {
  const items = projects.map((p, i) => ({ ...p, Icon: PROJECT_ICONS[i % PROJECT_ICONS.length] }));
  const featured = items[0];
  if (!featured) return null;
  const FeaturedIcon = featured.Icon;
  const rest = items.slice(1);

  return (
    <>
      <div className="store-hero">
        <div className="store-cover" style={{ background: featured.cover }}>
          <span className="store-cover-kicker">Proyecto destacado</span>
          <FeaturedIcon size={54} strokeWidth={1.5} className="store-cover-glyph" />
          <span className="store-cover-mark" aria-hidden="true">01</span>
        </div>
        <div className="store-hero-row">
          <div className="store-icon" style={{ background: featured.cover }}><FeaturedIcon size={20} /></div>
          <div className="store-title-wrap">
            <div className="store-name">{featured.name}</div>
            <div className="store-sub">{featured.year} · {featured.status}</div>
          </div>
          <span className="store-chip">{featured.status}</span>
        </div>
        <p className="store-desc">{featured.description}</p>
        <div className="tag-wrap">
          {featured.stack.map((s) => <span className="tag blue" key={s}>{s}</span>)}
        </div>
        {featured.link && (
          <a className="btn ghost store-open-btn" href={featured.link} target="_blank" rel="noreferrer">
            <Github size={15} /> Ver en GitHub
          </a>
        )}
      </div>

      <div className="section-label">Todos los proyectos · {items.length}</div>
      <div className="store-list">
        {rest.map((p, i) => {
          const Icon = p.Icon;
          const inner = (
            <>
              <div className="store-card-top">
                <div className="store-icon" style={{ background: p.cover }}><Icon size={20} /></div>
                <div className="store-title-wrap">
                  <div className="store-name">{p.name}</div>
                  <div className="store-sub">{p.year} · {p.status}</div>
                </div>
                {p.link ? <span className="store-open"><ArrowUpRight size={13} /></span> : <span className="store-index">{String(i + 2).padStart(2, "0")}</span>}
              </div>
              <p className="store-desc">{p.description}</p>
              <div className="tag-wrap">
                {p.stack.map((s) => <span className="tag" key={s}>{s}</span>)}
              </div>
            </>
          );
          return p.link ? (
            <a className="store-card store-card-link" key={p.name} href={p.link} target="_blank" rel="noreferrer">{inner}</a>
          ) : (
            <div className="store-card" key={p.name}>{inner}</div>
          );
        })}
      </div>
    </>
  );
}

/* ================= 7. ENLACES · SAFARI ================= */
const LINK_ICONS = [Github, Linkedin, Download, Mail];
const TILE_COLORS = ["#24292f", "#0a66c2", "#30d158", "#ff453a"];

export function SafariApp() {
  return (
    <>
      <div className="safari-bar">
        <div className="safari-url"><Lock size={11} /><span>andrey-garcia.dev</span></div>
        <span className="safari-tool"><Share size={15} /></span>
      </div>
      <div className="safari-hero">
        <div className="safari-hero-kicker">Enlaces rápidos</div>
        <div className="safari-hero-title">Todo lo mío,<br />a un toque.</div>
        <p className="safari-hero-text">Código, trayectoria, currículum y correo.</p>
      </div>
      <div className="safari-grid">
        {links.map((l, i) => {
          const Icon = LINK_ICONS[i] || ArrowUpRight;
          const newTab = l.url.startsWith("http") || l.url.endsWith(".pdf");
          return (
            <a
              className="safari-tile"
              key={l.label}
              href={l.url}
              target={newTab ? "_blank" : undefined}
              rel="noreferrer"
              style={{ "--tile": TILE_COLORS[i] }}
            >
              <span className="safari-tile-ico"><Icon size={21} /></span>
              <span className="safari-tile-label">{l.label}</span>
              <span className="safari-tile-hint">{l.hint}</span>
              <span className="safari-tile-arrow"><ArrowUpRight size={13} /></span>
            </a>
          );
        })}
      </div>
      <div className="glass-card safari-note">
        <Github size={17} />
        <p>También puedes escribirme a <a href={`mailto:${profile.email}`}>{profile.email}</a>.</p>
      </div>
    </>
  );
}

/* ================= 8. MENSAJES · IMESSAGE ================= */
export function MessagesApp() {
  return (
    <>
      <div className="chat-head">
        <img className="chat-avatar avatar-img" src={profile.photo} alt={profile.name} />
        <div className="chat-head-info">
          <div className="chat-name">{profile.name}</div>
          <div className="chat-sub"><span className="live-dot" />En línea · responde en &lt; 24 h</div>
        </div>
      </div>

      <div className="chat">
        <div className="chat-day">Hoy</div>
        {conversation.map((m, i) => (
          <div className={`bubble-row ${m.from}`} key={i}>
            <div className={`bubble ${m.from}`}>
              {m.text}
              <span className="bubble-time">{m.time}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="section-label">Asuntos sugeridos</div>
      <div className="topic-wrap">
        {topics.map((t) => (
          <a className="topic-chip" key={t} href={`mailto:${profile.email}?subject=${encodeURIComponent(t)}`}>
            <Mail size={13} /><span>{t}</span><ArrowUpRight size={13} />
          </a>
        ))}
      </div>

      <a className="btn primary" href={`mailto:${profile.email}`}>
        <Send size={16} /> Abrir correo
      </a>
    </>
  );
}

/* ================= 9. CONTACTO ================= */
const INFO_ROWS = [
  { icon: Mail, label: "Correo", value: profile.email, href: `mailto:${profile.email}`, tone: "tone-red" },
  { icon: MapPin, label: "Ubicación", value: profile.location, tone: "tone-orange" },
  { icon: Linkedin, label: "LinkedIn", value: "Andrey García García", href: profile.linkedin, tone: "tone-blue" },
  { icon: Github, label: "GitHub", value: "AndreyGarciaGarcia", href: profile.github, tone: "tone-gray" },
  { icon: Phone, label: "Teléfono", value: "+34 644 39 07 82", href: "tel:+34644390782", tone: "tone-green" },
  { icon: BriefcaseBusiness, label: "Disponibilidad", value: "Inmediata · Jornada completa", tone: "tone-purple" },
];
const QUICK_ACTIONS = [
  { icon: Mail, label: "Email", href: `mailto:${profile.email}`, tone: "tone-red" },
  { icon: Linkedin, label: "LinkedIn", href: profile.linkedin, tone: "tone-blue", external: true },
  { icon: Github, label: "GitHub", href: profile.github, tone: "tone-gray", external: true },
  { icon: Download, label: "CV", href: profile.cv, tone: "tone-green", external: true },
];

export function ContactApp() {
  return (
    <>
      <div className="contact-hero">
        <div className="avatar-ring big"><img className="avatar avatar-img" src={profile.photo} alt={profile.fullName} /></div>
        <div className="contact-name">{profile.fullName}</div>
        <div className="contact-role">{profile.role}</div>
        <div className="chip-row center">
          <span className="chip live"><span className="live-dot" />Disponible</span>
          <span className="chip"><MapPin size={12} />{profile.location}</span>
        </div>
      </div>

      <div className="contact-actions">
        {QUICK_ACTIONS.map((a) => {
          const Icon = a.icon;
          return (
            <a className="contact-action" key={a.label} href={a.href} target={a.external ? "_blank" : undefined} rel="noreferrer">
              <span className={`ca-ico ${a.tone}`}><Icon size={18} /></span>
              <span className="ca-label">{a.label}</span>
            </a>
          );
        })}
      </div>

      <div className="section-label">Información</div>
      <div className="ios-group">
        {INFO_ROWS.map((r) => {
          const Icon = r.icon;
          const inner = (
            <>
              <span className={`ios-ico ${r.tone}`}><Icon size={15} /></span>
              <span className="ios-label">{r.label}</span>
              <span className="ios-value">{r.value}</span>
            </>
          );
          return r.href ? (
            <a className="ios-row link" key={r.label} href={r.href} target={r.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{inner}</a>
          ) : (
            <div className="ios-row" key={r.label}>{inner}</div>
          );
        })}
      </div>

      <div className="glass-card contact-note">
        <Sparkles size={17} />
        <p>Si tienes un puesto junior o quieres preguntarme por algún proyecto, escríbeme sin problema. Respondo normalmente el mismo día.</p>
      </div>
    </>
  );
}

/* ================= 10. NOTAS ================= */
const NOTE_ROW_ICONS = [User, Languages, BriefcaseBusiness, GraduationCap];

export function NotesApp() {
  const summary = [
    { label: "Perfil", value: "Junior · Backend" },
    { label: "Idiomas", value: "Español · Inglés B1" },
    { label: "Experiencia", value: `${experience.length} puestos` },
    { label: "Formación", value: "DAM · Teide IV" },
  ];
  return (
    <>
      <div className="notes-search"><Search size={14} /><span>Buscar en notas</span></div>
      <div className="notes-head">
        <div>
          <div className="notes-title">Mis notas</div>
          <div className="notes-count">{notes.length} notas · objetivos y foco</div>
        </div>
        <span className="notes-pin"><Target size={16} /></span>
      </div>

      <div className="notes-list">
        {notes.map((n) => (
          <div className="note-card" key={n.title} style={{ "--note": n.color }}>
            <div className="note-top">
              <span className="note-dot" />
              <span className="note-date">{n.date}</span>
            </div>
            <div className="note-title">{n.title}</div>
            <p className="note-body">{n.body}</p>
          </div>
        ))}
      </div>

      <div className="section-label">Resumen</div>
      <div className="ios-group">
        {summary.map((s, i) => {
          const Icon = NOTE_ROW_ICONS[i];
          return (
            <div className="ios-row" key={s.label}>
              <span className={`ios-ico ${FACT_TONES[i]}`}><Icon size={15} /></span>
              <span className="ios-label">{s.label}</span>
              <span className="ios-value">{s.value}</span>
            </div>
          );
        })}
      </div>
    </>
  );
}
