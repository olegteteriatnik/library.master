import Joi from 'joi';

export const envValidationSchema = Joi.object({
    PORT: Joi.number().default(3001),
    SECRET_KEY: Joi.string().required(),
    AUTH_USERNAME: Joi.string().required(),
    AUTH_PASSWORD: Joi.string().required(),
    DB_HOST: Joi.string().required(),
    DB_PORT: Joi.number().required(),
    DB_NAME: Joi.string().required(),
    DB_USER: Joi.string().required(),
    DB_PASSWORD: Joi.string().required(),
});
