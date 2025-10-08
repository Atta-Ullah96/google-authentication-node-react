import express from "express";
import { Auth } from "../middlewares/auth.js";
import authorizeRoles from "../middlewares/AuthorziedRole.js";
import { bannedUser, deleteUser, getAllManager, getAllUser, getBannedUsers, Logout, roleAssign, unbannedUser, userPosts } from "../controller/admin.js";


const router = express.Router();

// Only Admin (and maybe Manager for some cases) can access these
router.get(
  "/users",
  Auth,
  authorizeRoles("Admin", "Manager"), // Managers can also see users
  getAllUser
);

router.get("/ban/users" , Auth , authorizeRoles("Admin") , getBannedUsers)
router.get("/all/managers" , Auth , authorizeRoles("Admin") , getAllManager)
router.get("/user/posts" , Auth , authorizeRoles("Admin") , userPosts)


router.post(
  "/logout/:userId",
  Auth,
  authorizeRoles("Admin", "Manager"), // Maybe allow manager to force logout too
  Logout
);

router.post(
  "/ban/:userId",
  Auth,
  authorizeRoles("Admin"), // only Admin can ban
  bannedUser
);

router.post(
  "/unban/:userId",
  Auth,
  authorizeRoles("Admin"), // only Admin can unban
  unbannedUser
);

router.delete(
  "/delete/:userId",
  Auth,
  authorizeRoles("Admin"), // only Admin can delete users permanently
  deleteUser
);

router.post(
  "/role/:userId",
  Auth,
  authorizeRoles("Admin"), // only Admin can assign roles
  roleAssign
);

export default router;
