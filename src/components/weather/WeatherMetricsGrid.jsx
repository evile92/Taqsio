import React from 'react';
import { TRANSLATIONS } from '../../constants/translations';
import {
  convertTemp,
  convertWindSpeed,
  degreesToCompass,
  extractHHMM,
  getAirQualityLevel,
  getUVLevel,
  getWindStrengthLabel,
  hhmmToMinutes,
  shiftHHMM,
} from '../../utils/weatherHelpers';

const buildScallopedPath = (cx, cy, outerR, innerR, points = 12) => {
  let d = '';
  for (let i = 0; i < points * 2; i += 1) {
    const angle = (i * Math.PI) / points;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    d += `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)} `;
  }
  return `${d}Z`;
};

const polarToCartesian = (cx, cy, r, angleDeg) => {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
};

const describeArc = (cx, cy, r, startAngle, endAngle) => {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
};

export const WeatherMetricsGrid = ({ current, lang, unit, skyTheme }) => {
  if (!current) return null;

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  // Wind
  const windSpeed = Math.round(convertWindSpeed(current.wind, unit));
  const windUnit = unit === 'imperial' ? 'mph' : 'km/h';
  const windStrength = getWindStrengthLabel(current.wind, lang);
  const windCompass = degreesToCompass(current.windDirection, lang);
  const northLabel = t.windStrength.compassShort[0] || 'N';
  const arrowAngle = ((Number(current.windDirection ?? 0) + 180) % 360);

  // Humidity & Dew point
  const humidity = Math.min(100, Math.max(0, Math.round(current.humidity ?? 0)));
  const dewPointCelsius = current.dewPoint ?? current.temp - (100 - humidity) / 5;
  const dewPoint = Math.round(convertTemp(dewPointCelsius, unit));
  const humidityTopPercent = 100 - humidity;

  // UV Index
  const uv = Math.max(0, Number(current.uvIndex ?? 0));
  const uvRounded = Math.round(uv);
  const uvLevel = getUVLevel(uv, lang);
  const uvRatio = Math.min(1, Math.max(0, uv / 11));
  const uvMarkerTop = 100 - uvRatio * 100;

  // Pressure
  const pressure = Math.round(current.pressure ?? 1013);
  const formattedPressure = new Intl.NumberFormat('en-US').format(pressure);
  const pressureRatio = Math.min(1, Math.max(0, (pressure - 970) / (1050 - 970)));
  const pressureEndAngle = -135 + pressureRatio * 270;
  const pressureDot = polarToCartesian(34, 34, 22, pressureEndAngle);

  // Sunrise & Sunset
  const sunrise = current.sunrise || '--:--';
  const sunset = current.sunset || '--:--';
  const dawn = shiftHHMM(sunrise, -29);
  const dusk = shiftHHMM(sunset, 28);

  const nowHHMM = extractHHMM(current.localTime);
  const nowMins = hhmmToMinutes(nowHHMM);
  const riseMins = hhmmToMinutes(sunrise);
  const setMins = hhmmToMinutes(sunset);

  const isDaytimeSun =
    nowMins !== null && riseMins !== null && setMins !== null && nowMins >= riseMins && nowMins <= setMins;

  let sunX = 110;
  let sunY = 16;
  let dayProgress = 0;

  if (nowMins !== null && riseMins !== null && setMins !== null) {
    if (isDaytimeSun) {
      dayProgress = (nowMins - riseMins) / Math.max(1, setMins - riseMins);
      sunX = 55 + dayProgress * 110;
      sunY = 48 - Math.sin(dayProgress * Math.PI) * 32;
    } else if (nowMins < riseMins) {
      const preRatio = Math.min(1, Math.max(0, (riseMins - nowMins) / 180));
      sunX = 55 - preRatio * 42;
      sunY = 48 + Math.sin(preRatio * (Math.PI / 2)) * 16;
      dayProgress = 0;
    } else {
      const postRatio = Math.min(1, Math.max(0, (nowMins - setMins) / 180));
      sunX = 165 + postRatio * 42;
      sunY = 48 + Math.sin(postRatio * (Math.PI / 2)) * 16;
      dayProgress = 1;
    }
  }

  // Build sunlit fill path up to sunX during daytime
  const buildDayFillPath = () => {
    const endRatio = Math.min(1, Math.max(0, dayProgress));
    if (endRatio <= 0) return '';
    const steps = 20;
    let d = 'M 55 48 ';
    for (let i = 0; i <= steps; i += 1) {
      const r = (i / steps) * endRatio;
      const x = 55 + r * 110;
      const y = 48 - Math.sin(r * Math.PI) * 32;
      d += `L ${x.toFixed(2)} ${y.toFixed(2)} `;
    }
    const lastX = 55 + endRatio * 110;
    d += `L ${lastX.toFixed(2)} 48 Z`;
    return d;
  };

  const cardStyle = {
    backgroundColor: skyTheme.cardBg,
    border: `1px solid ${skyTheme.border}`,
  };

  // Air Quality
  const airQuality = current.airQuality;
  const aqiLevel = airQuality ? getAirQualityLevel(airQuality.aqi, lang) : null;
  const aqiMarkerLeft = airQuality
    ? Math.min(98, Math.max(2, (airQuality.aqi / 300) * 100))
    : 2;

  return (
    <section className="w-full mt-6">
      <h2 className="text-base font-medium mb-3">{t.currentConditions}</h2>

      {/* 2x2 Condition Cards */}
      <div className="grid grid-cols-2 gap-3">
        {/* Wind Card */}
        <div
          className="rounded-3xl p-4 flex flex-col justify-between min-h-[146px] transition-colors duration-500"
          style={cardStyle}
        >
          <span className="text-xs font-medium opacity-80">{t.wind}</span>

          <div className="flex items-end justify-between gap-2 mt-2">
            <div className="min-w-0">
              <div className="flex items-baseline gap-1">
                <span dir="ltr" className="text-2xl font-normal tabular-nums">
                  {windSpeed}
                </span>
                <span className="text-xs opacity-80">{windUnit}</span>
              </div>
              <p className="text-[11px] opacity-75 leading-snug mt-1">
                {windStrength} • {t.windStrength.from} {windCompass}
              </p>
            </div>

            <div className="flex flex-col items-center flex-shrink-0">
              <span className="text-[10px] opacity-70 leading-none mb-0.5">{northLabel}</span>
              <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
                <circle
                  cx="26"
                  cy="26"
                  r="19"
                  fill="none"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
                <g transform={`rotate(${arrowAngle} 26 26)`}>
                  <path
                    d="M26 11 C28 11 35 28 34 32 C33 35 28 33 26 33 C24 33 19 35 18 32 C17 28 24 11 26 11 Z"
                    fill="#cfe6ff"
                  />
                  <circle cx="26" cy="11" r="2" fill="#ffffff" />
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* Humidity Card */}
        <div
          className="rounded-3xl p-4 flex flex-col justify-between min-h-[146px] transition-colors duration-500"
          style={cardStyle}
        >
          <span className="text-xs font-medium opacity-80">{t.humidity}</span>

          <div className="flex items-end justify-between gap-2 mt-2">
            <div className="min-w-0">
              <span dir="ltr" className="text-2xl font-normal tabular-nums block">
                {humidity}%
              </span>
              <p className="text-[11px] opacity-75 leading-snug mt-1">
                {t.dewPoint}{' '}
                <bdi dir="ltr" className="tabular-nums">
                  {dewPoint}°
                </bdi>
              </p>
            </div>

            <div className="flex flex-col items-center flex-shrink-0">
              <span dir="ltr" className="text-[10px] opacity-70 tabular-nums mb-1">
                100
              </span>
              <div className="relative flex items-center">
                <span
                  className="absolute -start-2.5 w-0 h-0 border-y-[3.5px] border-y-transparent border-s-[5px] border-s-white/85"
                  style={{ top: `calc(${humidityTopPercent}% - 3px)` }}
                />
                <div className="w-5 h-12 rounded-full bg-white/15 overflow-hidden relative">
                  <div
                    className="absolute bottom-0 inset-x-0 rounded-full transition-all duration-500"
                    style={{
                      height: `${humidity}%`,
                      background: 'linear-gradient(180deg, #fde68a 0%, #f59e0b 100%)',
                    }}
                  />
                </div>
              </div>
              <span dir="ltr" className="text-[10px] opacity-70 tabular-nums mt-1">
                0
              </span>
            </div>
          </div>
        </div>

        {/* UV Index Card */}
        <div
          className="rounded-3xl p-4 flex flex-col justify-between min-h-[146px] transition-colors duration-500"
          style={cardStyle}
        >
          <span className="text-xs font-medium opacity-80">{t.uvIndex}</span>

          <div className="flex items-end justify-between gap-2 mt-2">
            <div className="min-w-0">
              <span dir="ltr" className="text-2xl font-normal tabular-nums block">
                {uvRounded}
              </span>
              <p className="text-[11px] opacity-75 leading-snug mt-1">{uvLevel.label}</p>
            </div>

            <div className="flex flex-col items-center flex-shrink-0">
              <span dir="ltr" className="text-[10px] opacity-70 tabular-nums mb-0.5">
                11+
              </span>
              <div className="relative flex items-center">
                <span
                  className="absolute -start-2.5 w-0 h-0 border-y-[3.5px] border-y-transparent border-s-[5px] border-s-white/85"
                  style={{ top: `calc(${uvMarkerTop}% - 3px)` }}
                />
                <svg width="42" height="42" viewBox="0 0 42 42" aria-hidden="true">
                  <path d={buildScallopedPath(21, 21, 18, 15.5, 12)} fill={uvLevel.color} />
                </svg>
              </div>
              <span dir="ltr" className="text-[10px] opacity-70 tabular-nums mt-0.5">
                0
              </span>
            </div>
          </div>
        </div>

        {/* Pressure Card */}
        <div
          className="rounded-3xl p-4 flex flex-col justify-between min-h-[146px] transition-colors duration-500"
          style={cardStyle}
        >
          <span className="text-xs font-medium opacity-80">{t.pressure}</span>

          <div className="flex items-end justify-between gap-2 mt-2">
            <div className="min-w-0">
              <span dir="ltr" className="text-2xl font-normal tabular-nums block">
                {formattedPressure}
              </span>
              <p className="text-[11px] opacity-75 leading-snug mt-1">{t.mBar}</p>
            </div>

            <div className="flex flex-col items-center flex-shrink-0">
              <svg width="68" height="54" viewBox="0 0 68 54" aria-hidden="true">
                <path
                  d={describeArc(34, 34, 22, -135, 135)}
                  fill="none"
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <path
                  d={describeArc(34, 34, 22, -135, pressureEndAngle)}
                  fill="none"
                  stroke="#93c5fd"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <circle cx={pressureDot.x} cy={pressureDot.y} r="3.5" fill="#e0f2fe" />
              </svg>
              <div className="flex items-center justify-between w-14 -mt-1 text-[10px] opacity-70">
                <span>{t.pressureLow}</span>
                <span>{t.pressureHigh}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sunrise & Sunset Card */}
      <div
        className="w-full rounded-3xl p-4 mt-3 transition-colors duration-500"
        style={cardStyle}
      >
        <p className="text-xs font-medium opacity-80 mb-3">{t.sunriseSunset}</p>

        <div className="flex items-center justify-between gap-4">
          <div className="space-y-3 flex-shrink-0">
            <div>
              <p className="text-[11px] opacity-70">{t.sunrise}</p>
              <p dir="ltr" className="text-xl font-normal tabular-nums mt-0.5">
                {sunrise}
              </p>
            </div>
            <div>
              <p className="text-[11px] opacity-70">{t.sunset}</p>
              <p dir="ltr" className="text-xl font-normal tabular-nums mt-0.5">
                {sunset}
              </p>
            </div>
          </div>

          <div className="flex-1 max-w-[220px]">
            <svg viewBox="0 0 220 82" className="w-full h-auto" aria-hidden="true">
              {/* Horizon Line */}
              <line
                x1="10"
                y1="48"
                x2="210"
                y2="48"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.2"
              />

              {/* Twilight Pre-Dawn & Post-Dusk Shade */}
              <path
                d="M10 48 L10 64 Q32 64 55 48 Z"
                fill="rgba(56, 189, 248, 0.22)"
              />

              {/* Daylight Elapsed Area */}
              {dayProgress > 0 && (
                <path d={buildDayFillPath()} fill="rgba(147, 197, 253, 0.55)" />
              )}

              {/* Full Sun Curve */}
              <path
                d="M10 64 Q32 64 55 48 Q110 -14 165 48 Q188 64 210 64"
                fill="none"
                stroke="rgba(147, 197, 253, 0.50)"
                strokeWidth="1.5"
              />

              {/* Sun/Moon Marker Dot */}
              <circle
                cx={sunX}
                cy={sunY}
                r="6"
                fill={isDaytimeSun ? '#facc15' : '#93c5fd'}
                stroke="rgba(255,255,255,0.85)"
                strokeWidth="1.5"
              />
            </svg>

            <div className="flex items-center justify-between text-[11px] mt-1 px-1">
              <div>
                <p className="opacity-70">{t.dawn}</p>
                <p dir="ltr" className="font-medium tabular-nums">
                  {dawn}
                </p>
              </div>
              <div className="text-end">
                <p className="opacity-70">{t.dusk}</p>
                <p dir="ltr" className="font-medium tabular-nums">
                  {dusk}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Air Quality Card */}
      {airQuality && aqiLevel && (
        <div
          className="w-full rounded-3xl p-4 mt-3 transition-colors duration-500"
          style={cardStyle}
        >
          <p className="text-xs font-medium opacity-80 mb-3">{t.airQuality}</p>

          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
            <div className="flex items-baseline gap-2.5 min-w-0">
              <span dir="ltr" className="text-2xl font-normal tabular-nums">
                {airQuality.aqi}
              </span>
              <div className="flex items-center gap-1.5 min-w-0">
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: aqiLevel.color }}
                />
                <span className="text-xs opacity-85">{aqiLevel.label}</span>
              </div>
            </div>

            {(airQuality.pm25 !== null || airQuality.pm10 !== null) && (
              <div dir="ltr" className="flex items-center gap-2 flex-shrink-0">
                {airQuality.pm25 !== null && (
                  <div className="px-2.5 py-1 rounded-xl bg-white/10 text-[11px] tabular-nums">
                    <span className="opacity-70 me-1">PM2.5</span>
                    <span className="font-medium">{Number(airQuality.pm25.toFixed(1))}</span>
                    <span className="opacity-60 ms-0.5 text-[10px]">µg/m³</span>
                  </div>
                )}
                {airQuality.pm10 !== null && (
                  <div className="px-2.5 py-1 rounded-xl bg-white/10 text-[11px] tabular-nums">
                    <span className="opacity-70 me-1">PM10</span>
                    <span className="font-medium">{Number(airQuality.pm10.toFixed(1))}</span>
                    <span className="opacity-60 ms-0.5 text-[10px]">µg/m³</span>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="mt-3.5">
            <div
              dir="ltr"
              className="h-2 w-full rounded-full relative"
              style={{
                background:
                  'linear-gradient(90deg, #4ade80 0%, #facc15 20%, #fb923c 42%, #f87171 64%, #c084fc 84%, #e11d48 100%)',
              }}
            >
              <span
                className="w-3.5 h-3.5 rounded-full bg-white border-2 border-slate-900/50 shadow-sm absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-500"
                style={{ left: `${aqiMarkerLeft}%` }}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
