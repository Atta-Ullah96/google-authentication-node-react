import mongoose from "mongoose";

const  userSchema = new mongoose.Schema({
  name: {   
    type: String,
  
    },
    email:{
        type: String,
        
        unique: true,
    },
    password: {
        type: String,
        
    },
    picture:{
        type: String,
        default: "https://iconarchive.com/download/i107272/Flat-UI-Icons/User-Interface/user.ico",
    },
    role:{
        type:String,
        enum:["Admin" , "Manager"  , "User"],
        default:"User"
    },
    isBanned:{
        type:Boolean,
        default:false
    }


},{timestamps:true})

export const User = mongoose.model("USER", userSchema);