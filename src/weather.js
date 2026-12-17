import { Sun, Moon, CloudSun, Cloud, CloudRain, CloudSnow, CloudLightning } from "lucide-react";

const MADRID_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=40.4168&longitude=-3.7038" +
  "&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,is_day,wind_speed_10m" +
  "&hourly=temperature_2m,weather_code,is_day" +
  "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max" +
  "&timezone=Europe%2FMadrid&forecast_days=7";

export function weatherLook(code) {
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

const WEATHER_ICONS = {
  sun: Sun,
  partly: CloudSun,
  cloud: Cloud,
  rain: CloudRain,
  snow: CloudSnow,
  storm: CloudLightning,
};

export function weatherIcon(code, isDay = true) {
  const info = weatherLook(code);
  if (!isDay && info.icon === "sun") return Moon;
  return WEATHER_ICONS[info.icon] || CloudSun;
}

export function weatherTone(code, isDay = true) {
  const info = weatherLook(code);
  if (!isDay) return "night";
  if (info.icon === "rain" || info.icon === "storm") return "rain";
  if (info.icon === "cloud" || info.icon === "snow") return "cloud";
  return "clear";
}

const DAY_SHORT = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

export async function fetchMadridWeather(signal) {
  const r = await fetch(MADRID_URL, { signal });
  if (!r.ok) throw new Error("HTTP " + r.status);
  const d = await r.json();
  if (!d || !d.current || !d.hourly || !d.daily) throw new Error("Datos incompletos");

  const c = d.current;
  const currentHourKey = String(c.time).slice(0, 13) + ":00";
  let start = d.hourly.time.findIndex((t) => t >= currentHourKey);
  if (start < 0) start = 0;
  const hourly = d.hourly.time.slice(start, start + 12).map((t, i) => ({
    label: i === 0 ? "Ahora" : t.slice(11, 13),
    temp: Math.round(d.hourly.temperature_2m[start + i]),
    code: d.hourly.weather_code[start + i],
    isDay: d.hourly.is_day[start + i] === 1,
  }));

  const daily = d.daily.time.map((t, i) => {
    const [y, m, day] = t.split("-").map(Number);
    const wd = new Date(y, m - 1, day).getDay();
    return {
      label: i === 0 ? "Hoy" : DAY_SHORT[wd],
      code: d.daily.weather_code[i],
      max: Math.round(d.daily.temperature_2m_max[i]),
      min: Math.round(d.daily.temperature_2m_min[i]),
    };
  });

  return {
    temp: Math.round(c.temperature_2m),
    feels: Math.round(c.apparent_temperature),
    humidity: Math.round(c.relative_humidity_2m),
    wind: Math.round(c.wind_speed_10m),
    code: c.weather_code,
    isDay: c.is_day === 1,
    max: Math.round(d.daily.temperature_2m_max[0]),
    min: Math.round(d.daily.temperature_2m_min[0]),
    rain: d.daily.precipitation_probability_max ? d.daily.precipitation_probability_max[0] : null,
    hourly,
    daily,
  };
}
