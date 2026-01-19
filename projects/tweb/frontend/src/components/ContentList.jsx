import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import clsx from 'clsx';
import { Tag, Calendar } from 'lucide-react';

const ContentList = ({ type, title, apiEndpoint }) => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [allTags, setAllTags] = useState([]);
    const [activeTags, setActiveTags] = useState(new Set());
    const navigate = useNavigate();

    useEffect(() => {
        fetch(apiEndpoint)
            .then(res => {
                if (!res.ok) throw new Error('Failed to fetch content');
                return res.json();
            })
            .then(data => {
                setItems(data);
                // Extract unique tags
                const tags = new Set();
                data.forEach(item => {
                    if (item.tags && Array.isArray(item.tags)) {
                        item.tags.forEach(tag => tags.add(tag));
                    }
                });
                setAllTags(Array.from(tags));
                setActiveTags(new Set(tags)); // All active by default
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, [apiEndpoint]);

    const toggleTag = (tag) => {
        const newTags = new Set(activeTags);
        if (newTags.has(tag)) {
            newTags.delete(tag);
        } else {
            newTags.add(tag);
        }
        setActiveTags(newTags);
    };

    const filteredItems = items.filter(item => {
        if (!item.tags) return true;
        return item.tags.some(t => activeTags.has(t));
    });

    if (loading) return <div className="text-center mt-10 text-blue animate-pulse">Loading {title}...</div>;
    if (error) return <div className="text-center mt-10 text-red">Error: {error}</div>;

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold text-blue mb-8 border-b border-[#32344a] pb-4">{title}</h1>

            {/* Tags Filter */}
            {allTags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-8">
                    {allTags.map(tag => (
                        <button
                            key={tag}
                            onClick={() => toggleTag(tag)}
                            className={clsx(
                                "px-3 py-1 rounded text-sm text-black font-medium transition-colors border",
                                activeTags.has(tag)
                                    ? "bg-blue border-blue"
                                    : "bg-transparent text-foreground border-gray-600 hover:border-blue"
                            )}
                        >
                            #{tag}
                        </button>
                    ))}
                </div>
            )}

            {/* List */}
            <div className="space-y-6">
                {filteredItems.map(item => (
                    <div
                        key={item.slug}
                        role="button"
                        tabIndex={0}
                        className="border border-[#32344a] bg-black/40 p-6 rounded hover:border-green hover:bg-black/60 transition-all cursor-pointer group focus:outline-none focus:border-green"
                        onClick={() => navigate(`/content/${type}/${item.slug}`)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                navigate(`/content/${type}/${item.slug}`);
                            }
                        }}
                    >
                        <h2 className="text-2xl font-bold text-foreground group-hover:text-green mb-2">
                            {item.title}
                        </h2>
                        <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                            <span className="flex items-center gap-1">
                                <Calendar size={14} />
                                {item.date}
                            </span>
                            <div className="flex gap-2">
                                {item.tags && item.tags.map(tag => (
                                    <span key={tag} className="flex items-center gap-1 text-yellow">
                                        <Tag size={12} />
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <p className="text-gray-400">
                            {item.description}
                        </p>
                    </div>
                ))}
            </div>

            {filteredItems.length === 0 && (
                <div className="text-center text-gray-500 mt-12">
                    No content found matching selected tags.
                </div>
            )}
        </div>
    );
};

export default ContentList;
