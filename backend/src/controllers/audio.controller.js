import AudioModel from '../models/audio.model.js';
import path from "path";
import { spawn } from "child_process";

const saveAudioUrl = async (req, res) => {
  const { audioUrl } = req.body;

  try {
    const savedAudio = await AudioModel.create({ url: audioUrl });
    res.status(201)
    .json(savedAudio);
    console.log(savedAudio);
  } catch (err) {
    res.status(500).json({ error: 'Failed to save audio URL', details: err });
  }
}; 


const transcribeLocalAudio = async (req, res) => {
  try {
    const localPath = path.resolve("whisper-transcriber/audio_files/sample.mp3");

    const python = spawn("python", ["whisper-transcriber/whisper_transcribe.py", localPath]);

    let transcription = "";

    python.stdout.on("data", (data) => {
      transcription += data.toString();
    });

    python.on("close", async () => {
      const audioEntry = await Audio.create({
        url: localPath,
        transcription: transcription.trim(),
      });

      return res.status(200).json({
        message: "Transcription successful",
        data: audioEntry,
      });
    });

  } catch (err) {
    return res.status(500).json({
      message: "Transcription failed",
      error: err.message,
    });
  }
};


export { saveAudioUrl, transcribeLocalAudio };
