import React from 'react';

const STARS = [
  { top: '6%', left: '8%', size: 1.5, delay: '0.2s', duration: '3.4s', opacity: 0.75 },
  { top: '11%', left: '16%', size: 2, delay: '1.1s', duration: '4.1s', opacity: 0.9, glow: true },
  { top: '7%', left: '25%', size: 1, delay: '0.6s', duration: '2.9s', opacity: 0.55 },
  { top: '16%', left: '33%', size: 1.5, delay: '1.8s', duration: '3.8s', opacity: 0.7 },
  { top: '5%', left: '42%', size: 2.5, delay: '0.4s', duration: '4.5s', opacity: 0.95, glow: true },
  { top: '13%', left: '51%', size: 1.5, delay: '2.2s', duration: '3.2s', opacity: 0.65 },
  { top: '8%', left: '61%', size: 2, delay: '0.9s', duration: '4.0s', opacity: 0.85, glow: true },
  { top: '18%', left: '70%', size: 1, delay: '1.5s', duration: '3.6s', opacity: 0.55 },
  { top: '7%', left: '79%', size: 2, delay: '2.7s', duration: '4.4s', opacity: 0.85, glow: true },
  { top: '14%', left: '88%', size: 1.5, delay: '0.3s', duration: '3.1s', opacity: 0.7 },
  { top: '10%', left: '95%', size: 2, delay: '1.9s', duration: '4.8s', opacity: 0.8 },
  { top: '23%', left: '6%', size: 2, delay: '1.4s', duration: '3.9s', opacity: 0.8, glow: true },
  { top: '28%', left: '14%', size: 1, delay: '0.7s', duration: '3.3s', opacity: 0.5 },
  { top: '25%', left: '24%', size: 1.5, delay: '2.4s', duration: '4.2s', opacity: 0.7 },
  { top: '32%', left: '36%', size: 2, delay: '0.5s', duration: '3.7s', opacity: 0.85, glow: true },
  { top: '27%', left: '47%', size: 1, delay: '1.7s', duration: '2.8s', opacity: 0.55 },
  { top: '31%', left: '64%', size: 1.5, delay: '2.9s', duration: '4.6s', opacity: 0.65 },
  { top: '26%', left: '76%', size: 1.5, delay: '0.8s', duration: '3.5s', opacity: 0.7 },
  { top: '30%', left: '86%', size: 2, delay: '1.6s', duration: '4.3s', opacity: 0.8, glow: true },
  { top: '24%', left: '93%', size: 1, delay: '2.1s', duration: '3.0s', opacity: 0.5 },
  { top: '39%', left: '11%', size: 1.5, delay: '1.2s', duration: '3.8s', opacity: 0.6 },
  { top: '44%', left: '21%', size: 2, delay: '2.5s', duration: '4.4s', opacity: 0.75 },
  { top: '41%', left: '31%', size: 1, delay: '0.4s', duration: '3.2s', opacity: 0.45 },
  { top: '48%', left: '43%', size: 1.5, delay: '1.9s', duration: '4.0s', opacity: 0.55 },
  { top: '42%', left: '58%', size: 2, delay: '0.9s', duration: '3.6s', opacity: 0.7, glow: true },
  { top: '46%', left: '69%', size: 1, delay: '2.3s', duration: '3.1s', opacity: 0.45 },
  { top: '40%', left: '81%', size: 1.5, delay: '1.0s', duration: '4.2s', opacity: 0.6 },
  { top: '49%', left: '91%', size: 1.5, delay: '2.8s', duration: '3.7s', opacity: 0.5 },
  { top: '56%', left: '17%', size: 1.5, delay: '0.6s', duration: '3.5s', opacity: 0.45 },
  { top: '60%', left: '29%', size: 1, delay: '1.4s', duration: '4.1s', opacity: 0.35 },
  { top: '55%', left: '52%', size: 1.5, delay: '2.0s', duration: '3.9s', opacity: 0.45 },
  { top: '58%', left: '74%', size: 1.5, delay: '0.3s', duration: '4.5s', opacity: 0.4 },
  { top: '64%', left: '39%', size: 1, delay: '1.7s', duration: '3.3s', opacity: 0.3 },
  { top: '63%', left: '84%', size: 1, delay: '2.6s', duration: '3.8s', opacity: 0.35 },
];

