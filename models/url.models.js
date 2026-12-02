import mongoose from "mongoose";

const urlSchema = new mongoose.Schema({
    shortUrl : {
        type: String,
        unique: true,
        required: true,
    },

    redirectedUrl : {
        type: String,
        required: true,
    },

    visitorHistory : [ { timestamp : { type : Number } } ],
},
  {timestamps: true}
);

export const URL = mongoose.model("url", urlSchema);