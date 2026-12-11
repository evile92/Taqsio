import React from 'react';
import { MapPin, Settings } from 'lucide-react';
import { TRANSLATIONS } from '../../constants/translations';

export const Header = ({
  lang,
  locationDisplayName,
  onOpenSearch,
  onOpenSettings,
  skyTheme,
}) => {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  return (
    <header className="relative z-20 w-full max-w-lg mx-auto px-4 pt-4 pb-2">
      <div
        className="w-full flex items-center justify-between gap-2 rounded-full ps-4 pe-1.5 py-1.5 backdrop-blur-sm transition-colors duration-500"
        style={{
          backgroundColor: skyTheme.pillBg,
          border: `1px solid ${skyTheme.border}`,
        }}
      >
        <button
          type="button"
          onClick={onOpenSearch}
          className="flex items-center gap-2.5 flex-1 min-w-0 py-1.5 text-start group"
          aria-label={t.searchCity}
        >
          <MapPin
            size={18}
            strokeWidth={1.75}
            className="flex-shrink-0 opacity-85 group-hover:opacity-100 transition-opacity"
          />
          <span className="text-[17px] font-medium tracking-tight truncate">
            {locationDisplayName}
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenSettings}
          aria-label={t.settings}
          className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 bg-white/10 hover:bg-white/20 active:scale-95 transition-all"
        >
          <Settings size={18} strokeWidth={1.75} />
        </button>
      </div>
    </header>
  );
};
