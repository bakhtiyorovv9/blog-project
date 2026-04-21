import { User } from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import jwtConfig from "../config/jwt.config.js";
import { NotFoundException } from "../exceptions/not-found.exception.js";
import { BadRequestException } from "../exceptions/bad-request.exception.js";
import signature from "../config/signed.config.js";
import { config } from "dotenv";
import { sendEMAil } from "../helpers/mail.helper.js";

config();

const BASE_URL = process.env.BASE_URL;

class AuthController {
    #_userModel;
    constructor() {
        this.#_userModel = User;
    }

    login = async (req, res) => {
        const { username, password } = req.body;

        
        const existingUser = await this.#_userModel.findOne({ username });
        
        if (!existingUser) {
            throw new NotFoundException(`User not found`);
        }
        
        const isPassSame = await this.#_comparePass(
            password,
            existingUser.password,
        );

        if (!isPassSame) {
            return res.status(409).send({
                success: false,
                message: "Given password is invalid",
            });
        }

        // token generation

        const refreshToken = this.#_generateRefreshToken({
            username: existingUser.username,
        });

        const token = this.#_generateAccessToken({
            username: existingUser.username,
            role: existingUser.role,
        });
        
        res.cookie("token", token, {
            httpOnly: true,
            signed: true,
            secure: false,
            expires: new Date(Date.now() + 5_000),
        });

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            signed: true,
            secure: false,
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });
        
        // console.log(req.cookies, "cookies");
        // console.log(req.signedCookie, "signed cookies");
        res.redirect("/dashboard");
    };
    
    register = async (req, res) => {
        const { name, age, username, password, email } = req.body;

        const existingUser = await this.#_userModel.findOne({ username });

        if (existingUser) {
            return res.status(409).send({
                success: false,
                message: "Username already taken",
            });
        }

        const hashedPass = await this.#_hashPassword(password);

        const newUser = await this.#_userModel.insertOne({
            name,
            username,
            password: hashedPass,
            age,
            email,
            role: `USER`,
        });

        const token = this.#_generateAccessToken({
            username: newUser.username,
            role: newUser.role,
        });

        res.send({
            success: true,
            data: newUser,
            token,
        });
    };

    refresh = async (req, res, next) => {
        try {
            const { refreshToken } = req.body;

            if (!refreshToken) {
                throw new BadRequestException(`Token not given`);
            }

            const payload = jwt.verify(
                refreshToken,
                jwtConfig.REFRESH_TOKEN_SECRET_KEY,
            );

            const accessToken = this.#_generateAccessToken({ id: payload.id });
            res.send({
                success: true,
                data: {
                    accessToken,
                },
            });
        } catch (err) {
            next(err);
        }
    };
    seeAdmins = async () => {
        const admnis = [
            {
                name: "admin",
                username: "admin",
                password: "123456",
                email: "admin1@gmail.com",
            },
        ];

        for (let a of admnis) {
            const existingUser = await this.#_userModel.findOne({
                username: a.username,
            });

            if (!existingUser) {
                await this.#_userModel.insertOne({
                    ...a,
                    role: "ADMIN",
                    password: await this.#_hashPassword(a.password),
                });
            }
        }

        console.log(`ADMINS SEEDED`);
    };

    #_hashPassword = async (pass) => {
        const hashedPass = await bcrypt.hash(pass, 10);

        return hashedPass;
    };

    #_comparePass = async (originalPass, hashedPass) => {
        const isSame = await bcrypt.compare(originalPass, hashedPass);

        return isSame;
    };

    #_generateAccessToken = (payload) => {
        const token = jwt.sign(payload, jwtConfig.SECRET_KEY, {
            algorithm: "HS256",
            expiresIn: jwtConfig.EXPIRE_TIME,
        });

        return token;
    };

    #_generateRefreshToken = (payload) => {
        const token = jwt.sign(payload, jwtConfig.REFRESH_TOKEN_SECRET_KEY, {
            algorithm: "HS256",
            expiresIn: jwtConfig.REFRESH_TOKEN_EXPIRE_TIME,
        });

        return token;
    };

    forgotPass = async (req, res, next) => {
        try {
            const { email } = req.body;

            const foundedUser = await this.#_userModel.findOne({ email });

            if (!foundedUser) {
                throw new NotFoundException("User topilmadi!");
            }

            const signedUrl = signature.sign(
                `${BASE_URL}/auth/reset-password?userId=${foundedUser._id}`,
                { ttl: 1800 },
            );

            await sendEMAil(
                email,
                "Password reset",
                `Password reset link: ${signedUrl}`,
            );

            res.status(204).send();
        } catch (error) {
            next(error);
        }
    };

    resetPass = async (req, res, next) => {
        try {
            const { userId } = req.query;
            const { password } = req.body;

            if (!userId) {
                return res.status(400).json({ message: "userId topilmadi" });
            }

            const foundedUser = await this.#_userModel.findById(userId);

            if (!foundedUser) {
                throw new NotFoundException("User topilmadi!");
            }

            const hashedPass = await this.#_hashPassword(password);

            await this.#_userModel.updateOne(
                { _id: userId },
                { password: hashedPass },
            );

            res.status(204).send();
        } catch (error) {
            next(error);
        }
    };
    getSignupPage = (req, res) => {
        res.render("signup");
    };
}

export default new AuthController();
