const express = require("express");
const router = express.Router();

const { getWeather } = require("../controller/weather.controller");
const isURLValid = require("../middleware/URLVerifier.middleware");

router.get("/weather", isURLValid, getWeather);


module.exports = router;