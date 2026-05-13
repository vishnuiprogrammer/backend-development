import BaseJoi from "joi";  //It is used for apply the validation on the fields.
import JoiDate from "@joi/date";

const Joi = BaseJoi.extend(JoiDate);
// Created schema object using JOI to validate user information.
export const schema = Joi.object({
    username: Joi.string()
        .alphanum()
        .min(4)
        .required()
        .messages({
            'string.alphanum': 'Username must only contain letters and numbers',
            'string.min': 'Username must be at least 4 characters long',
            'any.required': 'Username is required',
            'string.empty': 'Username cannot be empty'
        }),
    email: Joi.string()
        .email()
        .required()
        .messages({
            'string.email': 'Please enter a valid email address',
            'any.required': 'Email is required',
            'string.empty': 'Email cannot be empty'
        }),
    password: Joi.string()
        .min(8)
        .max(30)
        .required()
        .messages({
            'string.min': 'Password must be at least 8 characters long',
            'string.max': 'Password cannot exceed 30 characters',
            'any.required': 'Password is required',
            'string.empty': 'Password cannot be empty'
        }),
    role: Joi.string()
        .valid('admin', 'user')
        .insensitive()
        .required()
        .messages({
            'any.only': 'Role must be either admin or user',
            'any.required': 'Role is required'
        }),
    birthDate: Joi.date()
        .format('YYYY-MM-DD')
        .max('now')
        .required()
        .messages({
            'date.base': 'Birth date must be a valid date',
            'date.format': 'Date format must be in this format YYYY-MM-DD',
            'date.max': 'Birth date cannot be in the future',
            'any.required': 'Birth date is required'
        }),
    createdAt: Joi.any()
});