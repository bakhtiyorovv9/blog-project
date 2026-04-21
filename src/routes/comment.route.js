import { Router } from "express";
import { ValidationMiddleware } from "../middleware/validation.middlewar.js";
import { CreateCommentSchema } from "../schemas/comments/create.comment.shema.js";
import CommentController from "../controllers/comment.controller.js";
import { Protected } from "../middleware/protected.middleware.js";
import { Roles } from "../middleware/roles.middleware.js";
import commentController from "../controllers/comment.controller.js";


const CommentSRoute = Router()

CommentSRoute
    .post("", Protected(true), ValidationMiddleware(CreateCommentSchema), CommentController.createComment)
    .get("", Protected(true), Roles(`USER`, `ADMIN`), commentController.getAllCommentsByPost)
    .delete("",Protected(true),Roles("USER","ADMIN"), commentController.deleteCommentById)

export default CommentSRoute