import express from "express";
import { URL } from "../models/url.models.js";

export const StaticRouter = express.Router();

StaticRouter.get("/", async (req, res) => {
    const allUrls = await URL.find({});
    return res.render("home", {
        urls: allUrls,
    });
})
