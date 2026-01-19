const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const fm = require('front-matter');

const app = express();
const PORT = process.env.PORT || 3000;
const CONTENT_DIR = path.join(__dirname, '../content');

app.use(cors());
app.use(express.json());

// Helper to read directory and parse frontmatter
const getList = (dir) => {
    const fullPath = path.join(CONTENT_DIR, dir);
    if (!fs.existsSync(fullPath)) return [];

    const files = fs.readdirSync(fullPath);
    return files
        .filter(file => file.endsWith('.md'))
        .map(file => {
            const content = fs.readFileSync(path.join(fullPath, file), 'utf8');
            const { attributes } = fm(content);
            return {
                slug: file.replace('.md', ''),
                ...attributes
            };
        });
};

app.get('/api/blogs', (req, res) => {
    try {
        const blogs = getList('blogs');
        res.json(blogs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/projects', (req, res) => {
    try {
        const projects = getList('projects');
        res.json(projects);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/content/:type/:slug', (req, res) => {
    const { type, slug } = req.params;
    // Basic security check to prevent directory traversal
    if (!['blogs', 'projects'].includes(type)) {
        return res.status(400).json({ error: 'Invalid content type' });
    }

    const filePath = path.join(CONTENT_DIR, type, `${slug}.md`);
    if (!fs.existsSync(filePath)) {
        return res.status(404).json({ error: 'Content not found' });
    }

    try {
        const content = fs.readFileSync(filePath, 'utf8');
        res.json({ content });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
