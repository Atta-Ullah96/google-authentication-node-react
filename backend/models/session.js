import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "USER",
    }

},{timestamps:true});


export const Session = mongoose.model("SESSION", sessionSchema);