const RAIN_STREAKS = [
  { left: '7%', delay: '0s', duration: '1.0s', height: 22 },
  { left: '15%', delay: '0.45s', duration: '1.15s', height: 18 },
  { left: '24%', delay: '0.2s', duration: '0.95s', height: 24 },
  { left: '33%', delay: '0.7s', duration: '1.1s', height: 20 },
  { left: '42%', delay: '0.1s', duration: '1.05s', height: 22 },
  { left: '51%', delay: '0.55s', duration: '1.2s', height: 18 },
  { left: '60%', delay: '0.3s', duration: '1.0s', height: 24 },
  { left: '69%', delay: '0.8s', duration: '1.1s', height: 20 },
  { left: '78%', delay: '0.25s', duration: '0.95s', height: 22 },
  { left: '86%', delay: '0.6s', duration: '1.15s', height: 19 },
  { left: '93%', delay: '0.4s', duration: '1.05s', height: 21 },
];

const SNOW_FLAKES = [
  { left: '9%', delay: '0s', size: 4 },
  { left: '20%', delay: '1.2s', size: 3 },
  { left: '31%', delay: '2.3s', size: 4.5 },
  { left: '44%', delay: '0.6s', size: 3.5 },
  { left: '56%', delay: '1.8s', size: 4 },
  { left: '68%', delay: '2.9s', size: 3 },
  { left: '79%', delay: '0.9s', size: 4.5 },
  { left: '90%', delay: '2.1s', size: 3.5 },
];

const SOFT_CLOUD_PATH =
  'M34 62 C18 62 6 52 6 39 C6 28 14 19 25 17 C30 7 43 1 58 2 C72 2 84 10 89 22 C102 22 112 31 112 43 C112 54 102 62 88 62 Z';

