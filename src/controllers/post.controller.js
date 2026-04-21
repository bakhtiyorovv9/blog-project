import mongoose from "mongoose";
import { Post } from "../models/post.model.js";
import { User } from "../models/user.model.js";
import { NotFoundException } from "../exceptions/not-found.exception.js";
import authController from "./auth.controller.js";
import { Views } from "../models/views.model.js";

class PostController {
    #_authController;
    constructor() {
        this.post_model = Post;
        this.user_model = User;
        this.views_model = Views;
        this.#_authController = authController;
    }

    createPost = async (req, res) => {
        const { title, content } = req.body;
        const username = req.user.username;

        console.log(username);

        const userFounded = await User.findOne({ username });

        if (!userFounded) {
            throw new NotFoundException(`Not Found`);
        }

        const newPost = await this.post_model.insertOne({
            title,
            content,
            create_ad: username,
            image_url: `/uploads/${req.files.image[0].filename}`,
            video_url: req.files?.video?.[0]?.filename
                ? `/uploads/${req.files?.video?.[0]?.filename}`
                : null,
        });

        return res.send({
            success: true,
            data: newPost,
        });
    };

    getAllPosts = async (req, res) => {
        const posts = await this.post_model.find();

        return res.send({
            success: true,
            data: posts,
        });
    };

    deletePost = async (req, res, next) => {
        console.log(`ishladi`);

        const { title } = req.body;
        const username = req.user.id;
        const postFounded = await this.post_model.findOne({ title, username });

        console.log(title);

        if (!postFounded) {
            throw new NotFoundException(`Post not found`);
        }

        await this.post_model.deleteOne({ title });

        return res.send({
            success: true,
            mesage: `Post deleted`,
        });
    };
    getPost = async (req, res, next) => {
        const user = req.user.username;
        const { id } = req.params;

        const foundedPost = await this.post_model.findById(id);

        console.log(foundedPost)

        if (!foundedPost) {
            throw new NotFoundException(`post not found`);
        }

        await this.views_model.insertOne({
            user_name: user,
            post_id : id,
        });

        res.status(200).send({
            success: true,
            data:foundedPost
        })
    };
}

export default new PostController();
