import Joi from "joi";

export const CreatePostSchema = Joi.object({
    title: Joi.string().required(),
    content: Joi.string().required(),
});

