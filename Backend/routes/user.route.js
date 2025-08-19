import express from "express";
import signup from "../controller/user.controller.signup.js";
import login from "../controller/user.controller.login.js";
import logout from "../controller/user.controller.logout.js";

const router = express.Router();
router.post("/signup", signup);

router.post("/login", login);

router.post("/logout", logout);

export default router;