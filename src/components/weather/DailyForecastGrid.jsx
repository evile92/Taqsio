import React from 'react';
import { TRANSLATIONS } from '../../constants/translations';
import { convertTemp, formatDayRow } from '../../utils/weatherHelpers';
import { WeatherIcon } from './WeatherIcon';

export const DailyForecastGrid = ({
  daily = [],
  currentIsDay = true,
  lang,
  unit,
  skyTheme,
  latitude,
  date,
}) => {
  if (!daily || daily.length === 0) return null;

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  return (
    <section className="w-full mt-6">
      <h2 className="text-base font-medium mb-3">{t.tenDayForecast}</h2>

      <div className="space-y-2">
        {daily.map((day, index) => {
          const high = Math.round(convertTemp(day.tempMax, unit));
          const low = Math.round(convertTemp(day.tempMin, unit));
          const dayLabel = formatDayRow(day.time, index, lang);
          const showPrecip = Number(day.precipProb) >= 30;

          return (
            <div
              key={day.time}
              className="w-full rounded-2xl px-4 py-3.5 flex items-center justify-between gap-3 transition-colors duration-500"
              style={{
                backgroundColor: skyTheme.cardBg,
                border: `1px solid ${skyTheme.border}`,
              }}
            >
              <span className="text-sm font-medium flex-1 truncate">{dayLabel}</span>

              <div className="w-[68px] flex items-center justify-start gap-1.5 flex-shrink-0">
                <div className="w-6 flex items-center justify-center flex-shrink-0">
                  <WeatherIcon
                    code={day.code}
                    isDay={index === 0 ? currentIsDay : true}
                    size={24}
                    latitude={latitude}
                    date={date}
                  />
                </div>
                {showPrecip && (
                  <span dir="ltr" className="text-[11px] font-medium text-sky-300 tabular-nums">
                    {Math.round(day.precipProb)}%
                  </span>
                )}
              </div>

              <span
                dir="ltr"
                className="w-16 text-end text-sm font-medium opacity-90 tabular-nums flex-shrink-0"
              >
                {high}°/{low}°
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};
