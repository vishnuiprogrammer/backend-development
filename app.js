import { fetchUserData } from "./src/services/UserInput.js";
import { schema } from "./src/models/UserSchemaValidator.js";
import { logger } from "./src/middleware/Logger.js";


logger.info("Initializing user validation service process...");
// Takes data from the user
const user = await fetchUserData();

logger.debug("Executing Joi schema validation step...");

const { error, value } = schema.validate(user, { abortEarly: false });  //By default it abort the validation when first error occur we need all errors from valiation
if (error) {
    logger.warn(`Validation failed with ${error.details.length} errors:`);
    error.details.forEach((err) => {
        logger.warn(`Validation Error - ${err.message}`);
    });
} else {
    value.password = "********";
    logger.info(`Validation successful! Registered User payload: ${JSON.stringify(value)}`);
}