import express from "express";
import appConfig from "./config/app.config.js";
import { connectDB } from "./config/database.js";
import apiRouter from "./routes/index.js";
import { ErrorHandlerMiddleware } from "./middleware/error-handler.middleware.js";
import path from "node:path";
import authController from "./controllers/auth.controller.js";
import cookieParser from "cookie-parser";
import { config } from "dotenv";
import { engine } from "express-handlebars";
import { Protected } from "./middleware/protected.middleware.js";

config();

const app = express();

app.engine(`hbs`, engine({ extname: `hbs` }));
app.set(`view engine`, `hbs`);
app.set(`views`, path.join(process.cwd(), `src`, `views`));

app.use(express.json());
app.use(cookieParser(process.env.COOKIE_SECRET_KEY));

app.use(express.urlencoded({ extended: true }))

app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
app.use("/public", express.static(path.join(process.cwd(), "src", "public")));
connectDB()
    .then((res) => console.log(res))
    .catch((err) => console.log(err));

await authController.seeAdmins();

app.get("/login", (req, res) => {
    res.render("login");
});
app.get("/signup", (req, res) => {
    res.render("register");
    
});

app.get("/dashboard",Protected(true), (req, res) => {
    res.render("dashboard")
})

app.use("/api", apiRouter);

app.all("*splat", (req, res) => {
    res.status(404).send({
        success: false,
        message: `Given URL : ${res.url} not found`,
    });
});

app.use(ErrorHandlerMiddleware);

process.on("uncaughtException", (err) => {
    console.log("uncauht Exception: ", err);

    process.exit(1);
});

const server = app.listen(appConfig.APP_PORT, () => {
    console.log(`listining on ${appConfig.APP_PORT}`);
});

process.on("unhandledRejection", (reason, promise) => {
    console.log(
        "Unhandled rejection error reason",
        reason,
        " PROMISE: ",
        promise,
    );

    server.close(() => {
        process.exit(1);
    });
});
