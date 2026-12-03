import express from "express";
import { router } from "./routes/url.routes.js";
import { connectMongoDB } from "./connection.js";
import { URL } from "./models/url.models.js";
import dotenv from "dotenv";
import path from "path";
import { StaticRouter } from "./routes/StaticPage.routes.js";

dotenv.config();

const app = express();
const port = process.env.PORT;

async function startServer() {
    try {
        await connectMongoDB(process.env.MONGO_URL)
        app.listen(port, () => console.log("URL Shortner Server Started"));
    }

    catch (err) {
        console.log("URL Shortner Server Error", err)
        process.exit(1);
    }
}

app.use(express.json());
app.use(express.urlencoded({ extended : false }))
app.use("/url", router);
app.use("/home", StaticRouter);


app.set("view engine", "ejs");
app.set("views", path.resolve("./views"))



app.get("/:shortUrl", async (req, res) => {
    const shortUrl = req.params.shortUrl;

    try {

        const entry = await URL.findOneAndUpdate({
            shortUrl
        }, {
            $push: {
                visitorHistory: {
                    timestamp: Date.now(),
                }
            }
        })
    
        if(!entry) {
            return res.status(404).send("Short URL not found")
        }
    
        res.redirect(entry.redirectedUrl)
    }
    catch (err) {
        return res.status(500).json({error: "Internal Server Error"});
    }
})

startServer();

