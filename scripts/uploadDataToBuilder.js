import axios from 'axios';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Setup ES Module __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });
const privateKey = process.env.BUILDER_PRIVATE_KEY;

if (!privateKey) {
    console.error('Missing BUILDER_PRIVATE_KEY in .env file');
    process.exit(1);
}

// Hardcoded existing data directly mimicking artworks.ts
const artworks = [
    {
        id: '1',
        title: 'The Alchemist',
        year: '2023',
        medium: 'Ink and Charcoal on Paper',
        dimensions: '24 x 36 in',
        imageUrl: 'https://cdn.builder.io/api/v1/image/assets%2F25a7d2643ea5486dbbc7949a7b1ebe08%2F59dae3ed18ce4268aedf504ad944cbac',
        category: 'illustration',
        description: 'An exploration of transformation and the inner gold that lies dormant in the human spirit.',
        featured: true
    },
    {
        id: '2',
        title: 'Ethereal Divide',
        year: '2024',
        medium: 'Digital Illustration',
        dimensions: 'Digital',
        imageUrl: 'https://cdn.builder.io/api/v1/image/assets%2F25a7d2643ea5486dbbc7949a7b1ebe08%2F0603b7b01839494188ef01c23db602da',
        category: 'illustration',
        description: 'A visual representation of the boundary between conscious thought and dream states.'
    },
    {
        id: '3',
        title: 'Urban Synthesis',
        year: '2023',
        medium: 'Aerosol and Acrylic on Wall',
        dimensions: '12 x 40 ft',
        imageUrl: 'https://cdn.builder.io/api/v1/image/assets%2F25a7d2643ea5486dbbc7949a7b1ebe08%2Fa2ba5033f7d34f828ab7bf5f294a35d5',
        category: 'mural',
        description: 'Commissioned mural for the downtown arts district, reflecting the city\'s vibrant energy.',
        featured: true
    },
    {
        id: '4',
        title: 'Whispers in the Code',
        year: '2024',
        medium: 'Mixed Media Digital',
        dimensions: 'Digital',
        imageUrl: 'https://cdn.builder.io/api/v1/image/assets%2F25a7d2643ea5486dbbc7949a7b1ebe08%2F70e1fdac3d4248159363484bcac8c301',
        category: 'illustration',
        description: 'An abstract take on the intersection of humanity and the digital realm.'
    },
    {
        id: '5',
        title: 'Neon Flora',
        year: '2022',
        medium: 'Aerosol on Concrete',
        dimensions: '10 x 15 ft',
        imageUrl: 'https://cdn.builder.io/api/v1/image/assets%2F25a7d2643ea5486dbbc7949a7b1ebe08%2F1b088028f3b04a00a59fcb841b695af7',
        category: 'mural',
        description: 'A vibrant exploration of nature reclaiming urban spaces.'
    },
    {
        id: '6',
        title: 'The Observer',
        year: '2023',
        medium: 'Pen and Ink',
        dimensions: '18 x 24 in',
        imageUrl: 'https://cdn.builder.io/api/v1/image/assets%2F25a7d2643ea5486dbbc7949a7b1ebe08%2Ff4eab116456d476d9d671bb77f9a8a8f',
        category: 'illustration',
        description: 'A study in perspective and the silent act of watching the world unfold.',
        featured: true
    }
];

const MODEL_NAME = 'artwork'; // Make sure this model exists in Builder.io

async function uploadData() {
    console.log(`Starting upload to Builder.io Data Model: ${MODEL_NAME}`);

    for (const art of artworks) {
        console.log(`Uploading: ${art.title}...`);
        try {
            const body = {
                name: art.title,
                published: 'published',
                data: {
                    title: art.title,
                    year: art.year,
                    medium: art.medium,
                    dimensions: art.dimensions,
                    image: art.imageUrl,
                    category: art.category,
                    description: art.description,
                    featured: art.featured || false
                }
            };

            const response = await axios.post(`https://builder.io/api/v1/write/${MODEL_NAME}`, body, {
                headers: {
                    'Authorization': `Bearer ${privateKey}`,
                    'Content-Type': 'application/json'
                }
            });
            console.log(`✅ Success! ID: ${response.data.id}`);
        } catch (error) {
            console.error(`❌ Failed to upload ${art.title}:`, error.response?.data || error.message);
        }
    }
    console.log('--- DATA MIGRATION COMPLETE ---');
}

uploadData();
