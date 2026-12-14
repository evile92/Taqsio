import React, { useId } from 'react';
import { getWeatherType } from '../../utils/weatherHelpers';
import { getMoonPhase } from '../../utils/moonPhase';
import { MoonDisc } from './MoonDisc';

const CLOUD_MAIN_PATH =
  'M11.5 35 C7.6 35 5 32 5 28.4 C5 25.1 7.2 22.5 10.4 22.0 C11.8 16.5 16.6 12.8 22.4 12.8 C28.0 12.8 32.6 16.4 34.0 21.6 C37.9 22.1 40.8 25.3 40.8 29.0 C40.8 32.4 38.0 35 34.4 35 Z';

const CLOUD_PUFF_PATH =
  'M19.5 36.2 C16.5 36.2 14.4 34.1 14.4 31.4 C14.4 29.1 16.0 27.2 18.2 26.7 C19.4 23.0 22.8 20.6 26.8 20.6 C30.8 20.6 34.2 23.1 35.3 26.8 C38.4 27.2 40.8 29.6 40.8 32.3 C40.8 34.6 38.7 36.2 36.0 36.2 Z';

const SnowCrystal = ({ cx, cy, r = 2.8 }) => {
  const d1 = r * 0.86;
  const d2 = r * 0.5;
  return (
    <g stroke="#e0f2fe" strokeWidth="1.4" strokeLinecap="round">
      <line x1={cx} y1={cy - r} x2={cx} y2={cy + r} />
      <line x1={cx - d1} y1={cy - d2} x2={cx + d1} y2={cy + d2} />
      <line x1={cx - d1} y1={cy + d2} x2={cx + d1} y2={cy - d2} />
    </g>
  );
};

