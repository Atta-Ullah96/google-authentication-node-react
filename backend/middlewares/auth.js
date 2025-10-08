import { Session } from "../models/session.js";
import { User } from "../models/user.js";

export const Auth = async(req, res, next) => {
    const sessionId = req.cookies.sessionId;
   
   
    
    
    if (!sessionId) {
        return res.status(401).json({ message: "Unauthorized with no session Id" });
    }
    
   const session =   await Session.findById(sessionId)
   if(!session){
    return res.status(401).json({ message: "Unauthorized not found session in session collection" });
   }
   const user = await User.findById(session.userId).select("-password");
   if(!user){
    return res.status(401).json({ message: "Unauthorized user not found with that id in user" });
   }
   req.user = user;     
    next()
      
}