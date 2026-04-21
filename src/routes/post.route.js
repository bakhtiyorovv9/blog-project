import { Router } from "express";
import { ValidationMiddleware } from "../middleware/validation.middlewar.js";
import { CreatePostSchema } from "../schemas/posts/create.post.schema.js";
import postController from "../controllers/post.controller.js";
import { Protected } from "../middleware/protected.middleware.js";
import { Roles } from "../middleware/roles.middleware.js";
import { upload } from "../config/multer.config.js";

const postRoute = Router();

postRoute
    .post(
        "",
        ValidationMiddleware(CreatePostSchema),
        Protected(true),
        Roles("USER", "ADMIN"),
        upload.fields([{ name: "image", maxCount: 1 }]),
        postController.createPost,
    )
    .get("", Protected(false), Roles(`VIEWER`), postController.getAllPosts)
    .delete(
        "",
        Protected(true),
        Roles(`USER`, `ADMIN`),

        postController.deletePost,
    )
    .get(
        "/:id",
        Protected(true),
        Roles(`ADMIN`, `USER`),
        postController.getPost,
    );


export default postRoute;
