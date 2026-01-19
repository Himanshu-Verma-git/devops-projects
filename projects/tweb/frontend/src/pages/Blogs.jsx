import React from 'react';
import ContentList from '../components/ContentList';

const Blogs = () => {
    return <ContentList type="blogs" title="Blogs" apiEndpoint="/api/blogs" />;
};

export default Blogs;
