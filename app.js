const express = require("express");
const weatherRoutes = require("./src/routes/weather.routes");
const logger = require("./src/middleware/Logger");
require("@dotenvx/dotenvx").config();

const app = express();
logger.debug('Application Started....');

//Convert JSON into the Object
app.use(express.json());


// API Routes
app.use("/api", weatherRoutes);

// If port from .env file is busy then it use port:3000
const PORT = process.env.PORT || 3000;

//  Server Startup
app.listen(PORT, () => {
    console.log(`Server started successfully on port ${PORT}`)
    logger.info(`Server started successfully on port ${PORT}`);
});