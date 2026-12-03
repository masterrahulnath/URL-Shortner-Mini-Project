import { nanoid } from "nanoid";
import { URL } from "../models/url.models.js";

export async function handleGenerateShortUrl(req, res) {
    const body = req.body;
    
    if (!body || !body.url) {
        return res.status(400).json({ error: "URL is required" });
    }

    try {
        const parsedUrl = new globalThis.URL(body.url);

        if(!["http:", "https:"].includes(parsedUrl.protocol)) {
            return res.status(400).json({error: "Only HTTP and HTTPs URLs are allowed"})
        }
    }

    catch (err) {
        return res.status(400).json({error: "Only Valid URLs are allowed"})
    }

    const shortID = nanoid(8);
    try {    
    await URL.create({
        shortUrl: shortID,
        redirectedUrl: body.url,
        visitorHistory: [],
    })
        const allUrls = await URL.find({});
        return res.render("home", {
            id: shortID,
            urls: allUrls,
        })
    }
    catch(err) {
        return res.status(500).json({error: "Internal Server Error"});
    }
    
}

export async function handleGetAnalytics(req, res) {
    const shortUrl = req.params.shortUrl;
    try {

        const result = await URL.findOne({ shortUrl });
    
        if(!result) {
            return res.status(404).json({error: "Short URL not found"})
        }
        return res.json({
            totalClicks: result.visitorHistory.length,
            analytics: result.visitorHistory,
        })
    }
    
    catch(err) {
        return res.status(500).json({error: "Internal Server Error"});
    }
}

