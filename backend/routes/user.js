import {Router} from 'express';
import { Auth } from '../middlewares/auth.js';
import { logout, userProfile } from '../controller/user.js';
const router = Router();



router.get("/profile" , Auth , userProfile)
router.post("/logout" , Auth , logout)



export default router;
