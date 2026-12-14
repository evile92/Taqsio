import React, { useMemo } from 'react';
import { getMoonPhase } from '../../utils/moonPhase';
import { MoonDisc } from './MoonDisc';

const STARS = [
  { top: '3%', left: '7%', size: 1.5, delay: '0.2s', duration: '3.4s', opacity: 0.75 },
  { top: '7%', left: '16%', size: 2, delay: '1.1s', duration: '4.1s', opacity: 0.9, glow: true },
  { top: '5%', left: '26%', size: 1, delay: '0.6s', duration: '2.9s', opacity: 0.55 },
  { top: '11%', left: '34%', size: 1.5, delay: '1.8s', duration: '3.8s', opacity: 0.7 },
  { top: '4%', left: '44%', size: 2.5, delay: '0.4s', duration: '4.5s', opacity: 0.95, glow: true },
  { top: '9%', left: '53%', size: 1.5, delay: '2.2s', duration: '3.2s', opacity: 0.65 },
  { top: '6%', left: '63%', size: 2, delay: '0.9s', duration: '4.0s', opacity: 0.85, glow: true },
  { top: '13%', left: '72%', size: 1, delay: '1.5s', duration: '3.6s', opacity: 0.55 },
  { top: '5%', left: '81%', size: 2, delay: '2.7s', duration: '4.4s', opacity: 0.85, glow: true },
  { top: '10%', left: '90%', size: 1.5, delay: '0.3s', duration: '3.1s', opacity: 0.7 },
  { top: '16%', left: '5%', size: 2, delay: '1.4s', duration: '3.9s', opacity: 0.8, glow: true },
  { top: '20%', left: '15%', size: 1, delay: '0.7s', duration: '3.3s', opacity: 0.5 },
  { top: '18%', left: '25%', size: 1.5, delay: '2.4s', duration: '4.2s', opacity: 0.7 },
  { top: '23%', left: '38%', size: 2, delay: '0.5s', duration: '3.7s', opacity: 0.85, glow: true },
  { top: '19%', left: '49%', size: 1, delay: '1.7s', duration: '2.8s', opacity: 0.55 },
  { top: '22%', left: '65%', size: 1.5, delay: '2.9s', duration: '4.6s', opacity: 0.65 },
  { top: '17%', left: '78%', size: 1.5, delay: '0.8s', duration: '3.5s', opacity: 0.7 },
  { top: '21%', left: '88%', size: 2, delay: '1.6s', duration: '4.3s', opacity: 0.8, glow: true },
  { top: '27%', left: '10%', size: 1.5, delay: '1.2s', duration: '3.8s', opacity: 0.65 },
  { top: '31%', left: '22%', size: 2, delay: '2.5s', duration: '4.4s', opacity: 0.8, glow: true },
  { top: '29%', left: '33%', size: 1, delay: '0.4s', duration: '3.2s', opacity: 0.5 },
  { top: '34%', left: '45%', size: 1.5, delay: '1.9s', duration: '4.0s', opacity: 0.65 },
  { top: '30%', left: '59%', size: 2, delay: '0.9s', duration: '3.6s', opacity: 0.75, glow: true },
  { top: '35%', left: '71%', size: 1, delay: '2.3s', duration: '3.1s', opacity: 0.5 },
  { top: '32%', left: '84%', size: 1.5, delay: '1.0s', duration: '4.2s', opacity: 0.7 },
  { top: '37%', left: '94%', size: 1.5, delay: '2.8s', duration: '3.7s', opacity: 0.6 },
  { top: '42%', left: '6%', size: 1.5, delay: '0.6s', duration: '3.5s', opacity: 0.65 },
  { top: '46%', left: '18%', size: 2, delay: '1.4s', duration: '4.1s', opacity: 0.8, glow: true },
  { top: '44%', left: '31%', size: 1, delay: '2.0s', duration: '3.9s', opacity: 0.5 },
  { top: '48%', left: '54%', size: 1.5, delay: '0.3s', duration: '4.5s', opacity: 0.6 },
  { top: '45%', left: '76%', size: 2, delay: '1.7s', duration: '3.3s', opacity: 0.75, glow: true },
  { top: '50%', left: '91%', size: 1, delay: '2.6s', duration: '3.8s', opacity: 0.55 },
  { top: '54%', left: '11%', size: 1.5, delay: '0.9s', duration: '4.0s', opacity: 0.6 },
  { top: '58%', left: '27%', size: 2, delay: '2.1s', duration: '3.4s', opacity: 0.75, glow: true },
  { top: '56%', left: '42%', size: 1.5, delay: '1.3s', duration: '4.3s', opacity: 0.55 },
  { top: '61%', left: '62%', size: 1, delay: '0.5s', duration: '3.2s', opacity: 0.5 },
  { top: '59%', left: '83%', size: 1.5, delay: '2.4s', duration: '3.9s', opacity: 0.7 },
  { top: '66%', left: '8%', size: 2, delay: '1.6s', duration: '4.2s', opacity: 0.75, glow: true },
  { top: '69%', left: '21%', size: 1, delay: '0.4s', duration: '3.6s', opacity: 0.45 },
  { top: '67%', left: '36%', size: 1.5, delay: '2.8s', duration: '4.4s', opacity: 0.65 },
  { top: '72%', left: '51%', size: 2, delay: '1.0s', duration: '3.5s', opacity: 0.7, glow: true },
  { top: '68%', left: '73%', size: 1.5, delay: '1.9s', duration: '4.1s', opacity: 0.6 },
  { top: '74%', left: '89%', size: 1.5, delay: '0.7s', duration: '3.3s', opacity: 0.65 },
  { top: '79%', left: '14%', size: 1.5, delay: '2.2s', duration: '3.8s', opacity: 0.6 },
  { top: '83%', left: '29%', size: 2, delay: '0.8s', duration: '4.5s', opacity: 0.75, glow: true },
  { top: '81%', left: '46%', size: 1, delay: '1.5s', duration: '3.1s', opacity: 0.5 },
  { top: '85%', left: '66%', size: 1.5, delay: '2.6s', duration: '4.0s', opacity: 0.65 },
  { top: '82%', left: '81%', size: 2, delay: '0.3s', duration: '3.7s', opacity: 0.7, glow: true },
  { top: '89%', left: '9%', size: 1.5, delay: '1.8s', duration: '4.2s', opacity: 0.55 },
  { top: '92%', left: '39%', size: 1.5, delay: '0.6s', duration: '3.4s', opacity: 0.6 },
  { top: '94%', left: '58%', size: 2, delay: '2.3s', duration: '4.3s', opacity: 0.7, glow: true },
  { top: '96%', left: '77%', size: 1.5, delay: '1.1s', duration: '3.6s', opacity: 0.55 },
];

