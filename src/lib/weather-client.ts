import { cachePolicy } from "@/config/cache";
import { weatherResponse } from "@/lib/weather.mjs";

/**
 * The site's current weather as the /api/weather response. Static hosts have
 * no server (npm run deploy -- firebase sets NEXT_PUBLIC_WEATHER_DIRECT), so
 * there the browser asks the weather service itself, parsed the same way.
 * The caller passes the place, so the profile stays out of the client bundle.
 */
export function fetchWeather(
  signal: AbortSignal,
  location: { latitude: number; longitude: number },
): Promise<Response> {
  if (process.env.NEXT_PUBLIC_WEATHER_DIRECT === "1")
    return weatherResponse(
      {
        enabled: true,
        location,
        policy: cachePolicy.weather,
        cacheControl: "no-store",
      },
      // The request keeps its own timeout and also stops with the caller.
      (input, init) =>
        fetch(input, {
          ...init,
          signal:
            init?.signal && typeof AbortSignal.any === "function"
              ? AbortSignal.any([init.signal, signal])
              : signal,
        }),
    );
  return fetch("/api/weather", { signal });
}
