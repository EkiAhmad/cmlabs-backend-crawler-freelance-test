const express = require('express');
const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());

// chex folder results 
const resultsDir = path.join(__dirname, 'results');
if (!fs.existsSync(resultsDir)) {
    fs.mkdirSync(resultsDir);
}

function getSiteName(url) {
    try {
        const hostname = new URL(url).hostname; 
        // contoh: www.cmlabs.co

        const name = hostname
            .replace('www.', '')
            .split('.')[0]; 
        // hasil: cmlabs

        return name;
    } catch (error) {
        return 'unknown';
    }
}

function getTodayDate() {
    const today = new Date();
    return today.toISOString().split('T')[0]; 
    // format: YYYY-MM-DD
}

// endpoint crawl
app.post('/crawl', async (req, res) => {
    const { url } = req.body;

    if (!url) {
        return res.status(400).json({ error: 'URL is required' });
    }

    try {
        const browser = await puppeteer.launch({
            headless: true,
            args: ['--no-sandbox']
        });

        const page = await browser.newPage();

        console.log(`Crawling: ${url}`);

        await page.goto(url, {
            waitUntil: 'networkidle2',
            timeout: 60000
        });

        await new Promise(resolve => setTimeout(resolve, 3000));

        const html = await page.content();

        // file name
        const site = getSiteName(url);
        const date = getTodayDate();

        const htmlFileName = `crawl_${site}_${date}.html`;
        const htmlFilePath = path.join(resultsDir, htmlFileName);

        fs.writeFileSync(htmlFilePath, html);

        const screenshotFileName = `screenshot_${site}_${date}.png`;
        const screenshotPath = path.join(resultsDir, screenshotFileName);

        await page.screenshot({
            path: screenshotPath
        });
        
        await browser.close();

        res.json({
            success: true,
            html: htmlFileName,
            screenshot: screenshotFileName
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// run server
app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});