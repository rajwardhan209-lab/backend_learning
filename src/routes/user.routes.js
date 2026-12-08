import { logOutUser, registerUser } from "../controllers/user.controller.js";
import { Router } from "express";
import { upload } from "../middlewares/multer.middleware.js";
import { verifJwt } from "../middlewares/auth.middleware.js";
const router = Router()

router.route('/register').post(upload.fields([
    {
        name:'avatar',
        maxCount:1
    },{
        name:'coverImage',
        maxCount:1
    }
]),registerUser)
router.route("/logout").post(verifJwt,logOutUser)

export {router as UserRouter}