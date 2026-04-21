import { Router } from "express";
import authRouter from "./auth.route.js";
import postRoute from "./post.route.js";
import UsersRoute from "./users.route.js";
import CommentSRoute from "./comment.route.js";

const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/posts", postRoute);
apiRouter.use("/users", UsersRoute)
apiRouter.use("/comments", CommentSRoute)

export default apiRouter;
