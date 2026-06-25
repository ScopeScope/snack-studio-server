const express = require('express');
const app = express();

// علشان نقدر نستقبل داتا حجمها كبير (صور وصوت) من Make
app.use(express.json({ limit: '100mb' }));

// مسار لاختبار إن السيرفر شغال
app.get('/', (req, res) => {
    res.send('Snack Studio FFmpeg Server is UP and Running!');
});

// المسار اللي Make هيبعت عليه الداتا
app.post('/generate', async (req, res) => {
    try {
        console.log('Received data from Make!');
        const { scenes, music } = req.body;
        
        // (ده المكان اللي هنحط فيه كود FFmpeg التقيل بتاع دمج الفيديو والصور والنصوص)
        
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