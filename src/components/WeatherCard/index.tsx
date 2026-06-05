import type { Forecast } from "../../types";

interface WeatherCardProps {
  forecast: Forecast;
}

export function WeatherCard({ forecast }: WeatherCardProps) {
  return (
    <section className="weather-card">
      <h2>{forecast.city.name}</h2>

      <div>
        <strong>Temperature:</strong> {forecast.temperature}°C
      </div>

      <div>
        <strong>Rainfall:</strong> {forecast.rainfall} mm
      </div>

      <div>
        <strong>Wind Speed:</strong> {forecast.windSpeed} km/h
      </div>

      <div>
        <strong>Snowfall:</strong> {forecast.snowfall} cm
      </div>
    </section>
  );
}
