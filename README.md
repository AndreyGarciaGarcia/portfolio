# Portfolio de Andrey García

Portfolio personal de **Andrey García García**, desarrollador junior especializado en **Java y backend**.

Diseñado como un iPhone interactivo: pantalla de bloqueo, pantalla de inicio con apps y ventanas con estética iOS (modo oscuro).

**Demo:** [andreygarciagarcia.github.io/portfolio](https://andreygarciagarcia.github.io/portfolio/)

## Apps

- **Experiencia** (Calendario) — prácticas y trabajos
- **Perfil** (Ajustes) — sobre mí, idiomas y CV
- **Disponible** (Tiempo) — situación y disponibilidad
- **Formación** (Archivos) — titulaciones y certificados
- **Tecnologías** (Música) — lenguajes y herramientas
- **Proyectos** (App Store) — proyectos con enlace a GitHub
- **Enlaces** (Safari) — GitHub, LinkedIn, CV y email
- **Mensajes** — conversación de ejemplo
- **Contacto** — datos de contacto
- **Notas** — objetivos y cosas en marcha

## Stack

- React 19 + Vite 6
- Framer Motion
- Lucide React
- Iconos de app propios en SVG (`src/appIcons.jsx`)
- CSS a medida

## Instalación y uso

```bash
git clone https://github.com/AndreyGarciaGarcia/portfolio.git
cd portfolio
npm install
npm run dev       # desarrollo en http://localhost:5173
npm run build     # build de producción en dist/
npm run preview   # previsualizar el build
```

El build usa la ruta base `/portfolio/` para GitHub Pages; en desarrollo se sirve en `/`.

## Estructura

```
src/
  App.jsx        # bloqueo, inicio, ventanas y definición de las 10 apps
  apps.jsx       # contenido de cada app
  appIcons.jsx   # iconos SVG estilo iOS
  data.js        # perfil, experiencia, formación, certificados, skills, proyectos...
  index.css      # estilos
  main.jsx       # punto de entrada
public/
  CVAGG.pdf
  favicon.svg
  certificados/  # PDF de Cisco, Odilo y Santander
ssr-test.mjs     # prueba rápida de render de la app y sus 10 apps
.github/workflows/deploy-pages.yml
```

## Contacto

- Email: andreygg300@gmail.com
- GitHub: [AndreyGarciaGarcia](https://github.com/AndreyGarciaGarcia)
- LinkedIn: [Andrey García García](https://www.linkedin.com/in/andrey-garc%C3%ADa-garc%C3%ADa-8ba29b302/)
