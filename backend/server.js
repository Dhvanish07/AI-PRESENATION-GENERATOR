const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const PptxGenJS = require('pptxgenjs');
const path = require('path');
const fs = require('fs');
const os = require('os');

dotenv.config();
const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

// Persistent pages storage
const pagesFile = path.join(__dirname, 'pages.json');
let collectedPages = [];
try { if (fs.existsSync(pagesFile)) collectedPages = JSON.parse(fs.readFileSync(pagesFile, 'utf8') || '[]'); } catch (e) { collectedPages = []; }
function persistPages() { fs.writeFileSync(pagesFile, JSON.stringify(collectedPages, null, 2)); }

// Deterministic local slide generator
function heuristicGenerateSlidesFromText(text) {
    const lines = String(text || '').split('\n').map(l => l.trim()).filter(Boolean);
    const topicMatch = /Topic:\s*(.+)/i.exec(text);
    const slidesMatch = /Slides:\s*(\d+)/i.exec(text);
    const topic = topicMatch ? topicMatch[1].trim() : 'Presentation';
    const count = slidesMatch ? Math.max(1, Math.min(20, parseInt(slidesMatch[1], 10))) : Math.min(8, Math.max(1, Math.ceil((lines.length || 1) / 4)));

    const slides = [];
    slides.push({ title: `${topic}: Overview`, bullets: lines.slice(0, 3) });
    let cursor = 3;
    for (let i = 1; i <= count - 2; i++) {
        const bullets = lines.slice(cursor, cursor + 3);
        slides.push({ title: `${topic}: Point ${i}`, bullets: bullets.length ? bullets : [`Detail ${i}`] });
        cursor += 3;
    }
    slides.push({ title: `${topic}: Conclusion`, bullets: ['Summary', 'Next steps'] });
    return slides;
}

async function writePptxToTemp(slides) {
    const pptx = new PptxGenJS();
    (slides || []).forEach(s => {
        const slide = pptx.addSlide();
        slide.addText(s.title || '', { x: 0.5, y: 0.3, fontSize: 28, bold: true });
        if (Array.isArray(s.bullets) && s.bullets.length) {
            const bulletsText = s.bullets.map(b => `• ${b}`).join('\n');
            slide.addText(bulletsText, { x: 0.5, y: 1.1, fontSize: 18 });
        }
    });

    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pptx-'));
    const fileName = `Generated_Presentation_${Date.now()}.pptx`;
    const filePath = path.join(tmpDir, fileName);
    await pptx.writeFile({ fileName: filePath });
    return { filePath, fileName };
}

async function generatePptxBuffer(slides) {
    const { filePath, fileName } = await writePptxToTemp(slides);
    const buf = fs.readFileSync(filePath);
    try { fs.unlinkSync(filePath); } catch (e) { }
    try { fs.rmdirSync(path.dirname(filePath)); } catch (e) { }
    return { buffer: buf, fileName };
}

app.post('/collect-page', (req, res) => {
    const { url, title, text } = req.body || {};
    if (!url || !text) return res.status(400).json({ error: 'url and text are required' });
    const entry = { id: Date.now(), url, title: title || '', text };
    collectedPages.push(entry);
    persistPages();
    res.json({ message: 'collected', entry });
});

app.get('/pages', (req, res) => res.json({ pages: collectedPages }));
app.post('/clear-pages', (req, res) => { collectedPages = []; persistPages(); res.json({ message: 'cleared' }); });

app.post('/generate-slides', (req, res) => {
    const { text } = req.body || {};
    if (!text) return res.status(400).json({ error: 'text required' });
    const slides = heuristicGenerateSlidesFromText(text);
    res.json({ slides, source: 'local-heuristic' });
});

app.post('/generate-from-pages', (req, res) => {
    const requestText = req.body?.text;
    const aggregated = requestText && requestText.trim() ? requestText : collectedPages.map(p => `Title: ${p.title}\nURL: ${p.url}\nContent:\n${p.text}`).join('\n\n---\n\n');
    if (!aggregated) return res.status(400).json({ error: 'no text/pages' });
    const slides = heuristicGenerateSlidesFromText(aggregated);
    res.json({ slides, source: 'local-heuristic' });
});

app.post('/generate-presentation-from-form', async (req, res) => {
    try {
        const { topic, slides, theme, category } = req.body;
        const assembled = `Topic: ${topic}\nSlides: ${slides}\nTheme: ${theme}\nCategory: ${category}`;
        const generatedSlides = heuristicGenerateSlidesFromText(assembled);
        const { buffer, fileName } = await generatePptxBuffer(generatedSlides);
        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.presentationml.presentation');
        res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
        res.send(buffer);
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: 'failed' });
    }
});

app.post('/generate-and-export', async (req, res) => {
    try {
        const bodyText = req.body?.text;
        const aggregated = bodyText && bodyText.trim() ? bodyText : (collectedPages.length ? collectedPages.map(p => `Title: ${p.title}\nURL: ${p.url}\nContent:\n${p.text}`).join('\n\n---\n\n') : '');
        if (!aggregated) return res.status(400).json({ error: 'no text/pages' });
        const slides = heuristicGenerateSlidesFromText(aggregated);
        const { buffer, fileName } = await generatePptxBuffer(slides);
        res.json({ message: 'ok', fileName, bufferBase64: buffer.toString('base64') });
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: 'failed' });
    }
});

app.post('/generate-and-download', async (req, res) => {
    try {
        const bodyText = req.body?.text;
        const aggregated = bodyText && bodyText.trim() ? bodyText : (collectedPages.length ? collectedPages.map(p => `Title: ${p.title}\nURL: ${p.url}\nContent:\n${p.text}`).join('\n\n---\n\n') : '');
        if (!aggregated) return res.status(400).json({ error: 'no text/pages' });
        const slides = heuristicGenerateSlidesFromText(aggregated);
        const { buffer, fileName } = await generatePptxBuffer(slides);
        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.presentationml.presentation');
        res.setHeader('Content-Disposition', `attachment; filename=\"${fileName}\"`);
        res.send(buffer);
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: 'failed' });
    }
});

app.listen(port, () => console.log(`Server running on port ${port}`));
