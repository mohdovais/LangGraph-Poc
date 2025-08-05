import { tool } from "@langchain/core/tools";
import z from "zod";

type ApiSuccessResponseJson = {
    weather: [
        {
            id: number;
            main: string;
            description: string;
            icon: string;
        },
    ];
    base: string;
    main: {
        temp: number;
        feels_like: number;
        temp_min: number;
        temp_max: number;
        pressure: number;
        humidity: number;
        sea_level: number;
        grnd_level: number;
    };
    visibility: number;
    wind: {
        speed: number;
        deg: number;
        gust: number;
    };
    clouds: {
        all: number;
    };
    dt: number;
    sys: {
        country: string;
        sunrise: number;
        sunset: number;
    };
    timezone: number;
    id: number;
    name: string;
    cod: 200;
};

type ApiErrorResponseJson = {
    message: string;
    cod: number;
};

type ApiResponseJson = ApiSuccessResponseJson | ApiErrorResponseJson;

function isSuccess(
    response: ApiResponseJson,
): response is ApiSuccessResponseJson {
    return response.cod === 200;
}

async function getWeatherAsync(props: { location: string }) {
    const query = encodeURIComponent(props.location.trim());
    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${query}&mode=json&appid=${process.env.OPENWEATHERMAP_APPID}`;

    try {
        const response = await fetch(url);
        const json = await response.json() as ApiResponseJson;

        if (!isSuccess(json)) {
            return { message: json.message };
        }

        const temp_in_c = json.main.temp - 273.15; // kelvin to celcius
        const temp_in_f = temp_in_c * 9 / 5 + 32; // celcius to fahrenheit

        const weather = {
            temperature: temp_in_f.toFixed(1) + "°F (" + temp_in_c.toFixed(1) +
                "°C)",
            condition: json.weather[0].description,
            wind: `${json.wind.speed} mph from ${json.wind.deg}°`,
            humidity: json.main.humidity + "%",
            pressure: json.main.pressure + " in",
            visibility: (json.visibility / 1000) + " miles",
            sunrise: new Date(json.sys.sunrise * 1000).toISOString(),
            sunset: new Date(json.sys.sunset * 1000).toISOString(),
        };

        return weather;
    } catch (error) {
        return {
            message: String(error),
        };
    }
}

const getWeatherTool = tool(getWeatherAsync, {
    name: "get_weather",
    description: "Call to get the current weather.",
    schema: z.object({
        location: z.string().describe("Location to get the weather for."),
    }),
});

export { getWeatherTool };
