import mongoose from "mongoose";

const ViewsSchema = new mongoose.Schema(
    {
        post_id: {
            type: mongoose.SchemaTypes.ObjectId,
            required: true,
            ref: `Post`,
        },
        user_name: {
            type: mongoose.SchemaTypes.String,
            ref: `User`,
        },
    },
    {
        timestamps: true,
        versionKey: false,
        collection: "views",
    },
);

export  const Views = mongoose.model(`View`,ViewsSchema)
