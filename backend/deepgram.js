import { createClient } from '@deepgram/sdk';
import dotenv from 'dotenv';
dotenv.config();

const deepgramApiKey = process.env.DEEPGRAM_API_KEY;
const deepgram = createClient(deepgramApiKey);

export async function transcribeAudio(buffer) {
    try {
        const { result } = await deepgram.listen.prerecorded.transcribeFile(buffer, {
            model: 'general',
            smart_format: true,
            language: 'en-IN'
        });

        if (
            result &&
            result.results &&
            result.results.channels &&
            result.results.channels[0] &&
            result.results.channels[0].alternatives &&
            result.results.channels[0].alternatives[0]
        ) {
            return result.results.channels[0].alternatives[0].transcript;
        } else {
            console.error("Deepgram result malformed:", JSON.stringify(result));
            return ""; // return empty transcript
        }
    } catch (err) {
        console.error("❌ Deepgram transcription failed:", err.message);
        return ""; // return empty string on error
    }
}