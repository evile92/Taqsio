import { useState, useEffect, useCallback, useRef } from 'react';
import { TRANSLATIONS } from '../constants/translations';
import { extractHHMM } from '../utils/weatherHelpers';

const buildWeatherState = (data, aqData = null) => {
  const dailyRaw = data.daily;
  const daily = dailyRaw.time.slice(0, 5).map((time, i) => ({
    time,
    code: dailyRaw.weather_code[i],
    tempMax: dailyRaw.temperature_2m_max[i],
    tempMin: dailyRaw.temperature_2m_min[i],
    sunrise: extractHHMM(dailyRaw.sunrise?.[i]),
    sunset: extractHHMM(dailyRaw.sunset?.[i]),
    uvMax: dailyRaw.uv_index_max?.[i] ?? 0,
    precipSum: dailyRaw.precipitation_sum?.[i] ?? 0,
    precipProb: dailyRaw.precipitation_probability_max?.[i] ?? 0,
  }));

  const currentRaw = data.current;
  const hourlyRaw = data.hourly;
  const currentHourPrefix = typeof currentRaw.time === 'string' ? currentRaw.time.slice(0, 13) : '';
  const foundIdx = currentHourPrefix
    ? hourlyRaw.time.findIndex((t) => t.startsWith(currentHourPrefix))
    : 0;
  const startIdx = foundIdx >= 0 ? foundIdx : 0;

  const hourly = [];
  for (let offset = 0; offset < 24 && startIdx + offset < hourlyRaw.time.length; offset += 1) {
    const idx = startIdx + offset;
    const isNow = offset === 0;
    hourly.push({
      time: hourlyRaw.time[idx],
      timeLabel: isNow ? null : extractHHMM(hourlyRaw.time[idx]),
      isNow,
      temp: isNow ? currentRaw.temperature_2m : hourlyRaw.temperature_2m[idx],
      humidity: isNow ? currentRaw.relative_humidity_2m : (hourlyRaw.relative_humidity_2m?.[idx] ?? 0),
      precipProb: hourlyRaw.precipitation_probability?.[idx] ?? 0,
      precipAmount: isNow ? (currentRaw.precipitation ?? hourlyRaw.precipitation?.[idx] ?? 0) : (hourlyRaw.precipitation?.[idx] ?? 0),
      wind: isNow ? currentRaw.wind_speed_10m : (hourlyRaw.wind_speed_10m?.[idx] ?? 0),
      windDirection: isNow ? currentRaw.wind_direction_10m : (hourlyRaw.wind_direction_10m?.[idx] ?? null),
      code: isNow ? currentRaw.weather_code : hourlyRaw.weather_code[idx],
      isDay: isNow ? currentRaw.is_day === 1 : hourlyRaw.is_day?.[idx] === 1,
    });
  }

  const aqCurrent = aqData?.current;
  const hasValidAqi =
    aqCurrent &&
    aqCurrent.us_aqi !== null &&
    aqCurrent.us_aqi !== undefined &&
    !Number.isNaN(Number(aqCurrent.us_aqi));
  const airQuality = hasValidAqi
    ? {
        aqi: Math.round(Number(aqCurrent.us_aqi)),
        pm25:
          aqCurrent.pm2_5 !== null &&
          aqCurrent.pm2_5 !== undefined &&
          !Number.isNaN(Number(aqCurrent.pm2_5))
            ? Number(aqCurrent.pm2_5)
            : null,
        pm10:
          aqCurrent.pm10 !== null &&
          aqCurrent.pm10 !== undefined &&
          !Number.isNaN(Number(aqCurrent.pm10))
            ? Number(aqCurrent.pm10)
            : null,
      }
    : null;

  const today = daily[0];
  return {
    current: {
      temp: currentRaw.temperature_2m,
      feelsLike: currentRaw.apparent_temperature ?? currentRaw.temperature_2m,
      humidity: currentRaw.relative_humidity_2m,
      dewPoint: currentRaw.dew_point_2m ?? null,
      wind: currentRaw.wind_speed_10m,
      windDirection: currentRaw.wind_direction_10m,
      pressure: Math.round(currentRaw.surface_pressure ?? 1013),
      uvIndex: currentRaw.uv_index ?? 0,
      code: currentRaw.weather_code,
      isDay: currentRaw.is_day === 1,
      localTime: currentRaw.time,
      tempMax: today?.tempMax ?? currentRaw.temperature_2m,
      tempMin: today?.tempMin ?? currentRaw.temperature_2m,
      sunrise: today?.sunrise ?? '--:--',
      sunset: today?.sunset ?? '--:--',
      todayPrecipSum: today?.precipSum ?? 0,
      todayPrecipProb: today?.precipProb ?? 0,
      airQuality,
    },
    hourly,
    daily,
    timezone: data.timezone,
  };
};

export const useWeather = (lat, lon, lang = 'en') => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const abortControllerRef = useRef(null);

  const fetchWeather = useCallback(async () => {
    if (lat === undefined || lat === null || lon === undefined || lon === null) return;

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setLoading(true);
    setHasError(false);

    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}`
        + '&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,wind_direction_10m,surface_pressure,uv_index,dew_point_2m'
        + '&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,precipitation,weather_code,wind_speed_10m,wind_direction_10m,is_day'
        + '&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max'
        + '&forecast_days=5&timezone=auto';

      const aqUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}`
        + '&current=us_aqi,pm2_5,pm10'
        + '&timezone=auto';

      const fetchAq = fetch(aqUrl, { signal: controller.signal })
        .then((res) => (res.ok ? res.json() : null))
        .then((json) => (json && !json.error ? json : null))
        .catch(() => null);

      const [res, aqData] = await Promise.all([
        fetch(url, { signal: controller.signal }),
        fetchAq,
      ]);
      if (!res.ok) throw new Error('API Error');

      const data = await res.json();
      if (data.error) throw new Error(data.reason || 'API Error');

      setWeatherData(buildWeatherState(data, aqData));
    } catch (err) {
      if (err.name === 'AbortError') return;
      console.error('Weather fetch error:', err);
      setHasError(true);
    } finally {
      if (abortControllerRef.current === controller) {
        setLoading(false);
      }
    }
  }, [lat, lon]);

  useEffect(() => {
    fetchWeather();
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [fetchWeather]);

  const error = hasError ? (TRANSLATIONS[lang]?.fetchError || TRANSLATIONS.en.fetchError) : null;

  return {
    weatherData,
    loading,
    error,
    refreshWeather: fetchWeather,
  };
};
