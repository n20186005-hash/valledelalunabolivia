export type WeatherNow = {
  temp: number;
  feels: number;
  code: number;
  precip: number;
  precipProb: number;
  wind: number;
  humidity: number;
  uv: number;
};

export type WeatherDay = {
  date: string;
  code: number;
  max: number;
  min: number;
  precipProb: number;
  uv: number;
  wind: number;
};

export type WeatherData = {
  now: WeatherNow;
  days: WeatherDay[];
  sunrise: string;
  sunset: string;
};

export type Condition = 'clear' | 'partly' | 'cloudy' | 'fog' | 'drizzle' | 'rain' | 'heavyRain' | 'storm' | 'snow';

export function toCondition(code: number): Condition {
  if (code === 0) return 'clear';
  if (code === 1 || code === 2) return 'partly';
  if (code === 3) return 'cloudy';
  if (code === 45 || code === 48) return 'fog';
  if (code >= 51 && code <= 57) return 'drizzle';
  if (code === 61 || code === 80) return 'rain';
  if (code === 63 || code === 65 || code === 81 || code === 82) return 'heavyRain';
  if (code >= 95) return 'storm';
  if (code >= 71 && code <= 77) return 'snow';
  return 'cloudy';
}

const API = 'https://api.open-meteo.com/v1/forecast';

export async function fetchWeather(lat: number, lon: number): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: String(lat), longitude: String(lon),
    current: 'temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m',
    hourly: 'precipitation_probability,uv_index',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max,wind_speed_10m_max,sunrise,sunset',
    timezone: 'America/La_Paz',
    forecast_days: '7',
  });
  const res = await fetch(API + "?" + params.toString());
  if (!res.ok) throw new Error('weather request failed');
  const raw = await res.json();
  return normalize(raw);
}

type RawPayload = {
  current?: { temperature_2m?: number; apparent_temperature?: number; relative_humidity_2m?: number; precipitation?: number; weather_code?: number; wind_speed_10m?: number };
  hourly?: { time?: string[]; precipitation_probability?: number[]; uv_index?: number[] };
  daily?: { time?: string[]; weather_code?: number[]; temperature_2m_max?: number[]; temperature_2m_min?: number[]; precipitation_probability_max?: number[]; uv_index_max?: number[]; wind_speed_10m_max?: number[]; sunrise?: string[]; sunset?: string[] };
};

function normalize(raw: RawPayload): WeatherData {
  const cur = raw.current ?? {};
  const hourly = raw.hourly ?? {};
  const daily = raw.daily ?? {};
  const times = hourly.time ?? [];
  const nowMs = Date.now();
  let idx = times.findIndex((t) => new Date(t).getTime() >= nowMs);
  if (idx < 0) idx = 0;
  const probArr = hourly.precipitation_probability ?? [];
  const nextProb = probArr.slice(idx, idx + 12);
  const probMax = nextProb.length > 0 ? Math.max(...nextProb) : 0;
  const uvArr = hourly.uv_index ?? [];
  const nowUv = Math.round(uvArr[idx] ?? 0);
  const now: WeatherNow = {
    temp: Math.round(cur.temperature_2m ?? 0),
    feels: Math.round(cur.apparent_temperature ?? cur.temperature_2m ?? 0),
    code: cur.weather_code ?? 0,
    precip: cur.precipitation ?? 0,
    precipProb: probMax,
    wind: Math.round(cur.wind_speed_10m ?? 0),
    humidity: Math.round(cur.relative_humidity_2m ?? 0),
    uv: nowUv,
  };
  const dTime = daily.time ?? [];
  const dCode = daily.weather_code ?? [];
  const dMax = daily.temperature_2m_max ?? [];
  const dMin = daily.temperature_2m_min ?? [];
  const dProb = daily.precipitation_probability_max ?? [];
  const dUv = daily.uv_index_max ?? [];
  const dWind = daily.wind_speed_10m_max ?? [];
  const days: WeatherDay[] = dTime.map((date, i) => ({
    date,
    code: dCode[i] ?? 0,
    max: Math.round(dMax[i] ?? 0),
    min: Math.round(dMin[i] ?? 0),
    precipProb: Math.round(dProb[i] ?? 0),
    uv: Math.round(dUv[i] ?? 0),
    wind: Math.round(dWind[i] ?? 0),
  }));
  const sunrise = (daily.sunrise ?? [])[0] ?? '';
  const sunset = (daily.sunset ?? [])[0] ?? '';
  return { now, days, sunrise, sunset };
}
