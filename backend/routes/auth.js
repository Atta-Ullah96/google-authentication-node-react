import { Router } from "express";
import { loginWithGoogle } from "../controller/googleAuth.js";
import { handleGitHubCallback, redirectToGitHub } from "../controller/githubAuth.js";
const router = Router();



router.post("/google" , loginWithGoogle)
router.get("/github", redirectToGitHub);
router.get("/github/callback", handleGitHubCallback);



export default router;