const Joi = require("joi");

const schema = Joi.object({
    url: Joi.string().uri()
});

module.exports=schema;