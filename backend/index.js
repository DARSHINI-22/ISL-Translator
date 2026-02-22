import express from 'express';
import multer from 'multer';
import cors from 'cors';
import morgan from 'morgan';
import { transcribeAudio } from './deepgram.js';

const app = express();
const upload = multer();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.post('/transcribe', upload.single('audio'), async (req, res) => {
    try {
        const buffer = req.file.buffer;
        const transcript = await transcribeAudio(buffer);
        res.json({ transcript });
    } catch (error) {
        console.error('Transcription error:', error);
        res.status(500).json({ error: 'Transcription failed' });
    }
});

app.listen(5000, () => {
    console.log('✅ Server running on http://localhost:5000');
});