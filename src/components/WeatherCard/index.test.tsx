import { render, screen } from "@testing-library/react";
import { WeatherCard } from ".";
import type { Forecast } from "../../types";
import { describe, it, expect } from "vitest";

describe("WeatherCard", () => {
  const forecast: Forecast = {
    city: {
      id: 1,
      name: "London",
      latitude: 0,
      longitude: 0,
      country: "United Kingdom",
    },
    temperature: 25,
    rainfall: 2,
    windSpeed: 10,
    snowfall: 0,
  };

  it("renders forecast information", () => {
    render(<WeatherCard forecast={forecast} />);

    expect(screen.getByText("London")).toBeInTheDocument();

    expect(screen.getByText(/temperature/i).parentElement).toHaveTextContent(
      "Temperature: 25°C",
    );

    expect(screen.getByText(/rainfall/i).parentElement).toHaveTextContent(
      "Rainfall: 2 mm",
    );

    expect(screen.getByText(/wind speed/i).parentElement).toHaveTextContent(
      "Wind Speed: 10 km/h",
    );

    expect(screen.getByText(/snowfall/i).parentElement).toHaveTextContent(
      "Snowfall: 0 cm",
    );
  });
});
