import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MarkdownViewer from '../components/MarkdownViewer';
import { ArrowLeft } from 'lucide-react';

const ContentViewer = () => {
    const { type, slug } = useParams();
    const navigate = useNavigate();
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch(`/api/content/${type}/${slug}`)
            .then(res => {
                if (!res.ok) throw new Error('Content not found');
                return res.json();
            })
            .then(data => {
                setContent(data.content);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, [type, slug]);

    if (loading) return <div className="text-center mt-12 animate-pulse text-blue">Loading Content...</div>;
    if (error) return (
        <div className="text-center mt-12">
            <h2 className="text-red text-xl font-bold">Error 404</h2>
            <p className="text-foreground">{error}</p>
            <button onClick={() => navigate(-1)} className="mt-4 text-blue hover:underline">Go Back</button>
        </div>
    );

    return (
        <div className="max-w-3xl mx-auto pb-12">
            <button
                onClick={() => navigate(-1)}
                className="mb-6 flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
                <ArrowLeft size={16} /> Back
            </button>
            <MarkdownViewer content={content} />
        </div>
    );
};

export default ContentViewer;
