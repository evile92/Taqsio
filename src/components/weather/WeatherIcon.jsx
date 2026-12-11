import React, { useId } from 'react';
import { getWeatherType } from '../../utils/weatherHelpers';

const CLOUD_PATH =
  'M12.5 36 C8.5 36 6 33 6 29.5 C6 26.2 8.3 23.6 11.4 23.1 C12.6 17.8 17.3 14 23 14 C28.4 14 32.9 17.5 34.4 22.4 C38.2 22.8 41 26 41 29.8 C41 33.3 38.2 36 34.6 36 Z';

const SUN_RAYS_FULL = [0, 45, 90, 135, 180, 225, 270, 315];
const SUN_RAYS_PARTIAL = [-50, -5, 40, 85, 130];

export const WeatherIcon = ({ code, isDay = true, size = 32, className = '' }) => {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');
  const type = getWeatherType(code);
  const isDrizzle = [51, 53, 55, 56, 57].includes(code);

  const sunGradId = `sun-grad-${uid}`;
  const sunGlowId = `sun-glow-${uid}`;
  const moonGradId = `moon-grad-${uid}`;
  const moonMaskId = `moon-mask-${uid}`;
  const cloudFrontId = `cloud-front-${uid}`;
  const cloudBackId = `cloud-back-${uid}`;
  const cloudStormId = `cloud-storm-${uid}`;
  const dropGradId = `drop-grad-${uid}`;
  const boltGradId = `bolt-grad-${uid}`;
  const shadowId = `shadow-${uid}`;

  const renderSun = (cx, cy, r, rayAngles, rayInner, rayLen, rayWidth) => (
    <g>
      <circle cx={cx} cy={cy} r={r * 1.55} fill={`url(#${sunGlowId})`} />
      {rayAngles.map((deg) => (
        <rect
          key={deg}
          x={cx - rayWidth / 2}
          y={cy - rayInner - rayLen}
          width={rayWidth}
          height={rayLen}
          rx={rayWidth / 2}
          fill="#fbbf24"
          transform={`rotate(${deg} ${cx} ${cy})`}
        />
      ))}
      <circle cx={cx} cy={cy} r={r} fill={`url(#${sunGradId})`} />
    </g>
  );

  const renderMoon = (cx, cy, r, showStars = false) => (
    <g>
      <mask id={moonMaskId}>
        <rect x="0" y="0" width="48" height="48" fill="black" />
        <circle cx={cx} cy={cy} r={r} fill="white" />
        <circle cx={cx + r * 0.52} cy={cy - r * 0.36} r={r * 0.84} fill="black" />
      </mask>
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill={`url(#${moonGradId})`}
        mask={`url(#${moonMaskId})`}
      />
      {showStars && (
        <g fill="#e0f2fe" opacity="0.9">
          <path d="M35.5 11.5 L36.3 13.7 L38.5 14.5 L36.3 15.3 L35.5 17.5 L34.7 15.3 L32.5 14.5 L34.7 13.7 Z" />
          <circle cx="38.5" cy="23.5" r="1.2" opacity="0.75" />
        </g>
      )}
    </g>
  );

  const renderCloud = (fillId, transform = '', withShadow = true) => (
    <path
      d={CLOUD_PATH}
      fill={`url(#${fillId})`}
      transform={transform}
      filter={withShadow ? `url(#${shadowId})` : undefined}
    />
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
        <radialGradient id={sunGlowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={sunGradId} x1="20%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="48%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>

        <linearGradient id={moonGradId} x1="15%" y1="15%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#f0f9ff" />
          <stop offset="45%" stopColor="#93c5fd" />
          <stop offset="100%" stopColor="#60a5fa" />
        </linearGradient>

        <linearGradient id={cloudFrontId} x1="30%" y1="0%" x2="65%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#eef7ff" />
          <stop offset="100%" stopColor="#bae6fd" />
        </linearGradient>

        <linearGradient id={cloudBackId} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>

        <linearGradient id={cloudStormId} x1="25%" y1="0%" x2="75%" y2="100%">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="60%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>

        <linearGradient id={dropGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>

        <linearGradient id={boltGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>

        <filter id={shadowId} x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="1.5" stdDeviation="1.4" floodColor="#082f49" floodOpacity="0.24" />
        </filter>
      </defs>

      {type === 'clear' &&
        (isDay
          ? renderSun(24, 24, 10, SUN_RAYS_FULL, 13.2, 5.2, 3)
          : renderMoon(22, 24, 12.5, true))}

      {type === 'partly-cloudy' && (
        <>
          {isDay
            ? renderSun(31, 17, 7.6, SUN_RAYS_PARTIAL, 10.2, 4, 2.4)
            : renderMoon(30.5, 16.5, 8.8, false)}
          {renderCloud(cloudFrontId, 'translate(-1.5, 5.5) scale(0.92)')}
        </>
      )}

      {type === 'cloudy' && (
        <>
          {renderCloud(cloudBackId, 'translate(5.5, -2.5) scale(0.84)', false)}
          {renderCloud(cloudFrontId, 'translate(-1.5, 5) scale(0.92)')}
        </>
      )}

      {type === 'fog' && (
        <>
          {renderCloud(cloudFrontId, 'translate(0, -1.5) scale(0.9)')}
          <rect x="10" y="34" width="28" height="3" rx="1.5" fill="#e2e8f0" opacity="0.85" />
          <rect x="14" y="39.5" width="20" height="3" rx="1.5" fill="#cbd5e1" opacity="0.72" />
        </>
      )}

      {type === 'rain' && (
        <>
          {renderCloud(cloudFrontId, 'translate(0, -2.5) scale(0.9)')}
          <path
            d="M17.5 34.5 C16.2 37 15.2 38.8 15.2 40.2 C15.2 41.6 16.3 42.6 17.6 42.6 C18.9 42.6 20 41.6 20 40.2 C20 38.8 19 37 17.5 34.5 Z"
            fill={`url(#${dropGradId})`}
          />
          <path
            d="M25.5 36.2 C24.2 38.7 23.2 40.5 23.2 41.9 C23.2 43.3 24.3 44.3 25.6 44.3 C26.9 44.3 28 43.3 28 41.9 C28 40.5 27 38.7 25.5 36.2 Z"
            fill={`url(#${dropGradId})`}
          />
          {!isDrizzle && (
            <path
              d="M32.5 34.2 C31.3 36.4 30.4 38 30.4 39.3 C30.4 40.5 31.4 41.5 32.6 41.5 C33.8 41.5 34.7 40.5 34.7 39.3 C34.7 38 33.8 36.4 32.5 34.2 Z"
              fill={`url(#${dropGradId})`}
            />
          )}
        </>
      )}

      {type === 'snow' && (
        <>
          {renderCloud(cloudFrontId, 'translate(0, -2.5) scale(0.9)')}
          <g fill="#e0f2fe">
            <circle cx="16" cy="37.5" r="2.1" />
            <circle cx="24" cy="40.5" r="2.3" />
            <circle cx="32" cy="37.5" r="2.1" />
          </g>
        </>
      )}

      {type === 'storm' && (
        <>
          {renderCloud(cloudStormId, 'translate(0, -3) scale(0.9)')}
          <path
            d="M25.5 30 L19.5 38.2 H24 L21.8 45.2 L29.5 36.2 H24.8 Z"
            fill={`url(#${boltGradId})`}
          />
        </>
      )}
    </svg>
  );
};