const RAIN_STREAKS = [
  { left: '3%', delay: '-0.2s', duration: '1.55s', height: 22 },
  { left: '8%', delay: '-1.1s', duration: '1.85s', height: 18 },
  { left: '12%', delay: '-0.6s', duration: '1.45s', height: 24 },
  { left: '17%', delay: '-1.4s', duration: '2.05s', height: 20 },
  { left: '22%', delay: '-0.4s', duration: '1.65s', height: 22 },
  { left: '27%', delay: '-1.7s', duration: '1.90s', height: 18 },
  { left: '31%', delay: '-0.9s', duration: '1.50s', height: 24 },
  { left: '36%', delay: '-0.1s', duration: '2.10s', height: 20 },
  { left: '41%', delay: '-1.3s', duration: '1.70s', height: 22 },
  { left: '46%', delay: '-0.7s', duration: '1.60s', height: 19 },
  { left: '50%', delay: '-1.8s', duration: '2.00s', height: 23 },
  { left: '55%', delay: '-0.3s', duration: '1.45s', height: 20 },
  { left: '60%', delay: '-1.2s', duration: '1.80s', height: 22 },
  { left: '64%', delay: '-0.5s', duration: '2.15s', height: 18 },
  { left: '69%', delay: '-1.5s', duration: '1.65s', height: 24 },
  { left: '74%', delay: '-0.8s', duration: '1.95s', height: 19 },
  { left: '79%', delay: '-1.6s', duration: '1.55s', height: 22 },
  { left: '83%', delay: '-0.4s', duration: '2.05s', height: 20 },
  { left: '88%', delay: '-1.0s', duration: '1.75s', height: 24 },
  { left: '92%', delay: '-0.2s', duration: '1.50s', height: 18 },
  { left: '96%', delay: '-1.3s', duration: '1.90s', height: 21 },
];

const SNOW_FLAKES = [
  { left: '3%', delay: '-0.5s', duration: '6.2s', size: 4 },
  { left: '8%', delay: '-3.8s', duration: '7.8s', size: 3 },
  { left: '13%', delay: '-1.9s', duration: '6.5s', size: 4.5 },
  { left: '18%', delay: '-5.2s', duration: '8.4s', size: 3.5 },
  { left: '23%', delay: '-2.6s', duration: '5.9s', size: 4 },
  { left: '28%', delay: '-6.4s', duration: '7.4s', size: 3 },
  { left: '33%', delay: '-1.1s', duration: '8.8s', size: 4.5 },
  { left: '38%', delay: '-4.3s', duration: '6.1s', size: 3.5 },
  { left: '43%', delay: '-0.8s', duration: '7.2s', size: 4 },
  { left: '48%', delay: '-5.7s', duration: '8.1s', size: 3 },
  { left: '53%', delay: '-2.2s', duration: '6.4s', size: 4.5 },
  { left: '58%', delay: '-4.9s', duration: '7.6s', size: 3.5 },
  { left: '63%', delay: '-1.5s', duration: '5.7s', size: 4 },
  { left: '68%', delay: '-6.9s', duration: '8.9s', size: 3 },
  { left: '73%', delay: '-3.1s', duration: '6.7s', size: 4.5 },
  { left: '78%', delay: '-0.4s', duration: '7.9s', size: 3.5 },
  { left: '83%', delay: '-4.6s', duration: '6.0s', size: 4 },
  { left: '88%', delay: '-2.0s', duration: '8.3s', size: 3 },
  { left: '93%', delay: '-5.4s', duration: '7.0s', size: 4.5 },
  { left: '97%', delay: '-1.3s', duration: '6.3s', size: 3.5 },
];