export const WeatherIcon = ({
  code,
  isDay = true,
  size = 32,
  className = '',
  latitude = 24,
  date,
}) => {
  const uid = useId().replace(/:/g, '');
  const type = getWeatherType(code);
  const isDrizzle = [51, 53, 55, 56, 57].includes(code);
  const moon = !isDay ? getMoonPhase(date, latitude) : null;

  const sunOrbId = `sun-orb-${uid}`;
  const sunHaloId = `sun-halo-${uid}`;
  const moonGradId = `moon-grad-${uid}`;
  const moonHaloId = `moon-halo-${uid}`;
  const cloudMainId = `cloud-main-${uid}`;
  const cloudPuffId = `cloud-puff-${uid}`;
  const cloudBackId = `cloud-back-${uid}`;
  const cloudStormId = `cloud-storm-${uid}`;
  const dropGradId = `drop-grad-${uid}`;
  const boltGradId = `bolt-grad-${uid}`;

  const renderSun = (cx, cy, r) => (
    <g>
      <circle cx={cx} cy={cy} r={r * 1.65} fill={`url(#${sunHaloId})`} />
      <circle cx={cx} cy={cy} r={r} fill={`url(#${sunOrbId})`} />
    </g>
  );

  const renderMoon = (cx, cy, r, showStars = false) => {
    const haloOpacity = Number((0.45 + (moon?.illumination ?? 0.5) * 0.55).toFixed(2));
    return (
      <g>
        <circle cx={cx} cy={cy} r={r * 1.5} fill={`url(#${moonHaloId})`} opacity={haloOpacity} />
        <MoonDisc
          cx={cx}
          cy={cy}
          r={r}
          date={date}
          latitude={latitude}
          gradId={moonGradId}
          showCraters={r >= 10}
        />
        {showStars && (
          <g fill="#f0f9ff">
            <path
              d="M35.5 11.5 L36.3 13.7 L38.5 14.5 L36.3 15.3 L35.5 17.5 L34.7 15.3 L32.5 14.5 L34.7 13.7 Z"
              opacity="0.92"
            />
            <circle cx="38.5" cy="24" r="1.2" opacity="0.7" />
          </g>
        )}
      </g>
    );
  };

  const renderVolumetricCloud = (transform = '', storm = false) => (
    <g transform={transform}>
      <path d={CLOUD_MAIN_PATH} fill={`url(#${storm ? cloudStormId : cloudMainId})`} />
      <path
        d={CLOUD_PUFF_PATH}
        fill={`url(#${storm ? cloudStormId : cloudPuffId})`}
        stroke={storm ? 'rgba(148,163,184,0.22)' : 'rgba(147,197,253,0.28)'}
        strokeWidth="0.65"
      />
    </g>
  );

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`flex-shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={sunHaloId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.48" />
          <stop offset="55%" stopColor="#fbbf24" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
        </radialGradient>

        <radialGradient id={sunOrbId} cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#fffde7" />
          <stop offset="45%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#f59e0b" />
        </radialGradient>

        <radialGradient id={moonHaloId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={moonGradId} x1="15%" y1="15%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="42%" stopColor="#dbeafe" />
          <stop offset="100%" stopColor="#60a5fa" />
        </linearGradient>

        <linearGradient id={cloudMainId} x1="25%" y1="0%" x2="65%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="58%" stopColor="#eef6ff" />
          <stop offset="100%" stopColor="#b8d7f5" />
        </linearGradient>

        <linearGradient id={cloudPuffId} x1="35%" y1="0%" x2="70%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#e6f2ff" />
          <stop offset="100%" stopColor="#9cc5ee" />
        </linearGradient>

        <linearGradient id={cloudBackId} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>

        <linearGradient id={cloudStormId} x1="25%" y1="0%" x2="75%" y2="100%">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="58%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>

        <linearGradient id={dropGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>

        <linearGradient id={boltGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>

      {type === 'clear' &&
        (isDay ? renderSun(24, 24, 12.5) : renderMoon(22, 24, 13, true))}

      {type === 'partly-cloudy' && (
        <>
          {isDay ? renderSun(31, 17, 9.2) : renderMoon(30.5, 16.5, 9.5, false)}
          {renderVolumetricCloud('translate(-2, 5.5) scale(0.92)')}
        </>
      )}

      {type === 'cloudy' && (
        <>
          <path
            d={CLOUD_MAIN_PATH}
            fill={`url(#${cloudBackId})`}
            transform="translate(5.5, -2.5) scale(0.84)"
          />
          {renderVolumetricCloud('translate(-1.5, 5) scale(0.92)')}
        </>
      )}

      {type === 'fog' && (
        <>
          {renderVolumetricCloud('translate(0, -2) scale(0.9)')}
          <rect x="10" y="34.5" width="28" height="2.8" rx="1.4" fill="#e2e8f0" opacity="0.88" />
          <rect x="14" y="40" width="20" height="2.8" rx="1.4" fill="#cbd5e1" opacity="0.72" />
        </>
      )}

      {type === 'rain' && (
        <>
          {renderVolumetricCloud('translate(0, -3) scale(0.9)')}
          <path
            d="M17.8 33.8 C16.3 36.4 15.2 38.4 15.2 39.9 C15.2 41.3 16.3 42.3 17.6 42.3 C18.9 42.3 19.9 41.3 19.9 39.9 C19.9 38.4 19 36.4 17.8 33.8 Z"
            fill={`url(#${dropGradId})`}
            transform="rotate(10 17.5 38)"
          />
          <path
            d="M25.8 35.6 C24.3 38.2 23.2 40.2 23.2 41.7 C23.2 43.1 24.3 44.1 25.6 44.1 C26.9 44.1 27.9 43.1 27.9 41.7 C27.9 40.2 27 38.2 25.8 35.6 Z"
            fill={`url(#${dropGradId})`}
            transform="rotate(10 25.5 40)"
          />
          {!isDrizzle && (
            <path
              d="M32.8 33.5 C31.5 35.9 30.5 37.7 30.5 39.0 C30.5 40.3 31.4 41.2 32.6 41.2 C33.8 41.2 34.7 40.3 34.7 39.0 C34.7 37.7 33.9 35.9 32.8 33.5 Z"
              fill={`url(#${dropGradId})`}
              transform="rotate(10 32.6 37.5)"
            />
          )}
        </>
      )}

      {type === 'snow' && (
        <>
          {renderVolumetricCloud('translate(0, -3) scale(0.9)')}
          <SnowCrystal cx={16} cy={38} r={2.6} />
          <SnowCrystal cx={24.5} cy={41} r={2.9} />
          <SnowCrystal cx={33} cy={38} r={2.6} />
        </>
      )}

      {type === 'storm' && (
        <>
          {renderVolumetricCloud('translate(0, -3.5) scale(0.9)', true)}
          <path
            d="M25.5 29.5 L19.2 38.2 H24 L21.6 45.6 L29.8 36 H24.8 Z"
            fill={`url(#${boltGradId})`}
          />
        </>
      )}
    </svg>
  );
};
