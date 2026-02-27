// Custom components for Builder.io drag-and-drop
import Hero from './Hero';
import About from './About';
import Store from './Store';
import PressMedia from './PressMedia';
import Gallery from './Gallery';
import Contact from './Contact';

// Define custom components here
export const CUSTOM_COMPONENTS = [
    {
        component: Hero,
        name: 'Hero',
        inputs: [
            { name: 'title', type: 'string', defaultValue: 'MACKENZY VIDA' },
            { name: 'subtitle', type: 'string', defaultValue: 'Visual Artist' },
            { name: 'bgImage', type: 'file', allowedFileTypes: ['jpeg', 'jpg', 'png', 'webp'] }
        ],
    },
    {
        component: About,
        name: 'About',
        inputs: [
            { name: 'manifesto', type: 'string', defaultValue: 'ARTIST MANIFESTO' },
            { name: 'bio1', type: 'text', defaultValue: 'As an avid printmaker and muralist...' },
            { name: 'quote', type: 'text', defaultValue: 'My art explores the intersection...' },
            { name: 'bio2', type: 'text', defaultValue: 'Currently based in Treaty 4...' },
            { name: 'portraitImage', type: 'file', allowedFileTypes: ['jpeg', 'jpg', 'png', 'webp'] }
        ],
    },
    {
        component: Store,
        name: 'Store',
        inputs: [
            { name: 'title', type: 'string', defaultValue: 'STORE' },
            { name: 'subtitle', type: 'string', defaultValue: 'COLLECTION' },
            { name: 'comingSoonText', type: 'string', defaultValue: 'Coming Soon' },
            { name: 'buildingText', type: 'string', defaultValue: 'Building Shopping System...' }
        ],
    },
    {
        component: Contact,
        name: 'Contact',
        inputs: []
    },
    {
        component: PressMedia,
        name: 'PressMedia',
        inputs: [
            { name: 'title', type: 'string', defaultValue: 'MEDIA & PRESS' }
        ]
    },
    {
        component: Gallery,
        name: 'Gallery',
        inputs: [
            { name: 'indexText', type: 'string', defaultValue: 'INDEX' },
            { name: 'title', type: 'string', defaultValue: 'Selected Works' }
        ]
    }
];
