import React from 'react';
import ContentList from '../components/ContentList';

const Projects = () => {
    return <ContentList type="projects" title="Projects" apiEndpoint="/api/projects" />;
};

export default Projects;
