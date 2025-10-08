import { Session } from "../models/session.js";
import { User } from "../models/user.js";
import { gettingGitHubUser } from "../services/githubservice.js";
import { asyncHandler } from "../utils/asynHandler.js";

export const redirectToGitHub = async(req, res) => {
   
    
     const redirectUrl = `https://github.com/login/oauth/authorize?client_id=${process.env.GITHUB_CLIENT_ID}&redirect_uri=${process.env.GITHUB_REDIRECT_URI}&scope=user:email`;
     res.redirect(redirectUrl);
    
     
     res.end()

}

export const handleGitHubCallback = asyncHandler(async(req ,res) =>{
    const code = req.query.code;
    if (!code) {
        return res.status(400).json({ error: "Code not provided" });
    }
    const {name , email , avatar} = await gettingGitHubUser(code);
   const existingUser = await User.findOne({ email });
 
     if (existingUser) {
      
         const session = await Session.create({ userId: existingUser._id });
         res.cookie("sessionId", session._id, {
             httpOnly: true,
             secure: true,
         });
         existingUser.picture = avatar 
         existingUser.save();
       return  res.redirect("http://localhost:5173")
     } else {

             const newUser = await User.create(
                 {
                     name,
                     email,
                    picture: avatar,
                 },
                 
             );
           
             const session = await Session.create(
                 { userId: newUser._id },
               
             );
 
             res.cookie("sessionId", session._id, {
                 httpOnly: true,
                 secure: true,
             });
 
         
    return res.redirect("http://localhost:5173")

            }
    
})