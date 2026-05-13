const schema = require("../models/URLSchema");
const logger = require("./Logger");

async function isURLValid(req, res, next) {

    try {

        logger.info(" URL validation started");

        const fullUrl = `${req.protocol}://${req.get("host")}${req.originalUrl}`;

        const result = schema.validate({ url: fullUrl });

        if (result.error) {

            logger.error(
                ` URL validation failed | ${result.error.message}`
            );

            return res.status(400).json({
                success: false,
                message: result.error.message
            });
        }

        logger.info(" URL validation completed successfully");

        next();

    } catch (error) {

        logger.error(
            `Middleware error during URL validation | ${error.message}`
        );

        return res.status(500).json({
            success: false,
            message: "Validation middleware failed"
        });
    }
}

module.exports = isURLValid;