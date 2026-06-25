const express = require('express');
const ffmpeg = require('fluent-ffmpeg');
const ffmpegPath = require('ffmpeg-static');

// ربط المونتاج بالحزمة الداخلية اللي حملناها
ffmpeg.setFfmpegPath(ffmpegPath);

const app = express();

app.use(express.json({ limit: '100mb' }));

app.get('/', (req, res) => {
    res.send('Snack Studio Node-FFmpeg Server is UP and Running!');
});

app.post('/generate', async (req, res) => {
    try {
        console.log('Received data from Make!');
        const { scenes, music } = req.body;
        
        // (هنا هينزل كود دمج الفيديو والصور بعد ما نتأكد إن الاتصال تم)
        
        res.json({ success: true, message: 'Ready to process video' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: err.message });
    }
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});
