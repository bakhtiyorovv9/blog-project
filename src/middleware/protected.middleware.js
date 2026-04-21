import jwt from "jsonwebtoken";
import jwtConfig from "../config/jwt.config.js";

export const Protected = (isProtected = true) => {
    return (req, res, next) => {
        if (!isProtected) {
            req.user = { role: `VIEWER` }
            return next();
        } ;


        const token = req.signedCookies?.token || req.headers.authorization?.split(" ")[1]



        if (!token) {
            return res.redirect("/login");
        }

        try {
            const payload = jwt.verify(token, jwtConfig.SECRET_KEY);
            req.user = payload;


            next();
        } catch (err) {
            // if (err instanceof jwt.TokenExpiredError) {
            //     return res.status(401).send({
            //         success: false,
            //         message: `Token already expired`,
            //     });
            // }

            // if (err instanceof jwt.JsonWebTokenError) {
            //     return res.status(400).send({
            //         success: false,
            //         message: `JWT tokenis invalid`,
            //     });
            // }
            // res.status(500).send({
            //     success: false,
            //     message: `Internal server error`,
            // });
            return req.redirect("/login")
        }
    };
};
