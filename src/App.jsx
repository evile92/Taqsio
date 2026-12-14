import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { CloudLightning } from 'lucide-react';
import { TRANSLATIONS } from './constants/translations';
import { useLocation } from './hooks/useLocation';
import { useWeather } from './hooks/useWeather';
import { getSkyTheme, getWeatherType } from './utils/weatherHelpers';
import { Header } from './components/common/Header';
import { SettingsModal } from './components/common/SettingsModal';
import { LocationSearchModal } from './components/location/LocationSearchModal';
import { WeatherScene } from './components/weather/WeatherScene';
import { HeroWeather } from './components/weather/HeroWeather';
import { HourlyForecastList } from './components/weather/HourlyForecastList';
import { DailyForecastGrid } from './components/weather/DailyForecastGrid';
import { WeatherMetricsGrid } from './components/weather/WeatherMetricsGrid';
import { HourlyDetailsCard } from './components/weather/HourlyDetailsCard';

const LAST_SKY_KEY = 'taqsio_last_sky';
const LAST_SKY_MAX_AGE_MS = 30 * 60 * 1000;
const VALID_WEATHER_TYPES = ['clear', 'partly-cloudy', 'cloudy', 'fog', 'rain', 'snow', 'storm'];

const getInitialSkyState = () => {
  try {
    const raw = localStorage.getItem(LAST_SKY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const age = Date.now() - Number(parsed?.ts);
      if (
        VALID_WEATHER_TYPES.includes(parsed?.weatherType) &&
        typeof parsed?.isDay === 'boolean' &&
        age >= 0 &&
        age < LAST_SKY_MAX_AGE_MS
      ) {
        return { weatherType: parsed.weatherType, isDay: parsed.isDay };
      }
    }
  } catch {
    // ignore storage errors
  }
  const hour = new Date().getHours();
  return { weatherType: 'clear', isDay: hour >= 6 && hour < 19 };
};