const SOFT_CLOUD_PATH =
  'M34 62 C18 62 6 52 6 39 C6 28 14 19 25 17 C30 7 43 1 58 2 C72 2 84 10 89 22 C102 22 112 31 112 43 C112 54 102 62 88 62 Z';

export const WeatherScene = ({ weatherType = 'clear', isDay = true, latitude = 24, date }) => {
  const isNight = !isDay;
  const moon = useMemo(() => getMoonPhase(date, latitude), [date, latitude]);
  const haloInnerAlpha = (0.10 + moon.illumination * 0.18).toFixed(2);
  const haloMidAlpha = (0.03 + moon.illumination * 0.07).toFixed(2);
  const moonOpacity = Number((0.40 + moon.illumination * 0.24).toFixed(2));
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
    <>
      {/* Full-Viewport Night Stars, Rain & Snow */}
      <div
        className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none"
        aria-hidden="true"
      >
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
                  className="animate-twinkle absolute top-[12%] left-[21%] w-3 h-3 text-sky-100/85"
                  style={{ animationDelay: '0.9s', animationDuration: '4.2s' }}
                  fill="currentColor"
                >
                  <path d="M8 0 L9.6 6.4 L16 8 L9.6 9.6 L8 16 L6.4 9.6 L0 8 L6.4 6.4 Z" />
                </svg>
                <svg
                  viewBox="0 0 16 16"
                  className="animate-twinkle absolute top-[46%] left-[72%] w-2.5 h-2.5 text-sky-100/75"
                  style={{ animationDelay: '2.1s', animationDuration: '3.6s' }}
                  fill="currentColor"
                >
                  <path d="M8 0 L9.6 6.4 L16 8 L9.6 9.6 L8 16 L6.4 9.6 L0 8 L6.4 6.4 Z" />
                </svg>
                <svg
                  viewBox="0 0 16 16"
                  className="animate-twinkle absolute top-[78%] left-[19%] w-2.5 h-2.5 text-sky-100/70"
                  style={{ animationDelay: '1.4s', animationDuration: '4.4s' }}
                  fill="currentColor"
                >
                  <path d="M8 0 L9.6 6.4 L16 8 L9.6 9.6 L8 16 L6.4 9.6 L0 8 L6.4 6.4 Z" />
                </svg>
              </>
            )}
          </>
        )}

        {showRain &&
          RAIN_STREAKS.map((drop, idx) => (
            <span
              key={idx}
              className="animate-rain-fall absolute top-0 w-[1.5px] rounded-full bg-sky-100/55"
              style={{
                left: drop.left,
                height: `${drop.height}px`,
                animationDelay: drop.delay,
                animationDuration: drop.duration,
              }}
            />
          ))}

        {showSnow &&
          SNOW_FLAKES.map((flake, idx) => (
            <span
              key={idx}
              className="animate-snow-fall absolute top-0 rounded-full bg-white/80"
              style={{
                left: flake.left,
                width: `${flake.size}px`,
                height: `${flake.size}px`,
                animationDelay: flake.delay,
                animationDuration: flake.duration,
              }}
            />
          ))}
      </div>

      {/* Upper-Sky Moon, Sun, Clouds & Storm Flash */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[260px] overflow-hidden select-none"
        style={{
          maskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)',
        }}
        aria-hidden="true"
      >
        {showMoon && (
          <div className="pointer-events-none absolute -top-3 end-[-12px] flex items-center justify-center">
            <div
              className="absolute w-56 h-56 rounded-full"
              style={{
                background: `radial-gradient(circle, rgba(147,197,253,${haloInnerAlpha}) 0%, rgba(96,165,250,${haloMidAlpha}) 52%, rgba(96,165,250,0) 76%)`,
              }}
            />
            <svg
              width="92"
              height="92"
              viewBox="0 0 48 48"
              fill="none"
              className="relative"
              style={{ opacity: moonOpacity }}
            >
              <defs>
                <linearGradient id="scene-moon-grad" x1="15%" y1="15%" x2="85%" y2="90%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="45%" stopColor="#dbeafe" />
                  <stop offset="100%" stopColor="#60a5fa" />
                </linearGradient>
              </defs>
              <MoonDisc
                cx={24}
                cy={24}
                r={15}
                date={date}
                latitude={latitude}
                gradId="scene-moon-grad"
              />
            </svg>
          </div>
        )}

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

        {weatherType === 'storm' && (
          <div
            className="animate-flash absolute inset-0"
            style={{
              background: 'radial-gradient(circle at 60% 20%, rgba(224, 242, 254, 0.30), transparent 65%)',
            }}
          />
        )}
      </div>
    </>
  );
};
