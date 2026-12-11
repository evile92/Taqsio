import React from 'react';

const STARS = [
  { top: '8%', left: '11%', size: 2, delay: '0s', opacity: 0.85 },
  { top: '14%', left: '26%', size: 1.5, delay: '0.6s', opacity: 0.6 },
  { top: '6%', left: '43%', size: 2.5, delay: '1.1s', opacity: 0.9 },
  { top: '20%', left: '57%', size: 1.5, delay: '1.8s', opacity: 0.55 },
  { top: '10%', left: '72%', size: 2, delay: '0.4s', opacity: 0.8 },
  { top: '16%', left: '88%', size: 2.5, delay: '1.4s', opacity: 0.85 },
  { top: '28%', left: '16%', size: 2, delay: '2.1s', opacity: 0.7 },
  { top: '34%', left: '35%', size: 1.5, delay: '0.9s', opacity: 0.5 },
  { top: '25%', left: '66%', size: 2, delay: '2.5s', opacity: 0.75 },
  { top: '31%', left: '81%', size: 1.5, delay: '1.2s', opacity: 0.6 },
  { top: '42%', left: '9%', size: 1.5, delay: '0.3s', opacity: 0.45 },
  { top: '46%', left: '49%', size: 2, delay: '1.7s', opacity: 0.55 },
  { top: '41%', left: '92%', size: 2, delay: '2.2s', opacity: 0.5 },
  { top: '54%', left: '24%', size: 1.5, delay: '0.8s', opacity: 0.4 },
  { top: '52%', left: '74%', size: 1.5, delay: '2.7s', opacity: 0.4 },
  { top: '12%', left: '94%', size: 1.5, delay: '0.5s', opacity: 0.65 },
  { top: '22%', left: '5%', size: 2, delay: '1.9s', opacity: 0.7 },
  { top: '36%', left: '54%', size: 1.5, delay: '2.9s', opacity: 0.45 },
];

const RAIN_STREAKS = [
  { left: '8%', delay: '0s', duration: '1.05s' },
  { left: '18%', delay: '0.35s', duration: '1.2s' },
  { left: '28%', delay: '0.7s', duration: '0.95s' },
  { left: '38%', delay: '0.15s', duration: '1.15s' },
  { left: '48%', delay: '0.55s', duration: '1.05s' },
  { left: '58%', delay: '0.25s', duration: '1.25s' },
  { left: '68%', delay: '0.8s', duration: '1.0s' },
  { left: '77%', delay: '0.4s', duration: '1.1s' },
  { left: '86%', delay: '0.65s', duration: '1.2s' },
  { left: '94%', delay: '0.1s', duration: '1.05s' },
];

const SNOW_FLAKES = [
  { left: '10%', delay: '0s', size: 4 },
  { left: '22%', delay: '1.1s', size: 3 },
  { left: '34%', delay: '2.2s', size: 4.5 },
  { left: '47%', delay: '0.6s', size: 3.5 },
  { left: '58%', delay: '1.7s', size: 4 },
  { left: '69%', delay: '2.8s', size: 3 },
  { left: '81%', delay: '0.9s', size: 4.5 },
  { left: '90%', delay: '2.0s', size: 3.5 },
];

const ATMOSPHERIC_CLOUD_PATH =
  'M22 68 C10 68 2 60 2 50 C2 41 8 34 17 32 C20 18 33 8 49 8 C64 8 76 17 81 30 C92 31 100 40 100 50 C100 60 92 68 82 68 Z';

export const WeatherScene = ({ weatherType = 'clear', isDay = true }) => {
  const isNight = !isDay;
  const showStars = isNight && ['clear', 'partly-cloudy'].includes(weatherType);
  const showFaintStars = isNight && ['cloudy', 'fog'].includes(weatherType);
  const showClouds = ['partly-cloudy', 'cloudy', 'fog', 'rain', 'storm', 'snow'].includes(weatherType);
  const showRain = ['rain', 'storm'].includes(weatherType);
  const showSnow = weatherType === 'snow';
  const showSunGlow = isDay && ['clear', 'partly-cloudy'].includes(weatherType);
  const showMoonGlow = isNight && weatherType === 'clear';

  const cloudFill = isNight
    ? 'rgba(148, 163, 184, 0.14)'
    : weatherType === 'rain' || weatherType === 'storm'
      ? 'rgba(226, 232, 240, 0.22)'
      : 'rgba(255, 255, 255, 0.24)';

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 h-[250px] overflow-hidden select-none"
      style={{
        maskImage: 'linear-gradient(to bottom, black 58%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to bottom, black 58%, transparent 100%)',
      }}
      aria-hidden="true"
    >
      {/* Night Stars */}
      {(showStars || showFaintStars) &&
        STARS.map((star, idx) => (
          <span
            key={idx}
            className="animate-twinkle absolute rounded-full bg-white"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: showFaintStars ? star.opacity * 0.35 : star.opacity,
              animationDelay: star.delay,
            }}
          />
        ))}

      {/* Subtle Moonlight Glow */}
      {showMoonGlow && (
        <div
          className="absolute -top-10 end-6 w-52 h-52 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(147,197,253,0.18) 0%, rgba(96,165,250,0.06) 50%, rgba(96,165,250,0) 75%)',
          }}
        />
      )}

      {/* Daytime Solar Glow */}
      {showSunGlow && (
        <div
          className="absolute -top-14 end-2 w-64 h-64 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(254,240,138,0.44) 0%, rgba(253,224,71,0.16) 46%, rgba(253,224,71,0) 74%)',
          }}
        />
      )}

      {/* Soft Feathered Clouds */}
      {showClouds && (
        <div
          className="animate-cloud-drift absolute inset-x-0 top-6 h-36 opacity-80"
          style={{ filter: 'blur(6px)' }}
        >
          <svg viewBox="0 0 420 120" className="w-full h-full" preserveAspectRatio="none" fill="none">
            <g transform="translate(26, 22) scale(1.25)">
              <path d={ATMOSPHERIC_CLOUD_PATH} fill={cloudFill} />
            </g>
            <g transform="translate(250, 14) scale(1.38)">
              <path d={ATMOSPHERIC_CLOUD_PATH} fill={cloudFill} />
            </g>
            {(weatherType === 'cloudy' || weatherType === 'fog' || weatherType === 'rain' || weatherType === 'storm') && (
              <g transform="translate(135, 34) scale(1.45)">
                <path d={ATMOSPHERIC_CLOUD_PATH} fill={cloudFill} />
              </g>
            )}
          </svg>
        </div>
      )}

      {/* Storm Flash */}
      {weatherType === 'storm' && (
        <div
          className="animate-flash absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 60% 20%, rgba(224, 242, 254, 0.30), transparent 65%)',
          }}
        />
      )}

      {/* Rain Streaks */}
      {showRain &&
        RAIN_STREAKS.map((drop, idx) => (
          <span
            key={idx}
            className="animate-rain-fall absolute top-8 w-[1.5px] h-5 rounded-full bg-sky-200/55"
            style={{
              left: drop.left,
              animationDelay: drop.delay,
              animationDuration: drop.duration,
            }}
          />
        ))}

      {/* Snowflakes */}
      {showSnow &&
        SNOW_FLAKES.map((flake, idx) => (
          <span
            key={idx}
            className="animate-snow-fall absolute top-8 rounded-full bg-white/80"
            style={{
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              animationDelay: flake.delay,
            }}
          />
        ))}
    </div>
  );
};
