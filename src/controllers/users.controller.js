import path from "node:path";
import { NotFoundException } from "../exceptions/not-found.exception.js";
import { User } from "../models/user.model.js";
import fs from "node:fs/promises";
import { BadRequestException } from "../exceptions/bad-request.exception.js";
import { sendEMAil } from "../helpers/mail.helper.js";

    class UsersController {
        #_users;

        constructor() {
            this.#_users = User;
        }

        getAllUsers = async (req, res) => {
            const users = await User.find({}).select({
                name: 1,
                age: 1,
            username: 1,
        });

            // sendEMAil("jbm050690@gmail.com", "test", "test uchun")
            
        res.status(200).send({
            success: true,
            data: users,
        });
    };
    uploadUserImage = async (req, res, next) => {
        try {
            const username = req.user.username;
            const image = req.file;

            if (!image) {
                throw new BadRequestException(`Image is required`);
            }

            const foundedUser = await this.#_users.findOne({username});
            if (!foundedUser) {
                throw new NotFoundException(`User not found`);
            }

            if (foundedUser.image_url) {    
                const oldFileName = path.basename(foundedUser.image_url);
                await fs
                    .unlink(path.join(process.cwd(), `uploads/${oldFileName}`))
                    .catch(() => {});
            }

            await this.#_users.updateOne(
                { username: username },
                { $set: { image_url: image.filename } },
            );

            res.send({
                success: true,
                image_url: `/uploads/${image.filename}`,
            });
        } catch (error) {
            if (req.file?.filename) {
                await fs
                    .unlink(
                        path.join(
                            process.cwd(),
                            `uploads/${req.file.filename}`,
                        ),
                    )
                    .catch(() => {});
            }
            next(error);
        }
    };
}

export default new UsersController();
