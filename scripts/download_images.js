import fs from 'fs';
import path from 'path';

const backupFile = './feedback_backup.json';
const outputDir = './public/feedback_images'; // Adjusted output path

async function downloadImages() {
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    const data = JSON.parse(fs.readFileSync(backupFile, 'utf8'));
    console.log(`Found ${data.length} items to process.`);

    for (const item of data) {
        if (item.imageUrl) {
            try {
                const url = new URL(item.imageUrl);
                const pathname = url.pathname;
                const basename = pathname.substring(pathname.lastIndexOf('/') + 1);
                let filename = decodeURIComponent(basename).split('/').pop();

                if (!filename) filename = `screenshot_${item.id}.png`;
                filename = filename.replace(/[^a-zA-Z0-9._-]/g, '_');

                const filePath = path.join(outputDir, filename);

                if (fs.existsSync(filePath)) {
                    console.log(`Skipping ${filename} (already exists)...`);
                    continue;
                }

                console.log(`Downloading ${filename} for item ${item.id}...`);

                // Added headers to mimic browser request
                const response = await fetch(item.imageUrl, {
                    headers: {
                        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
                    }
                });

                if (!response.ok) throw new Error(`HTTP error ${response.status}`);

                const arrayBuffer = await response.arrayBuffer();
                const buffer = Buffer.from(arrayBuffer);

                fs.writeFileSync(filePath, buffer);
            } catch (err) {
                console.error(`Failed to download image for ${item.id}:`, err.message);
            }
        }
    }
    console.log('Done downloading images.');
}

downloadImages();
