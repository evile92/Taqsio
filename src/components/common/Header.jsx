import React from 'react';
import { MapPin, MoreVertical, Plus } from 'lucide-react';
import { TRANSLATIONS } from '../../constants/translations';

export const Header = ({
  lang,
  locationDisplayName,
  onOpenSearch,
  onOpenSettings,
}) => {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  return (
    <header className="relative z-20 w-full max-w-lg mx-auto px-4 pt-4 pb-1">
      <div className="w-full flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onOpenSearch}
          className="flex items-center gap-1.5 min-w-0 py-1.5 text-start opacity-95 hover:opacity-100 active:scale-[0.99] transition-all"
          aria-label={t.searchCity}
        >
          <MapPin
            size={15}
            strokeWidth={1.75}
            className="flex-shrink-0 opacity-85"
          />
          <span className="text-[15px] font-medium tracking-tight truncate">
            {locationDisplayName}
          </span>
        </button>

        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={t.searchCity}
            className="w-9 h-9 rounded-full flex items-center justify-center opacity-90 hover:opacity-100 hover:bg-white/10 active:scale-95 transition-all"
          >
            <Plus size={21} strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            aria-label={t.settings}
            className="w-9 h-9 rounded-full flex items-center justify-center opacity-90 hover:opacity-100 hover:bg-white/10 active:scale-95 transition-all"
          >
            <MoreVertical size={20} strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </header>
  );
};
