import React, { useId } from 'react';
import { getMoonPhase, getMoonLitPath } from '../../utils/moonPhase';

/**
 * Renders a dynamic SVG moon disc matching the real-time lunar phase.
 */
export const MoonDisc = ({
  cx,
  cy,
  r,
  date,
  latitude = 24,
  gradId,
  showCraters = true,
  tilt = -14,
}) => {
  const clipId = `moon-clip-${useId().replace(/:/g, '')}`;
  const { phase } = getMoonPhase(date, latitude);
  const litPath = getMoonLitPath(cx, cy, r, phase, latitude);

  return (
    <g transform={`rotate(${tilt} ${cx} ${cy})`}>
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="rgba(15, 23, 42, 0.34)"
        stroke="rgba(191, 219, 254, 0.24)"
        strokeWidth={Math.max(0.55, r * 0.045)}
      />

      {litPath && (
        <>
          <path d={litPath} fill={`url(#${gradId})`} />
          {showCraters && (
            <>
              <defs>
                <clipPath id={clipId}>
                  <path d={litPath} />
                </clipPath>
              </defs>
              <g clipPath={`url(#${clipId})`} opacity="0.22" fill="#60a5fa">
                <circle cx={cx - r * 0.28} cy={cy - r * 0.22} r={r * 0.22} />
                <circle cx={cx + r * 0.22} cy={cy + r * 0.16} r={r * 0.17} />
                <circle cx={cx - r * 0.06} cy={cy + r * 0.38} r={r * 0.12} />
              </g>
            </>
          )}
        </>
      )}
    </g>
  );
};