const App = () => {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('mizaji_lang') === 'en' ? 'en' : 'ar';
  });

  const [unit, setUnit] = useState(() => {
    return localStorage.getItem('mizaji_unit') === 'imperial' ? 'imperial' : 'metric';
  });

  const [showSearchModal, setShowSearchModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [moonDate, setMoonDate] = useState(() => new Date());

  const {
    location,
    displayName: locationDisplayName,
    detectGpsLocation,
    selectCity,
    searchCities,
    searchResults,
    isSearching,
    popularCities,
    favorites,
    recentCities,
    toggleFavorite,
    isFavorite,
  } = useLocation(lang);

  const { weatherData, loading, error, refreshWeather } = useWeather(
    location.lat,
    location.lon,
    lang
  );

  const initialSky = useMemo(getInitialSkyState, []);
  const current = weatherData?.current || null;
  const weatherType = useMemo(() => {
    return current ? getWeatherType(current.code) : initialSky.weatherType;
  }, [current, initialSky.weatherType]);
  const isDay = current ? current.isDay : initialSky.isDay;
  const skyTheme = useMemo(() => getSkyTheme(weatherType, isDay), [weatherType, isDay]);

  const isRtl = lang === 'ar';
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  useEffect(() => {
    localStorage.setItem('mizaji_lang', lang);
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang, isRtl]);

  useEffect(() => {
    localStorage.setItem('mizaji_unit', unit);
  }, [unit]);

  useEffect(() => {
    const metaTheme =
      document.getElementById('theme-color-meta') ||
      document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', skyTheme.themeColor);
    }
    document.documentElement.style.backgroundColor = skyTheme.themeColor;
  }, [skyTheme.themeColor]);

  useEffect(() => {
    if (!current) return;
    try {
      localStorage.setItem(
        LAST_SKY_KEY,
        JSON.stringify({
          weatherType,
          isDay,
          themeColor: skyTheme.themeColor,
          ts: Date.now(),
        })
      );
    } catch {
      // ignore storage errors
    }
  }, [current, weatherType, isDay, skyTheme.themeColor]);

  useEffect(() => {
    const timerId = setInterval(() => {
      setMoonDate(new Date());
    }, 30 * 60 * 1000);
    return () => clearInterval(timerId);
  }, []);

  const handleOpenSearch = useCallback(() => setShowSearchModal(true), []);
  const handleCloseSearch = useCallback(() => setShowSearchModal(false), []);
  const handleOpenSettings = useCallback(() => setShowSettingsModal(true), []);
  const handleCloseSettings = useCallback(() => setShowSettingsModal(false), []);

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-screen relative overflow-x-hidden select-none transition-colors duration-700"
      style={{
        background: skyTheme.pageBg,
        color: skyTheme.textPrimary,
      }}
    >
      {/* Dynamic Day/Night & Weather Sky Scene */}
      <WeatherScene
        weatherType={weatherType}
        isDay={isDay}
        latitude={location.lat}
        date={moonDate}
      />

      {/* Minimal Top Search Pill + Settings Trigger */}
      <Header
        lang={lang}
        locationDisplayName={locationDisplayName}
        onOpenSearch={handleOpenSearch}
        onOpenSettings={handleOpenSettings}
        skyTheme={skyTheme}
      />

      {/* Main Weather View */}
      <main className="relative z-10 w-full max-w-lg mx-auto px-4 pb-12">
        {error && !weatherData ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <CloudLightning className="w-12 h-12 mb-4 text-sky-300 opacity-90" />
            <h1 className="text-lg font-semibold mb-1.5">{t.oops}</h1>
            <p className="text-xs opacity-75 mb-5">{error}</p>
            <button
              type="button"
              onClick={refreshWeather}
              className="px-6 py-2.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-semibold transition-colors"
            >
              {t.retry}
            </button>
          </div>
        ) : loading && !weatherData ? (
          <div className="pt-4 pb-8 space-y-5 animate-pulse">
            <div className="space-y-3 pb-8">
              <div className="w-12 h-4 rounded-lg bg-white/15" />
              <div className="w-40 h-16 rounded-2xl bg-white/15" />
              <div className="w-36 h-4 rounded-lg bg-white/15" />
            </div>
            <div className="w-full h-32 rounded-3xl bg-white/10" />
            <div className="space-y-2">
              <div className="w-full h-12 rounded-2xl bg-white/10" />
              <div className="w-full h-12 rounded-2xl bg-white/10" />
              <div className="w-full h-12 rounded-2xl bg-white/10" />
            </div>
          </div>
        ) : weatherData ? (
          <>
            <HeroWeather
              current={weatherData.current}
              lang={lang}
              unit={unit}
              latitude={location.lat}
              date={moonDate}
            />

            <HourlyForecastList
              hourly={weatherData.hourly}
              lang={lang}
              unit={unit}
              skyTheme={skyTheme}
              latitude={location.lat}
              date={moonDate}
            />

            <DailyForecastGrid
              daily={weatherData.daily}
              currentIsDay={weatherData.current.isDay}
              lang={lang}
              unit={unit}
              skyTheme={skyTheme}
              latitude={location.lat}
              date={moonDate}
            />

            <WeatherMetricsGrid
              current={weatherData.current}
              lang={lang}
              unit={unit}
              skyTheme={skyTheme}
            />

            <HourlyDetailsCard
              current={weatherData.current}
              hourly={weatherData.hourly}
              lang={lang}
              unit={unit}
              skyTheme={skyTheme}
            />
          </>
        ) : null}
      </main>

      {/* City Search Modal */}
      <LocationSearchModal
        isOpen={showSearchModal}
        onClose={handleCloseSearch}
        onSelectCity={selectCity}
        onUseGps={detectGpsLocation}
        onSearch={searchCities}
        searchResults={searchResults}
        isSearching={isSearching}
        popularCities={popularCities}
        favorites={favorites}
        recentCities={recentCities}
        onToggleFavorite={toggleFavorite}
        isFavorite={isFavorite}
        lang={lang}
      />

      {/* Internal Settings Modal (Language, Units, Refresh) */}
      <SettingsModal
        isOpen={showSettingsModal}
        onClose={handleCloseSettings}
        lang={lang}
        onChangeLang={setLang}
        unit={unit}
        onChangeUnit={setUnit}
        onRefresh={refreshWeather}
        isLoading={loading}
      />
    </div>
  );
};

export default App;
