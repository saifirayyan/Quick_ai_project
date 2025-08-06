import express from 'express';
import { auth } from '../middleware/auth.js';
import { getPublishCreations, getUserCreations, toggleLikeCreation } from '../controllers/user.controller.js';

const router = express.Router();

router.get('/get-user-creations', auth, getUserCreations);
router.get('/get-publish-creations', auth, getPublishCreations);
router.post('/toggle-like-creation', auth, toggleLikeCreation);


export default router;