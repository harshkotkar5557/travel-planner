import type { City, Forecast } from "../types";
import { WEATHER_BASE_URL } from "./constants";
import type { WeatherResponse } from "./type";

export async function getForecast(city: City): Promise<Forecast> {
  const params = new URLSearchParams({
    latitude: city.latitude.toString(),
    longitude: city.longitude.toString(),
    daily:
      "temperature_2m_max,precipitation_sum,wind_speed_10m_max,snowfall_sum",
    forecast_days: "1",
  });

  const response = await fetch(`${WEATHER_BASE_URL}/forecast?${params}`);

  if (!response.ok) {
    throw new Error("Failed to fetch weather forecast");
  }

  const data: WeatherResponse = await response.json();

  return {
    city,
    temperature: data.daily.temperature_2m_max[0] ?? 0,
    rainfall: data.daily.precipitation_sum[0] ?? 0,
    windSpeed: data.daily.wind_speed_10m_max[0] ?? 0,
    snowfall: data.daily.snowfall_sum[0] ?? 0,
  };
}
