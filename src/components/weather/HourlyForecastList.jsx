import React, { useRef, useState } from 'react';
import { TRANSLATIONS } from '../../constants/translations';
import { convertTemp } from '../../utils/weatherHelpers';
import { WeatherIcon } from './WeatherIcon';

export const HourlyForecastList = ({ hourly = [], lang, unit, skyTheme, latitude, date }) => {
  const scrollRef = useRef(null);
  const dragStateRef = useRef({ active: false, startX: 0, scrollLeft: 0 });
  const [isDragging, setIsDragging] = useState(false);

  if (!hourly || hourly.length === 0) return null;

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  const handleWheel = (e) => {
    const el = scrollRef.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      const dirFactor = lang === 'ar' ? -1 : 1;
      el.scrollLeft += e.deltaY * dirFactor;
    }
  };

  const handlePointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = scrollRef.current;
    if (!el) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!dragStateRef.current.active) return;
    const el = scrollRef.current;
    if (!el) return;
    const delta = e.clientX - dragStateRef.current.startX;
    el.scrollLeft = dragStateRef.current.scrollLeft - delta;
  };

  const handlePointerUpOrCancel = () => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDragging(false);
  };

  return (
    <section className="w-full mt-2">
      <h2 className="text-base font-medium mb-3">{t.hourlyForecast}</h2>

      <div
        className="w-full rounded-3xl overflow-hidden transition-colors duration-500"
        style={{
          backgroundColor: skyTheme.cardBg,
          border: `1px solid ${skyTheme.border}`,
        }}
      >
        <div
          ref={scrollRef}
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUpOrCancel}
          onPointerLeave={handlePointerUpOrCancel}
          onPointerCancel={handlePointerUpOrCancel}
          className={`w-full overflow-x-auto scrollbar-none touch-pan-x overscroll-x-contain px-4 py-4 select-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          <div className="flex items-stretch gap-2.5 min-w-max">
            {hourly.map((item) => {
              const temp = Math.round(convertTemp(item.temp, unit));
              const label = item.isNow ? t.now : item.timeLabel;
              const precipProb = Math.round(item.precipProb ?? 0);

              return (
                <div
                  key={item.time}
                  className={`min-w-[60px] flex-shrink-0 flex flex-col items-center justify-between gap-2.5 py-2.5 px-1.5 rounded-2xl transition-colors ${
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
                      latitude={latitude}
                      date={date}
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
