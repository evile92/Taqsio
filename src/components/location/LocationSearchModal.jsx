import React, { useState, useEffect } from 'react';
import { Search, X, MapPin, Navigation, Loader2, Building2, Star, History } from 'lucide-react';
import { TRANSLATIONS } from '../../constants/translations';

export const LocationSearchModal = ({
  isOpen,
  onClose,
  onSelectCity,
  onUseGps,
  onSearch,
  searchResults,
  isSearching,
  popularCities,
  favorites = [],
  recentCities = [],
  onToggleFavorite,
  isFavorite,
  lang,
}) => {
  const [query, setQuery] = useState('');
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  useEffect(() => {
    if (query.trim().length < 2) {
      onSearch('');
      return undefined;
    }
    const timer = setTimeout(() => {
      onSearch(query);
    }, 350);
    return () => clearTimeout(timer);
  }, [query, onSearch]);

  if (!isOpen) return null;

  const getCityLabel = (c) => {
    return lang === 'ar' ? (c.nameAr || c.name) : c.name;
  };

  const getCountryLabel = (c) => (lang === 'en' ? c.country : (c.countryAr || c.country));

  const renderCityGridSection = (title, cities, iconNode) => {
    if (!cities || cities.length === 0) return null;
    return (
      <div className="mb-4 last:mb-0">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-300 px-1 mb-2">
          {iconNode}
          <span>{title}</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {cities.map((c) => {
            const starred = isFavorite ? isFavorite(c) : false;
            return (
              <div
                key={`${c.name}-${c.lat}-${c.lon}`}
                className="p-2.5 rounded-2xl flex items-center justify-between gap-1.5 transition-colors bg-white/5 hover:bg-white/10 border border-white/10"
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectCity(c);
                    onClose();
                  }}
                  className="flex items-center gap-2 min-w-0 flex-1 text-start"
                >
                  <MapPin size={14} className="text-sky-400 flex-shrink-0" />
                  <div className="truncate">
                    <p className="text-xs font-bold text-white truncate">
                      {getCityLabel(c)}
                    </p>
                    <p className="text-[10px] font-medium text-slate-300 truncate">
                      {getCountryLabel(c)}
                    </p>
                  </div>
                </button>
                {onToggleFavorite && (
                  <button
                    type="button"
                    aria-label="Toggle Favorite"
                    onClick={() => onToggleFavorite(c)}
                    className="p-1 rounded-full hover:bg-amber-400/15 transition-colors flex-shrink-0"
                  >
                    <Star
                      size={14}
                      className={starred ? 'fill-amber-400 text-amber-400' : 'text-slate-400 hover:text-slate-200'}
                    />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-12 sm:pt-20 bg-black/70 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl p-5 shadow-2xl border border-sky-300/15 bg-[#082238] text-slate-100 flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <MapPin size={18} className="text-sky-400" />
            <h3 className="text-sm font-bold">{t.searchCity}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="p-1.5 rounded-full hover:bg-white/10 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Search Input */}
        <div className="relative mt-4">
          <Search size={16} className="absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            autoFocus
            className="w-full ps-10 pe-10 py-3 rounded-2xl text-sm font-medium outline-none border bg-white/10 border-white/15 focus:border-sky-400 text-white placeholder-slate-400 transition-colors"
          />
          {isSearching ? (
            <Loader2 size={16} className="absolute end-3.5 top-1/2 -translate-y-1/2 animate-spin text-sky-400" />
          ) : query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute end-3.5 top-1/2 -translate-y-1/2 p-0.5 rounded-full text-slate-400 hover:text-white"
            >
              <X size={14} />
            </button>
          ) : null}
        </div>

        {/* GPS Button */}
        <button
          type="button"
          onClick={() => {
            onUseGps();
            onClose();
          }}
          className="mt-3 flex items-center gap-2 px-4 py-3 rounded-2xl text-xs font-semibold bg-sky-500/20 text-sky-200 hover:bg-sky-500/30 border border-sky-400/30 transition-colors"
        >
          <Navigation size={15} />
          <span>{t.useCurrentLocation}</span>
        </button>

        {/* Results / Popular Cities Container */}
        <div className="flex-1 overflow-y-auto mt-4 pe-1 scrollbar-none">
          {searchResults && searchResults.length > 0 ? (
            <div className="flex flex-col gap-1.5">
              <span className="text-[11px] font-semibold text-slate-400 px-1 mb-1">
                {t.searchResults}
              </span>
              {searchResults.map((city, idx) => {
                const starred = isFavorite ? isFavorite(city) : false;
                return (
                  <div
                    key={`${city.name}-${idx}`}
                    className="w-full p-2.5 rounded-2xl flex items-center justify-between gap-2 hover:bg-white/10 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onSelectCity(city);
                        onClose();
                      }}
                      className="flex items-center gap-3 flex-1 min-w-0 text-start"
                    >
                      <div className="p-2 rounded-xl bg-sky-500/15 text-sky-300 flex-shrink-0">
                        <Building2 size={16} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold truncate">{city.name}</p>
                        <p className="text-[11px] text-slate-300 truncate">
                          {[city.admin1, city.country].filter(Boolean).join(', ')}
                        </p>
                      </div>
                    </button>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span dir="ltr" className="text-xs text-slate-400 font-mono tabular-nums">
                        {city.lat.toFixed(2)}°, {city.lon.toFixed(2)}°
                      </span>
                      {onToggleFavorite && (
                        <button
                          type="button"
                          aria-label="Toggle Favorite"
                          onClick={() => onToggleFavorite(city)}
                          className="p-1.5 rounded-full hover:bg-amber-400/15 transition-colors"
                        >
                          <Star
                            size={15}
                            className={starred ? 'fill-amber-400 text-amber-400' : 'text-slate-400 hover:text-slate-200'}
                          />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : query.trim().length >= 2 && !isSearching ? (
            <div className="py-8 text-center text-slate-400 text-xs font-medium">
              {t.noResultsFound}
            </div>
          ) : (
            <div>
              {renderCityGridSection(t.favorites, favorites, <Star size={12} className="fill-amber-400 text-amber-400" />)}
              {renderCityGridSection(t.recentCities, recentCities, <History size={12} className="text-sky-400" />)}
              {renderCityGridSection(t.popularCities, popularCities, <MapPin size={12} className="text-sky-400" />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
