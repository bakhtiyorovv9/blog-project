import Joi from "joi";

export const LoginShema = Joi.object({
    username: Joi.string().min(4).required(),
    password: Joi.string().alphanum().min(6).required(),
});
