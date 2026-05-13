const axios = require("axios");
const logger = require("../middleware/Logger");

const fetchWeather = async (city) => {
    try {
        logger.info(`Fetching weather details for city: ${city}`);

        const API_KEY = process.env.API_KEY;
        const BASE_URL = process.env.BASE_URL;

        const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`;

        logger.info(`Sending request to Weather API`);

        const response = await axios.get(url);

        logger.info(`Weather data fetched successfully for ${city}`);

        return response.data;

    } catch (error) {

        logger.error(
            ` Failed to fetch weather data for city: ${city} | Reason: ${error.message}`
        );

        throw error;
    }
};

module.exports = { fetchWeather };