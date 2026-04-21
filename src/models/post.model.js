import mongoose from "mongoose";

const PostsSchema = new mongoose.Schema(
    {
        title: {
            type: mongoose.SchemaTypes.String,
            required: true,
        },
        content: {
            type: mongoose.SchemaTypes.String,
        },
        create_ad: {
            type: mongoose.Schema.Types.String,
            ref: `User`,
        },
        image_url: {
            type: mongoose.SchemaTypes.String,
            required: true,
        },
        video_url: {
            type: mongoose.SchemaTypes.String,
        },
    },
    {
        timestamps: true,
        versionKey: false,
        colletion: `posts`,
    },
);

export const Post = mongoose.model(`Post`, PostsSchema);
