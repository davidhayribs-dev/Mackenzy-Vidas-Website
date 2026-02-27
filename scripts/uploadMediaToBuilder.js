import fs from 'fs';
import path from 'path';
import axios from 'axios';
import FormData from 'form-data';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

// Setup ES Module __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env variables
dotenv.config({ path: path.join(__dirname, '../.env') });
const privateKey = process.env.BUILDER_PRIVATE_KEY;

if (!privateKey) {
    console.error('Missing BUILDER_PRIVATE_KEY in .env file');
    process.exit(1);
}

const IMAGES_DIR = path.join(__dirname, '../public/images');

async function uploadFileToBuilder(filePath) {
    const filename = path.basename(filePath);
    console.log(`Uploading ${filename}...`);

    try {
        const fileContent = fs.readFileSync(filePath);
        const ext = path.extname(filename).toLowerCase().replace('.', '');
        const mimeType = ext === 'jpg' ? 'image/jpeg' : `image/${ext}`;

        const uploadUrl = `https://builder.io/api/v1/upload?name=${encodeURIComponent(filename)}&altText=${encodeURIComponent(filename)}`;

        const response = await axios.post(uploadUrl, fileContent, {
            headers: {
                'Authorization': `Bearer ${privateKey}`,
                'Content-Type': mimeType
            }
        });

        console.log(`✅ Success! Builder URL: ${response.data.url}`);
        return response.data;
    } catch (error) {
        console.error(`❌ Failed to upload ${filename}:`, error.response?.data || error.message);
        return null;
    }
}

async function run() {
    console.log('--- STARTING BUILDER.IO BULK MEDIA UPLOAD ---');

    if (!fs.existsSync(IMAGES_DIR)) {
        console.error('Images directory not found:', IMAGES_DIR);
        return;
    }

    const files = fs.readdirSync(IMAGES_DIR);
    const imageFiles = files.filter(f => /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(f));

    console.log(`Found ${imageFiles.length} image files to upload.`);

    for (const file of imageFiles) {
        const fullPath = path.join(IMAGES_DIR, file);
        await uploadFileToBuilder(fullPath);

        // Wait 1 second between uploads to avoid rate limits
        await new Promise(resolve => setTimeout(resolve, 1000));
    }

    console.log('--- UPLOAD COMPLETE ---');
}

run();
