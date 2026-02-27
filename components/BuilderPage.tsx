import React, { useEffect, useState } from 'react';
import { BuilderComponent, builder, useIsPreviewing } from '@builder.io/sdk-react';
import { CUSTOM_COMPONENTS } from './builder-registry';

// Initialize Builder with the user's API Key
builder.init(import.meta.env.VITE_BUILDER_API_KEY || '');

interface BuilderPageProps {
    language?: string;
}

const BuilderPage: React.FC<BuilderPageProps> = ({ language }) => {
    const isPreviewingInBuilder = useIsPreviewing();
    const [notFound, setNotFound] = useState(false);
    const [content, setContent] = useState(null);
    const [loading, setLoading] = useState(true);

    // Get the URL path to query for the corresponding Builder page
    const currentUrlPath = window.location.pathname;

    useEffect(() => {
        async function fetchContent() {
            try {
                const page = await builder
                    .get('page', {
                        userAttributes: {
                            urlPath: currentUrlPath,
                        },
                        options: {
                            // If language targeting is added in builder
                        }
                    })
                    .toPromise();

                if (page) {
                    setContent(page);
                    setNotFound(false);
                } else {
                    setNotFound(true);
                }
            } catch (error) {
                console.error("Error fetching Builder content:", error);
                setNotFound(true);
            } finally {
                setLoading(false);
            }
        }

        fetchContent();
    }, [currentUrlPath]);

    // If the page is not found and we are not previewing in Builder, show a 404
    if (notFound && !isPreviewingInBuilder) {
        return <div className="h-screen flex items-center justify-center text-gray-500"><h1>404 - Page Not Found</h1><p>Content for this path has not been setup in Builder.io yet.</p></div>;
    }

    if (loading) {
        return <div className="h-screen bg-void-black flex items-center justify-center"><div className="animate-pulse text-white text-xl">Loading Content...</div></div>;
    }

    // Render the Builder component with the fetched content and custom registry
    return (
        <div className="w-full">
            <BuilderComponent model="page" content={content} customComponents={CUSTOM_COMPONENTS} />
        </div>
    );
};

export default BuilderPage;
