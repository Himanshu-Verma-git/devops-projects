import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Blogs from './pages/Blogs';
import Projects from './pages/Projects';
import About from './pages/About';
import Help from './pages/Help';
import Contact from './pages/Contact'; // Optional
import ContentViewer from './pages/ContentViewer';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="about" element={<About />} />
                    <Route path="blogs" element={<Blogs />} />
                    <Route path="projects" element={<Projects />} />
                    <Route path="help" element={<Help />} />
                    <Route path="contact" element={<Contact />} />
                    <Route path="content/:type/:slug" element={<ContentViewer />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
