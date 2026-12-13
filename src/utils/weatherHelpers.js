import { TRANSLATIONS } from '../constants/translations';

export const getWeatherType = (code) => {
  if (code === 0) return 'clear';
  if (code === 1 || code === 2) return 'partly-cloudy';
  if (code === 3) return 'cloudy';
  if (code === 45 || code === 48) return 'fog';
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'rain';
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'snow';
  if ([95, 96, 99].includes(code)) return 'storm';
  return 'cloudy';
};

export const getWeatherLabel = (code, lang = 'en') => {
  const c = TRANSLATIONS[lang]?.conditions || TRANSLATIONS.en.conditions;
  if (code === 0) return c.clear;
  if (code === 1 || code === 2) return c.partlyCloudy;
  if (code === 3) return c.cloudy;
  if (code === 45 || code === 48) return c.fog;
  if ([51, 53, 55, 56, 57].includes(code)) return c.drizzle;
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return c.rain;
  if ([71, 73, 75, 77, 85, 86].includes(code)) return c.snow;
  if ([95, 96, 99].includes(code)) return c.thunderstorm;
  return c.cloudy;
};

export const getSkyTheme = (weatherType, isDay = true) => {
  if (!isDay) {
    switch (weatherType) {
      case 'clear':
        return {
          pageBg: 'linear-gradient(180deg, #062033 0%, #0a314c 34%, #072a42 100%)',
          themeColor: '#062033',
          cardBg: 'rgba(4, 21, 35, 0.58)',
          pillBg: 'rgba(9, 44, 69, 0.80)',
          border: 'rgba(148, 197, 235, 0.12)',
          textPrimary: '#f8fafc',
          textSecondary: 'rgba(226, 232, 240, 0.74)',
          accent: '#93c5fd',
          isNight: true,
        };
      case 'rain':
      case 'storm':
        return {
          pageBg: 'linear-gradient(180deg, #0a1524 0%, #132338 42%, #0b1626 100%)',
          themeColor: '#0a1524',
          cardBg: 'rgba(6, 14, 25, 0.62)',
          pillBg: 'rgba(15, 31, 52, 0.80)',
          border: 'rgba(96, 165, 250, 0.14)',
          textPrimary: '#f8fafc',
          textSecondary: 'rgba(226, 232, 240, 0.74)',
          accent: '#60a5fa',
          isNight: true,
        };
      case 'snow':
        return {
          pageBg: 'linear-gradient(180deg, #0e2236 0%, #18344f 42%, #0f2439 100%)',
          themeColor: '#0e2236',
          cardBg: 'rgba(7, 20, 34, 0.58)',
          pillBg: 'rgba(18, 43, 68, 0.78)',
          border: 'rgba(186, 230, 253, 0.14)',
          textPrimary: '#f8fafc',
          textSecondary: 'rgba(226, 232, 240, 0.76)',
          accent: '#bae6fd',
          isNight: true,
        };
      case 'partly-cloudy':
      case 'cloudy':
      case 'fog':
      default:
        return {
          pageBg: 'linear-gradient(180deg, #101e30 0%, #182b42 42%, #0f1d2e 100%)',
          themeColor: '#101e30',
          cardBg: 'rgba(8, 19, 32, 0.58)',
          pillBg: 'rgba(20, 38, 60, 0.78)',
          border: 'rgba(148, 163, 184, 0.14)',
          textPrimary: '#f8fafc',
          textSecondary: 'rgba(226, 232, 240, 0.74)',
          accent: '#cbd5e1',
          isNight: true,
        };
    }
  }

  switch (weatherType) {
    case 'clear':
      return {
        pageBg: 'linear-gradient(180deg, #1b74d8 0%, #2987e6 34%, #1d66bf 100%)',
        themeColor: '#1b74d8',
        cardBg: 'rgba(8, 43, 89, 0.34)',
        pillBg: 'rgba(10, 52, 108, 0.45)',
        border: 'rgba(255, 255, 255, 0.16)',
        textPrimary: '#ffffff',
        textSecondary: 'rgba(241, 245, 249, 0.84)',
        accent: '#fde047',
        isNight: false,
      };
    case 'partly-cloudy':
      return {
        pageBg: 'linear-gradient(180deg, #266db2 0%, #3880c2 36%, #245e99 100%)',
        themeColor: '#266db2',
        cardBg: 'rgba(10, 36, 68, 0.36)',
        pillBg: 'rgba(14, 48, 88, 0.48)',
        border: 'rgba(255, 255, 255, 0.15)',
        textPrimary: '#ffffff',
        textSecondary: 'rgba(241, 245, 249, 0.82)',
        accent: '#fde047',
        isNight: false,
      };
    case 'rain':
    case 'storm':
      return {
        pageBg: 'linear-gradient(180deg, #2a3e54 0%, #395069 38%, #223346 100%)',
        themeColor: '#2a3e54',
        cardBg: 'rgba(12, 23, 36, 0.48)',
        pillBg: 'rgba(16, 30, 46, 0.60)',
        border: 'rgba(147, 197, 253, 0.16)',
        textPrimary: '#f8fafc',
        textSecondary: 'rgba(226, 232, 240, 0.80)',
        accent: '#93c5fd',
        isNight: false,
      };
    case 'snow':
      return {
        pageBg: 'linear-gradient(180deg, #3c6b94 0%, #5182ab 38%, #335c80 100%)',
        themeColor: '#3c6b94',
        cardBg: 'rgba(12, 34, 56, 0.40)',
        pillBg: 'rgba(18, 46, 74, 0.52)',
        border: 'rgba(224, 242, 254, 0.18)',
        textPrimary: '#ffffff',
        textSecondary: 'rgba(240, 249, 255, 0.82)',
        accent: '#e0f2fe',
        isNight: false,
      };
    case 'cloudy':
    case 'fog':
    default:
      return {
        pageBg: 'linear-gradient(180deg, #455b73 0%, #576f87 38%, #3c5066 100%)',
        themeColor: '#455b73',
        cardBg: 'rgba(16, 28, 42, 0.40)',
        pillBg: 'rgba(20, 35, 52, 0.52)',
        border: 'rgba(255, 255, 255, 0.14)',
        textPrimary: '#f8fafc',
        textSecondary: 'rgba(226, 232, 240, 0.80)',
        accent: '#e2e8f0',
        isNight: false,
      };
  }
};

