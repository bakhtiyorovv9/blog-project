import mongoose from "mongoose";

const CommentsSchema = new mongoose.Schema(
    {
        text: {
            type: mongoose.SchemaTypes.String,
            required: true,
            min: [1, `Comment must be at least 1 characters long.`],
        },
        created_ad: {
            type: mongoose.Schema.Types.String,
            ref: `User`,
        },
        post: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: `Post`,
        },
    },
    {
        timestamps: true,
        versionKey: false,
        colletion: `comments`,
    },
);

export const Comment = mongoose.model(`Comment`, CommentsSchema);
