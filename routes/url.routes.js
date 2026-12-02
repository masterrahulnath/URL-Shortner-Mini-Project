import express from "express";
import { handleGenerateShortUrl, handleGetAnalytics } from "../controllers/url.controllers.js";

export const router = express.Router();

router.post("/", handleGenerateShortUrl);
router.get("/analytics/:shortUrl", handleGetAnalytics);