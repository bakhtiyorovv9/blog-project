import { Router } from "express";
import { Protected } from "../middleware/protected.middleware.js";
import usersController from "../controllers/users.controller.js";
import { upload } from "../config/multer.config.js";

const UsersRoute = Router()

UsersRoute.get("", Protected(true), usersController.getAllUsers)
    .post("/upload/image",Protected(true), upload.single("image"),usersController.uploadUserImage)

export default UsersRoute