import Joi from "joi";

export const RegisterShema = Joi.object({
    name: Joi.string().min(4).required(),
    age: Joi.number().integer().min(16).required(),
    username: Joi.string().min(4).required(),
    password: Joi.string().alphanum().min(6).required(),
    email: Joi.string().email().required()
});
