import React from 'react';
import { X, Globe, Gauge, RefreshCw } from 'lucide-react';
import { TRANSLATIONS } from '../../constants/translations';

export const SettingsModal = ({
  isOpen,
  onClose,
  lang,
  onChangeLang,
  unit,
  onChangeUnit,
  onRefresh,
  isLoading,
}) => {
  if (!isOpen) return null;
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/70 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl p-5 shadow-2xl border border-sky-300/15 bg-[#082238] text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3.5 border-b border-white/10">
          <h2 className="text-base font-bold">{t.settings}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="p-1.5 rounded-full hover:bg-white/10 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-4 space-y-5">
          {/* Language */}
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 mb-2.5">
              <Globe size={15} />
              <span>{t.language}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onChangeLang('ar')}
                className={`py-2.5 px-3 rounded-2xl text-sm font-semibold border transition-colors ${
                  lang === 'ar'
                    ? 'bg-sky-500/25 border-sky-400/50 text-white'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                }`}
              >
                {t.arabic}
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`py-2.5 px-3 rounded-2xl text-sm font-semibold border transition-colors ${
                  lang === 'en'
                    ? 'bg-sky-500/25 border-sky-400/50 text-white'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                }`}
              >
                {t.english}
              </button>
            </div>
          </div>

          {/* Units */}
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 mb-2.5">
              <Gauge size={15} />
              <span>{t.units}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onChangeUnit('metric')}
                className={`py-2.5 px-3 rounded-2xl text-xs font-semibold border transition-colors ${
                  unit === 'metric'
                    ? 'bg-sky-500/25 border-sky-400/50 text-white'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                }`}
              >
                <bdi dir="ltr">{t.metricUnit}</bdi>
              </button>
              <button
                type="button"
                onClick={() => onChangeUnit('imperial')}
                className={`py-2.5 px-3 rounded-2xl text-xs font-semibold border transition-colors ${
                  unit === 'imperial'
                    ? 'bg-sky-500/25 border-sky-400/50 text-white'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                }`}
              >
                <bdi dir="ltr">{t.imperialUnit}</bdi>
              </button>
            </div>
          </div>

          {/* Refresh */}
          <button
            type="button"
            onClick={() => {
              onRefresh();
              onClose();
            }}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-semibold bg-white/10 hover:bg-white/15 border border-white/10 transition-colors disabled:opacity-60"
          >
            <RefreshCw size={16} className={isLoading ? 'animate-spin' : ''} />
            <span>{t.refreshWeather}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
