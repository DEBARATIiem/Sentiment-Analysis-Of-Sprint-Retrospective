import mongoose from "mongoose";

const audioSchema = new mongoose.Schema({
    url: {
        type: String,
        required: true,
    }, 
    transcription: {
        type: String,
        default: "",
    },           
    },{timestamps: true});

const Audio = mongoose.model("Audio", audioSchema);
export default Audio;