export const convertTemp = (celsius, unit = 'metric') => {
  if (celsius === null || celsius === undefined || Number.isNaN(Number(celsius))) return 0;
  return unit === 'imperial' ? (Number(celsius) * 9) / 5 + 32 : Number(celsius);
};

export const convertWindSpeed = (kmh, unit = 'metric') => {
  if (kmh === null || kmh === undefined || Number.isNaN(Number(kmh))) return 0;
  return unit === 'imperial' ? Number(kmh) * 0.621371 : Number(kmh);
};

export const degreesToCompass = (degrees, lang = 'en', short = false) => {
  if (degrees === null || degrees === undefined || Number.isNaN(Number(degrees))) return '-';
  const w = TRANSLATIONS[lang]?.windStrength || TRANSLATIONS.en.windStrength;
  const dirs = short ? w.compassShort : w.compass;
  const normalized = ((Number(degrees) % 360) + 360) % 360;
  const index = Math.round(normalized / 45) % 8;
  return dirs[index];
};

export const getWindStrengthLabel = (kmh, lang = 'en') => {
  const w = TRANSLATIONS[lang]?.windStrength || TRANSLATIONS.en.windStrength;
  const val = Number(kmh) || 0;
  if (val < 5) return w.calm;
  if (val < 20) return w.light;
  if (val < 40) return w.moderate;
  return w.strong;
};

export const getUVLevel = (uvIndex, lang = 'en') => {
  const t = TRANSLATIONS[lang]?.uvLevels || TRANSLATIONS.en.uvLevels;
  if (uvIndex === null || uvIndex === undefined || Number.isNaN(Number(uvIndex))) {
    return { label: '-', color: '#94a3b8' };
  }
  const val = Number(uvIndex);
  if (val <= 2) return { label: t.low, color: '#bbf7d0' };
  if (val <= 5) return { label: t.moderate, color: '#fde047' };
  if (val <= 7) return { label: t.high, color: '#fdba74' };
  if (val <= 10) return { label: t.veryHigh, color: '#fda4af' };
  return { label: t.extreme, color: '#d8b4fe' };
};

export const getAirQualityLevel = (aqi, lang = 'en') => {
  const t = TRANSLATIONS[lang]?.aqiLevels || TRANSLATIONS.en.aqiLevels;
  if (aqi === null || aqi === undefined || Number.isNaN(Number(aqi))) {
    return { label: '-', color: '#94a3b8' };
  }
  const val = Number(aqi);
  if (val <= 50) return { label: t.good, color: '#4ade80' };
  if (val <= 100) return { label: t.moderate, color: '#facc15' };
  if (val <= 150) return { label: t.sensitive, color: '#fb923c' };
  if (val <= 200) return { label: t.unhealthy, color: '#f87171' };
  if (val <= 300) return { label: t.veryUnhealthy, color: '#c084fc' };
  return { label: t.hazardous, color: '#fb7185' };
};

export const formatDayRow = (isoDate, index, lang = 'en') => {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  if (index === 0) return t.today;
  if (!isoDate || typeof isoDate !== 'string') return '';

  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;

  const utcDate = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2], 12, 0, 0));
  const locale = lang === 'ar' ? 'ar-u-nu-latn' : 'en-US';
  return new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(utcDate);
};

export const extractHHMM = (isoString) => {
  if (!isoString || typeof isoString !== 'string') return '--:--';
  const match = isoString.match(/T(\d{2}:\d{2})/);
  if (match) return match[1];
  const bareMatch = isoString.match(/^(\d{2}:\d{2})$/);
  return bareMatch ? bareMatch[1] : '--:--';
};

export const shiftHHMM = (hhmm, deltaMinutes) => {
  if (!hhmm || typeof hhmm !== 'string' || !hhmm.includes(':')) return '--:--';
  const [hStr, mStr] = hhmm.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return '--:--';
  const total = (((h * 60 + m + deltaMinutes) % 1440) + 1440) % 1440;
  const outH = String(Math.floor(total / 60)).padStart(2, '0');
  const outM = String(total % 60).padStart(2, '0');
  return `${outH}:${outM}`;
};

export const hhmmToMinutes = (hhmm) => {
  if (!hhmm || typeof hhmm !== 'string' || !hhmm.includes(':')) return null;
  const [h, m] = hhmm.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return null;
  return h * 60 + m;
};
