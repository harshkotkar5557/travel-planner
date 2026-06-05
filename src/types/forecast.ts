import type { City } from "./city";

export interface Forecast {
  city: City;
  temperature: number;
  rainfall: number;
  windSpeed: number;
  snowfall: number;
}
