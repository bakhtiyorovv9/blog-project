import { Comment } from "../models/comment.model.js";
import { Post } from "../models/post.model.js";
import { User } from "../models/user.model.js";
import { NotFoundException } from "../exceptions/not-found.exception.js";
import { ForbiddenException } from "../exceptions/forbiddent-exception.js";

class CommentsController {
    #_user_model;
    #_comments_model;
    #_post_model;
    constructor() {
        this.#_user_model = User;
        this.#_comments_model = Comment;
        this.#_post_model = Post;
    }

    createComment = async (req, res) => {
        const { text, post } = req.body;
        const user = req.user.username;

        const foundedUser = await this.#_user_model.findOne({ username: user });
        const foundedPost = await this.#_post_model.findById(post);

        if (!foundedUser) {
            throw new NotFoundException(`User not found`);
        }

        if (!foundedPost) {
            throw new NotFoundException(`Post not found`);
        }

        const newComment = await this.#_comments_model.insertOne({
            text,
            created_ad: user,
            post,
        });
        res.status(200).send({
            success: true,
            data: {
                newComment,
            },
        });
    };

    getAllCommentsByPost = async (req, res) => {
        const { post } = req.body;
        const user = req.user.username;

        const foundedUser = await this.#_user_model.findOne({ username: user });
        const foundedPost = await this.#_post_model.findById(post);

        if (!foundedUser) {
            throw new NotFoundException(`User not found`);
        }

        if (!foundedPost) {
            throw new NotFoundException(`Post not found`);
        }

        const comments = await this.#_comments_model.find({ post }).select({
            _id: 1,
            text: 1,
            created_ad: 1,
        });

        res.status(200).send({
            success: true,
            data: {
                comments,
            },
        });
    };
    deleteCommentById = async (req, res) => {
        const { comment } = req.body;
        const user = req.user.username;

        const foundedComment = await this.#_comments_model.findById({
            _id: comment,
        });

        if (!foundedComment) {
            throw new NotFoundException(`Comment not found`);
        }

        if (foundedComment.created_ad != user) {
            throw new ForbiddenException(`take delete only your comments`);
        }

        await this.#_comments_model.deleteOne({ _id: comment });

        res.status(200).send({
            success: true,
            message: `Comment is deleted`,
        });
    };
}

export default new CommentsController();
