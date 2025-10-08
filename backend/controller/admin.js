
import { Notes } from "../models/notes.js";
import { Session } from "../models/session.js";
import { User } from "../models/user.js";
import { asyncHandler } from "../utils/asynHandler.js";

export const getAllUser = asyncHandler(async(req ,res , next) =>{

    const users = await User.find({role:{$in:["User"]}});
    if(!users){
        return res.status(404).json({success:false , message : "can't find the Users"})
    }

    res.status(200).json({success:true , users})
})

export const Logout = asyncHandler(async(req ,res,next) =>{
    const {userId} = req.params;

    const session = await Session.findOne({userId});
    if(!session){
        return res.status(404).json({success:false , message : "access denied"})
    }
    await session.deleteOne()
     
    res.status(201).json({success:true , message : "user Logout Successfully"})
})

export const  bannedUser = asyncHandler(async(req ,res,next) =>{
    const {userId} = req.params;
    console.log(userId);
    
    const session = await Session.findOne({userId});
    console.log(session);
    
      if(!session){
        return res.status(404).json({success:false , message : "access denied"})
    }
    await session.deleteOne()

    const user = await User.findOne({_id: userId})
    user.isBanned = true ;
    await user.save();
    
    res.status(201).json({success:true , message : "user banned Successfully"})

})

export const unbannedUser = asyncHandler(async(req ,res,next) =>{
    const {userId} = req.params;
    const user = await User.findOne({_id: userId});
    user.isBanned = false;
    await user.save();
    res.status(201).json({success:true , message : "user  account recover successfully"})
})


export const deleteUser = asyncHandler(async(req ,res,next) =>{
     const {userId} = req.params;
    const session = await Session.findByIdAndDelete(userId);
      if(!session){
        return res.status(404).json({success:false , message : "access denied"})
    }
    
    const user = await User.findByIdAndDelete({_id: userId})

    res.status(200).json({success:true , message : "user deleted permanently"})
})

export const roleAssign = asyncHandler(async(req ,res,next) =>{
    const {userId} = req.params;
    const {role} = req.body;

        if (req.user.role !== "Admin") {
        return res.status(403).json({ success: false, message: "Only admins can assign roles" });
    }

    // Validate role
    const allowedRoles = ["Admin", "Manager", "User"];
    if (!allowedRoles.includes(role)) {
        return res.status(400).json({ success: false, message: "Invalid role" });
    }

    const user = await User.findById(userId);
   if (!user) {
        return res.status(404).json({ success: false, message: "User not found" });
    }

    user.role = role
    await user.save();
    res.status(201).json({success: true , message : "Role Assign successfully to the user"})
})

export const getBannedUsers  = asyncHandler(async(req ,res,next) =>{
  

    const bannedUsers = await User.find({isBanned:true});
    if(!bannedUser){
        return res.status(404).json({success:false , message : "banned user not found"})
    }

    res.status(200).json({success:true  , bannedUsers})
})

export const getAllManager = asyncHandler(async(req ,res,next) =>{
    const allManager = await User.find({role : "Manager"});
    if(!allManager){
        return res.status(404).json({success:false , message: "Managers not found"})
    }

    res.status(200).json({success:true , allManager})
})

export const userPosts = asyncHandler(async(req ,res,next) =>{
    const userPosts = await Notes.find({}).populate("userId")
    
    res.status(200).json({success:true , userPosts})
    
})