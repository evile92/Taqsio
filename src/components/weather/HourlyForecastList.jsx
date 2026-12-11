import React from 'react';
import { TRANSLATIONS } from '../../constants/translations';
import { convertTemp } from '../../utils/weatherHelpers';
import { WeatherIcon } from './WeatherIcon';

export const HourlyForecastList = ({ hourly = [], lang, unit, skyTheme }) => {
  if (!hourly || hourly.length === 0) return null;

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  return (
    <section className="w-full mt-2">
      <h2 className="text-base font-medium mb-3">{t.hourlyForecast}</h2>

      <div
        className="w-full rounded-3xl overflow-hidden backdrop-blur-sm transition-colors duration-500"
        style={{
          backgroundColor: skyTheme.cardBg,
          border: `1px solid ${skyTheme.border}`,
        }}
      >
        <div className="w-full overflow-x-auto scrollbar-none px-3.5 py-3.5 snap-x scroll-smooth">
          <div className="flex items-stretch gap-2 min-w-max">
            {hourly.map((item) => {
              const temp = Math.round(convertTemp(item.temp, unit));
              const label = item.isNow ? t.now : item.timeLabel;
              const precipProb = Math.round(item.precipProb ?? 0);

              return (
                <div
                  key={item.time}
                  className={`min-w-[60px] flex-shrink-0 snap-start flex flex-col items-center justify-between gap-2.5 py-2.5 px-1.5 rounded-2xl transition-colors ${
                    item.isNow ? 'bg-white/10 ring-1 ring-white/15' : ''
                  }`}
                >
                  <span
                    dir="ltr"
                    className="text-sm font-medium tabular-nums"
                  >
                    {temp}°
                  </span>

                  <div className="flex flex-col items-center gap-1">
                    <WeatherIcon
                      code={item.code}
                      isDay={item.isDay}
                      size={30}
                    />
                    {precipProb >= 20 && (
                      <span dir="ltr" className="text-[10px] font-medium text-sky-300 tabular-nums leading-none">
                        {precipProb}%
                      </span>
                    )}
                  </div>

                  <span
                    dir={item.isNow ? undefined : 'ltr'}
                    className={`text-xs tabular-nums whitespace-nowrap ${
                      item.isNow ? 'font-medium opacity-95' : 'opacity-75'
                    }`}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
