const weatherService = require("../services/weather.service");
const logger = require("../middleware/Logger");

const getWeather = async (req, res) => {
    try {

        const city = req.body.city;

        logger.info(`Incoming weather request for city: ${city}`);

        const data = await weatherService.fetchWeather(city);

        logger.info(`Weather response sent successfully for city: ${city}`);

        res.status(200).json({
            success: true,
            data
        });

    } catch (error) {

        logger.error(
            `Controller failed while processing weather request | ${error.message}`
        );

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

module.exports = { getWeather };