export const WeatherScene = ({ weatherType = 'clear', isDay = true }) => {
  const isNight = !isDay;
  const showStars = isNight && ['clear', 'partly-cloudy'].includes(weatherType);
  const showFaintStars = isNight && ['cloudy', 'fog'].includes(weatherType);
  const showMoon = isNight && ['clear', 'partly-cloudy'].includes(weatherType);
  const showClouds = ['partly-cloudy', 'cloudy', 'fog', 'rain', 'storm', 'snow'].includes(weatherType);
  const showDenseClouds = ['cloudy', 'fog', 'rain', 'storm'].includes(weatherType);
  const showRain = ['rain', 'storm'].includes(weatherType);
  const showSnow = weatherType === 'snow';
  const showSunGlow = isDay && ['clear', 'partly-cloudy'].includes(weatherType);

  const cloudTopColor = isNight
    ? 'rgba(186, 210, 235, 0.16)'
    : weatherType === 'rain' || weatherType === 'storm'
      ? 'rgba(226, 232, 240, 0.28)'
      : 'rgba(255, 255, 255, 0.34)';

  const cloudBottomColor = isNight
    ? 'rgba(100, 130, 165, 0.05)'
    : weatherType === 'rain' || weatherType === 'storm'
      ? 'rgba(148, 175, 205, 0.10)'
      : 'rgba(191, 224, 255, 0.12)';

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 h-[260px] overflow-hidden select-none"
      style={{
        maskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)',
      }}
      aria-hidden="true"
    >
      {/* Night Starfield */}
      {(showStars || showFaintStars) && (
        <>
          {STARS.map((star, idx) => (
            <span
              key={idx}
              className="animate-twinkle absolute rounded-full bg-white"
              style={{
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
                opacity: showFaintStars ? star.opacity * 0.3 : star.opacity,
                boxShadow: !showFaintStars && star.glow ? '0 0 6px rgba(224, 242, 254, 0.8)' : undefined,
                animationDelay: star.delay,
                animationDuration: star.duration,
              }}
            />
          ))}
          {showStars && (
            <>
              <svg
                viewBox="0 0 16 16"
                className="animate-twinkle absolute top-[18%] left-[21%] w-3 h-3 text-sky-100/85"
                style={{ animationDelay: '0.9s', animationDuration: '4.2s' }}
                fill="currentColor"
              >
                <path d="M8 0 L9.6 6.4 L16 8 L9.6 9.6 L8 16 L6.4 9.6 L0 8 L6.4 6.4 Z" />
              </svg>
              <svg
                viewBox="0 0 16 16"
                className="animate-twinkle absolute top-[13%] left-[72%] w-2.5 h-2.5 text-sky-100/75"
                style={{ animationDelay: '2.1s', animationDuration: '3.6s' }}
                fill="currentColor"
              >
                <path d="M8 0 L9.6 6.4 L16 8 L9.6 9.6 L8 16 L6.4 9.6 L0 8 L6.4 6.4 Z" />
              </svg>
            </>
          )}
        </>
      )}

      {/* Subtle Top-Corner Sky Crescent Moon */}
      {showMoon && (
        <div className="pointer-events-none absolute -top-3 end-[-12px] flex items-center justify-center">
          <div
            className="absolute w-56 h-56 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(147,197,253,0.20) 0%, rgba(96,165,250,0.06) 52%, rgba(96,165,250,0) 76%)',
            }}
          />
          <svg width="92" height="92" viewBox="0 0 48 48" fill="none" className="relative opacity-45">
            <defs>
              <mask id="scene-moon-mask">
                <rect x="0" y="0" width="48" height="48" fill="black" />
                <circle cx="23" cy="24" r="15" fill="white" />
                <circle cx="31" cy="18.5" r="12.2" fill="black" />
              </mask>
              <linearGradient id="scene-moon-grad" x1="15%" y1="15%" x2="85%" y2="90%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="45%" stopColor="#dbeafe" />
                <stop offset="100%" stopColor="#60a5fa" />
              </linearGradient>
            </defs>
            <circle
              cx="23"
              cy="24"
              r="15"
              fill="url(#scene-moon-grad)"
              mask="url(#scene-moon-mask)"
            />
          </svg>
        </div>
      )}

      {/* Subtle Top-Corner Luminous Daytime Sun */}
      {showSunGlow && (
        <div className="pointer-events-none absolute -top-6 end-[-18px] flex items-center justify-center">
          <div
            className="absolute w-80 h-80 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(254,249,195,0.44) 0%, rgba(253,224,71,0.20) 36%, rgba(251,191,36,0.06) 62%, rgba(251,191,36,0) 78%)',
            }}
          />
          <svg width="104" height="104" viewBox="0 0 48 48" fill="none" className="relative opacity-55">
            <defs>
              <radialGradient id="scene-sun-orb" cx="35%" cy="30%" r="72%">
                <stop offset="0%" stopColor="#fffde7" />
                <stop offset="45%" stopColor="#fde047" />
                <stop offset="100%" stopColor="#f59e0b" />
              </radialGradient>
            </defs>
            <circle cx="24" cy="24" r="16" fill="url(#scene-sun-orb)" />
          </svg>
        </div>
      )}

      {/* Unstretched Drifting Atmospheric Clouds */}
      {showClouds && (
        <div className="animate-cloud-drift absolute inset-x-0 top-12 h-32">
          <svg viewBox="0 0 120 68" className="absolute top-2 start-3 w-36 h-auto opacity-80" fill="none">
            <defs>
              <linearGradient id="scene-cloud-left" x1="20%" y1="0%" x2="60%" y2="100%">
                <stop offset="0%" stopColor={cloudTopColor} />
                <stop offset="100%" stopColor={cloudBottomColor} />
              </linearGradient>
            </defs>
            <path d={SOFT_CLOUD_PATH} fill="url(#scene-cloud-left)" />
          </svg>

          <svg viewBox="0 0 120 68" className="absolute top-0 end-4 w-44 h-auto opacity-85" fill="none">
            <defs>
              <linearGradient id="scene-cloud-right" x1="20%" y1="0%" x2="60%" y2="100%">
                <stop offset="0%" stopColor={cloudTopColor} />
                <stop offset="100%" stopColor={cloudBottomColor} />
              </linearGradient>
            </defs>
            <path d={SOFT_CLOUD_PATH} fill="url(#scene-cloud-right)" />
          </svg>

          {showDenseClouds && (
            <svg
              viewBox="0 0 120 68"
              className="absolute top-5 left-1/2 -translate-x-1/2 w-48 h-auto opacity-75"
              fill="none"
            >
              <defs>
                <linearGradient id="scene-cloud-mid" x1="20%" y1="0%" x2="60%" y2="100%">
                  <stop offset="0%" stopColor={cloudTopColor} />
                  <stop offset="100%" stopColor={cloudBottomColor} />
                </linearGradient>
              </defs>
              <path d={SOFT_CLOUD_PATH} fill="url(#scene-cloud-mid)" />
            </svg>
          )}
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

      {/* Angled Rain Streaks */}
      {showRain &&
        RAIN_STREAKS.map((drop, idx) => (
          <span
            key={idx}
            className="animate-rain-fall absolute top-8 w-[1.5px] rounded-full bg-sky-100/55"
            style={{
              left: drop.left,
              height: `${drop.height}px`,
              transform: 'rotate(10deg)',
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
