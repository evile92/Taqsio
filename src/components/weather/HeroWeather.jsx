import React from 'react';
import { TRANSLATIONS } from '../../constants/translations';
import { convertTemp, getWeatherLabel } from '../../utils/weatherHelpers';
import { WeatherIcon } from './WeatherIcon';

export const HeroWeather = ({ current, lang, unit, latitude, date }) => {
  if (!current) return null;

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const temp = Math.round(convertTemp(current.temp, unit));
  const feelsLike = Math.round(convertTemp(current.feelsLike, unit));
  const high = Math.round(convertTemp(current.tempMax, unit));
  const low = Math.round(convertTemp(current.tempMin, unit));
  const conditionLabel = getWeatherLabel(current.code, lang);

  return (
    <section className="relative z-10 w-full pt-3 pb-14">
      <p className="text-sm font-medium opacity-90 mb-1">{t.now}</p>

      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span
            dir="ltr"
            className="text-[68px] leading-none font-light tracking-tight tabular-nums"
          >
            {temp}°
          </span>
          <WeatherIcon
            code={current.code}
            isDay={current.isDay}
            size={56}
            latitude={latitude}
            date={date}
          />
        </div>

        <div className="text-end">
          <p className="text-base font-medium leading-snug">{conditionLabel}</p>
          <p className="text-sm opacity-80 mt-0.5 tabular-nums">
            {t.feelsLike}{' '}
            <bdi dir="ltr">{feelsLike}°</bdi>
          </p>
        </div>
      </div>

      <p className="text-xs font-medium opacity-85 mt-3 tabular-nums">
        {t.high}: <bdi dir="ltr">{high}°</bdi> • {t.low}: <bdi dir="ltr">{low}°</bdi>
      </p>
    </section>
  );
};
