import express from 'express';
import { saveAudioUrl, transcribeLocalAudio } from '../controllers/audio.controller.js';

const router = express.Router();


router.post("/save-audio-url", saveAudioUrl); // Cloudinary URL
router.post("/transcribe-local", transcribeLocalAudio); // Local file path

export default router;
