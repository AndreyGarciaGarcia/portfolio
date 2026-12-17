import { createServer } from "vite";
import React from "react";
import { renderToString } from "react-dom/server";

const server = await createServer({
  root: process.cwd(),
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
  optimizeDeps: { noDiscovery: true, include: [] },
});

try {
  const mod = await server.ssrLoadModule("/src/App.jsx");
  const html = renderToString(React.createElement(mod.default));
  console.log("APP_RENDER_OK length=" + html.length);

  const appsMod = await server.ssrLoadModule("/src/apps.jsx");
  const names = [
    "CalendarApp", "SettingsApp", "WeatherApp", "TiempoApp", "FilesApp", "MusicApp",
    "ProjectsApp", "SafariApp", "MessagesApp", "ContactApp", "NotesApp",
  ];
  for (const name of names) {
    const Comp = appsMod[name];
    if (typeof Comp !== "function") throw new Error("Falta componente: " + name);
    const out = renderToString(React.createElement(Comp));
    console.log("  " + name + ": ok (" + out.length + " chars)");
  }

  const lucide = await import("lucide-react");
  const needed = [
    "MapPin", "GraduationCap", "Languages", "Target", "BriefcaseBusiness", "Mail", "Download",
    "CloudSun", "Sun", "Monitor", "Clock", "Zap", "Timer", "FolderOpen", "Sparkles", "FileText",
    "Code2", "Database", "Globe", "Play", "Pause", "SkipBack", "SkipForward", "Heart",
    "Smartphone", "Wrench", "Github", "Linkedin", "Lock", "Share", "ArrowUpRight", "Send",
    "Phone", "Search", "User", "Calendar", "Settings", "Music", "Compass", "MessageSquare",
    "StickyNote", "ArrowLeft", "ChevronRight", "ChevronUp", "Wifi", "BatteryFull", "Signal",
  ];
  const missing = needed.filter((n) => !(n in lucide));
  console.log("ICONS_MISSING=" + JSON.stringify(missing));

  console.log("RENDER_OK");
} catch (e) {
  console.log("RENDER_ERROR");
  console.log(e && e.stack ? e.stack : String(e));
  process.exitCode = 1;
} finally {
  await server.close();
}
process.exit(process.exitCode || 0);
