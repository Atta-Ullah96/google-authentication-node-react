import { Session } from "../models/session.js";
import { User } from "../models/user.js";
import { asyncHandler } from "../utils/asynHandler.js"

export const userProfile = asyncHandler( async (req ,res) =>{
   
    

    const  user = await User.findById(req.user._id).select("-password");
    if(!user){
        return res.status(404).json({message:"User not found"})
    }
    res.status(200).json({
        message:"User profile fetched successfully",
        user
    })
});


export  const logout = asyncHandler(async (req, res) => {
    const sessionId = req.cookies.sessionId;
    if (!sessionId) {
        return res.status(401).json({ message: "Unauthorized with no session Id" });
    }
    const session = await Session.findByIdAndDelete(sessionId);
    if (!session) {
        return res.status(401).json({ message: "Unauthorized not found session in session collection" });
    }
    res.clearCookie("sessionId", {
        httpOnly: true,
        secure: true,
    });
    res.status(200).json({success: true ,  message: "Logout successful" });

});