import Joi from "joi";

export const CreateCommentSchema = Joi.object({
    text: Joi.string().min(1).required(),
    create_ad: Joi.string(),
    post: Joi.string().min(23),
});
