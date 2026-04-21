import mongoose, { SchemaTypes } from "mongoose";

const UserSchema = new mongoose.Schema(
    {
        name: {
            type: mongoose.SchemaTypes.String,
            required: true,
            min: [4, `Name must be at least 4 characters long.`],
        },
        age: {
            type: mongoose.SchemaTypes.Number,
            min: [16, `You must be 16 years old.`],
        },
        username: {
            type: mongoose.SchemaTypes.String,
            unique: true,
            required: true,
            min: [4, `Username must be at least 4 characters long.`],
        },
        password: {
            type: mongoose.SchemaTypes.String,
            required: true,
            min: [6, `Password must be at least 6 characters long.`],
        },
        image_url: {
            type: mongoose.SchemaTypes.String,
            default: null,
        },
        role: {
            type: mongoose.SchemaTypes.String,
            enum: [`USER`, `ADMIN`, `VIEWER`],
            default: "USER",
        },
        email: {
            type: mongoose.SchemaTypes.String,
            required: true,
            unique: true,
        },
    },
    {
        timestamps: true,
        versionKey: false,
        colletion: `users`,
    },
);

export const User = mongoose.model(`User`, UserSchema);
