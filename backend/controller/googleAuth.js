import mongoose from "mongoose";
import { Session } from "../models/session.js";
import { User } from "../models/user.js";
import { verifyGoogleToken } from "../services/googleVerifyTokenService.js";
import { asyncHandler } from "../utils/asynHandler.js";

export const loginWithGoogle = asyncHandler(async (req, res, next) => {
    const { token } = req.body;

    const { sub, email, name, picture } = await verifyGoogleToken(token);

    const existingUser = await User.findOne({ email });
    if(existingUser.isBanned === true){
        return res.status(401).json({success:false  , message : "your account has been blocked please contact to the admin"})
    }

    if (existingUser) {
        let session = await Session.findOne({ userId: existingUser._id });

        if (!session) {
            session = await Session.create({ userId: existingUser._id });
        } else {
            session.updatedAt = Date.now(); // optional: refresh session timestamp
            await session.save();
        }
        res.cookie("sessionId", session._id, {
            httpOnly: true,
            secure: true,
        });
        existingUser.picture = picture;
        await existingUser.save();
        return res.status(200).json({success:true , message: "Login successful" });
    } else {
      

            // Create new user in transaction
            const newUser = await User.create(
                {
                    name:name,
                    email:email,
                    picture:picture,
                },
                
            );
          
            

            // Create session for that user inside transaction
            const session = await Session.create(
                { userId: newUser._id },
              
            );

          

            // Set cookie after commit
            res.cookie("sessionId", session._id, {
                httpOnly: true,
                secure: true,
            });

            res.status(201).json({
                message: "User created successfully",
                userId: newUser._id,
            });
       
    }
});
