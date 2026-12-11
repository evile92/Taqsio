import React, { useState } from 'react';
import { CloudRain, Navigation, Droplets } from 'lucide-react';
import { TRANSLATIONS } from '../../constants/translations';
import {
  convertTemp,
  convertWindSpeed,
  degreesToCompass,
  getWindStrengthLabel,
} from '../../utils/weatherHelpers';

export const HourlyDetailsCard = ({ current, hourly = [], lang, unit, skyTheme }) => {
  const [activeTab, setActiveTab] = useState('precip');

  if (!current || !hourly || hourly.length === 0) return null;

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const sliceHours = hourly.slice(0, 12);
  const windUnit = unit === 'imperial' ? 'mph' : 'km/h';

  const todayPrecipSum = Number(current.todayPrecipSum ?? 0);
  const maxPrecipProb = sliceHours.reduce((max, h) => Math.max(max, Number(h.precipProb ?? 0)), 0);
  const hasPrecip = todayPrecipSum >= 0.1 || maxPrecipProb >= 30;

  const windSpeed = Math.round(convertWindSpeed(current.wind, unit));
  const windStrength = getWindStrengthLabel(current.wind, lang);
  const windCompass = degreesToCompass(current.windDirection, lang);

  const humidity = Math.round(current.humidity ?? 0);
  const dewPointCelsius = current.dewPoint ?? current.temp - (100 - humidity) / 5;
  const dewPoint = Math.round(convertTemp(dewPointCelsius, unit));

  const maxWindInSlice = Math.max(
    10,
    ...sliceHours.map((h) => Math.round(convertWindSpeed(h.wind, unit)))
  );

  const tabs = [
    { id: 'precip', label: t.precipitation, icon: CloudRain },
    { id: 'wind', label: t.wind, icon: Navigation },
    { id: 'humidity', label: t.humidity, icon: Droplets },
  ];

  return (
    <section className="w-full mt-6">
      <h2 className="text-base font-medium mb-3">{t.hourlyDetails}</h2>

      <div
        className="w-full rounded-3xl p-4 transition-colors duration-500"
        style={{
          backgroundColor: skyTheme.cardBg,
          border: `1px solid ${skyTheme.border}`,
        }}
      >
        {/* Filter Pill Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap border transition-colors ${
                  active
                    ? 'bg-white/20 border-white/25 text-white'
                    : 'bg-transparent border-white/15 text-white/75 hover:bg-white/10'
                }`}
              >
                <Icon size={14} strokeWidth={1.75} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Summary Header */}
        <div className="mt-4">
          {activeTab === 'precip' && (
            <>
              <p className="text-xs opacity-75">{t.todaysAmount}</p>
              <p dir="ltr" className="text-2xl font-normal tabular-nums mt-0.5 inline-block">
                {todayPrecipSum.toFixed(1)} mm
              </p>
              <p className="text-sm text-center opacity-85 mt-3">
                {hasPrecip ? t.precipitationExpected : t.noPrecipitationExpected}
              </p>
            </>
          )}

          {activeTab === 'wind' && (
            <>
              <p className="text-xs opacity-75">{t.wind}</p>
              <p dir="ltr" className="text-2xl font-normal tabular-nums mt-0.5 inline-block">
                {windSpeed} {windUnit}
              </p>
              <p className="text-xs opacity-80 mt-1">
                {windStrength} • {t.windStrength.from} {windCompass}
              </p>
            </>
          )}

          {activeTab === 'humidity' && (
            <>
              <p className="text-xs opacity-75">{t.humidity}</p>
              <p dir="ltr" className="text-2xl font-normal tabular-nums mt-0.5 inline-block">
                {humidity}%
              </p>
              <p className="text-xs opacity-80 mt-1">
                {t.dewPoint}{' '}
                <bdi dir="ltr" className="tabular-nums">
                  {dewPoint}°
                </bdi>
              </p>
            </>
          )}
        </div>

        {/* Compact 12-Hour Bar Row */}
        <div className="mt-4 pt-3.5 border-t border-white/10 flex items-end justify-between gap-2 overflow-x-auto scrollbar-none">
          {sliceHours.map((item) => {
            let valueText = '';
            let barPercent = 10;
            let barColor = '#60a5fa';

            if (activeTab === 'precip') {
              const prob = Math.round(item.precipProb ?? 0);
              valueText = `${prob}%`;
              barPercent = Math.max(8, prob);
              barColor = '#60a5fa';
            } else if (activeTab === 'wind') {
              const spd = Math.round(convertWindSpeed(item.wind, unit));
              valueText = `${spd}`;
              barPercent = Math.max(12, Math.round((spd / maxWindInSlice) * 100));
              barColor = '#bae6fd';
            } else {
              const hum = Math.round(item.humidity ?? 0);
              valueText = `${hum}%`;
              barPercent = Math.max(10, hum);
              barColor = '#fcd34d';
            }

            return (
              <div
                key={item.time}
                className="flex flex-col items-center gap-1.5 min-w-[36px] flex-1"
              >
                <span dir="ltr" className="text-[10px] opacity-80 tabular-nums">
                  {valueText}
                </span>
                <div className="w-2.5 h-10 rounded-full bg-white/10 flex items-end overflow-hidden">
                  <div
                    className="w-full rounded-full transition-all duration-300"
                    style={{
                      height: `${barPercent}%`,
                      backgroundColor: barColor,
                    }}
                  />
                </div>
                <span
                  dir={item.isNow ? undefined : 'ltr'}
                  className="text-[10px] opacity-70 tabular-nums whitespace-nowrap"
                >
                  {item.isNow ? t.now : item.timeLabel}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
