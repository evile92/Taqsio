const SYNODIC_MONTH_DAYS = 29.53058867;
const SYNODIC_MONTH_MS = SYNODIC_MONTH_DAYS * 24 * 60 * 60 * 1000;
const REFERENCE_NEW_MOON_MS = Date.UTC(2000, 0, 6, 18, 14, 0);

const computePhaseMetrics = (phase, latitude = 24) => {
  const illumination = (1 - Math.cos(2 * Math.PI * phase)) / 2;
  const isWaxing = phase < 0.5;
  const isSouthernHemisphere =
    typeof latitude === 'number' && Number.isFinite(latitude) && latitude < 0;
  const litOnRight = isSouthernHemisphere ? !isWaxing : isWaxing;

  return { illumination, isWaxing, litOnRight };
};

/**
 * Computes the astronomical moon phase metrics for a given date and observer latitude.
 */
export const getMoonPhase = (date = new Date(), latitude = 24) => {
  let ms;
  if (date instanceof Date && !Number.isNaN(date.getTime())) {
    ms = date.getTime();
  } else if (typeof date === 'number' && Number.isFinite(date)) {
    ms = date;
  } else {
    ms = Date.now();
  }

  const elapsed = ms - REFERENCE_NEW_MOON_MS;
  const phase =
    (((elapsed % SYNODIC_MONTH_MS) + SYNODIC_MONTH_MS) % SYNODIC_MONTH_MS) /
    SYNODIC_MONTH_MS;

  const { illumination, isWaxing, litOnRight } = computePhaseMetrics(phase, latitude);

  return {
    phase,
    illumination,
    isWaxing,
    litOnRight,
    ageDays: phase * SYNODIC_MONTH_DAYS,
  };
};

/**
 * Builds an SVG path for the illuminated portion of the moon disc.
 */
export const getMoonLitPath = (cx, cy, r, phase, latitude = 24) => {
  const { illumination, litOnRight } = computePhaseMetrics(phase, latitude);

  if (illumination <= 0.008) {
    return '';
  }

  if (illumination >= 0.992) {
    return `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx} ${cy + r} A ${r} ${r} 0 1 1 ${cx} ${cy - r} Z`;
  }

  const rx = Math.abs(Math.cos(2 * Math.PI * phase)) * r;
  const outerSweep = litOnRight ? 1 : 0;
  const isGibbous = illumination >= 0.5;
  const innerSweep = litOnRight === isGibbous ? 1 : 0;

  if (rx < 0.05) {
    return `M ${cx} ${cy - r} A ${r} ${r} 0 0 ${outerSweep} ${cx} ${cy + r} L ${cx} ${cy - r} Z`;
  }

  return `M ${cx} ${cy - r} A ${r} ${r} 0 0 ${outerSweep} ${cx} ${cy + r} A ${rx.toFixed(3)} ${r} 0 0 ${innerSweep} ${cx} ${cy - r} Z`;
};
