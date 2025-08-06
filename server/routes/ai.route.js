import express from "express";
import { generaBlogTitle, generateArticle, generateImage, removeBackground, removeObject, resumeReview } from "../controllers/ai.controller.js";
import { auth } from "../middleware/auth.js";
import { upload } from "../config/multer.js";


const router = express.Router();

router.post("/generate-article", auth, generateArticle);
router.post("/generate-blog-title", auth, generaBlogTitle);
router.post("/generate-image", auth, generateImage);
router.post("/remove-background", upload.single('image'), auth, removeBackground);
router.post("/remove-object",upload.single('image'), auth, removeObject);
router.post("/resume-review",upload.single('resume'), auth, resumeReview);

export default router; 