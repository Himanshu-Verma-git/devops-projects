# Terminal Blog - Comprehensive Technical Documentation

## 1. Project Overview
**Terminal Blog** is a personal portfolio and blogging website designed to emulate a terminal/CLI environment. It provides a unique user experience through "Vim-like" keybindings for navigation, a "Tokyo Night" color scheme, and a command-line aesthetic. It allows users to browse blogs and projects, which are dynamically served from Markdown files.

The project is fully containerized using Docker, ensuring consistent deployment and development environments.

## 2. Technology Stack

### Frontend
- **Framework**: [React](https://react.dev/) (v18)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [TailwindCSS](https://tailwindcss.com/)
  - Custom configuration for "Tokyo Night" color palette.
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
  - Used for handling application modes (Normal, Insert, Hint) and navigation state.
- **Routing**: [React Router DOM](https://reactrouter.com/) (v6)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Markdown Rendering**: [React Markdown](https://github.com/remarkjs/react-markdown) + `remark-gfm`

### Backend
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Parsing**: `front-matter` for parsing metadata from Markdown files.
- **File System**: Native `fs` module to read content from the local disk (`/content` volume).

### Infrastructure
- **Containerization**: Docker & Docker Compose
- **Reverse Proxy**: Nginx (Alpine)
  - Routes traffic to Frontend (port 80 -> 5173) and Backend (port 80/api -> 3000).

## 3. Directory Structure

```
/home/hero/projects/tweb/
├── backend/                # Node.js Express Backend
│   ├── Dockerfile          # Backend container config
│   ├── package.json        # Dependencies (express, cors, front-matter)
│   └── server.js           # Main server entry point
│
├── content/                # Data Store (Markdown files)
│   ├── blogs/              # Blog posts (.md)
│   └── projects/           # Project posts (.md)
│
├── frontend/               # React Frontend
│   ├── Dockerfile          # Frontend container config
│   ├── index.html          # HTML Entry point
│   ├── tailwind.config.js  # Color theme configuration
│   ├── vite.config.js      # Vite dev server config
│   └── src/
│       ├── components/
│       │   ├── CommandBox.jsx   # Top bar showing path & mode
│       │   ├── ContentList.jsx  # Reusable list for Blogs/Projects
│       │   ├── HintOverlay.jsx  # 'f' hint mode overlay system
│       │   ├── Layout.jsx       # Main wrapper (Navbar + Content)
│       │   ├── MarkdownViewer.jsx # Content renderer
│       │   └── Navbar.jsx       # Side navigation menu
│       ├── hooks/
│       │   └── useKeyHandler.js # Global keyboard event listener
│       ├── pages/               # Route components (Home, About, etc.)
│       ├── store/
│       │   └── useStore.js      # Global Zustand store
│       ├── App.jsx              # Main Router setup
│       └── main.jsx             # App entry point
│
├── nginx/                  # Nginx Configuration
│   └── nginx.conf          # Routing rules
│
└── docker-compose.yml      # Orchestration for all services
```

## 4. Core Implementation Details

### 4.1. State Management (`useStore.js`)
The global store manages the "Modal" nature of the application.
- **`mode`**: Can be `'NORMAL'`, `'INSERT'`, `'HINT'`.
  - `NORMAL`: Default. vim-keys (`j`, `k`, `n`, `f`) are active.
  - `INSERT`: Typing is enabled. Vim navigation is disabled. Triggered by `i`.
  - `HINT`: Specific mode where links are labeled with keys. Triggered by `f`.
- **`isNavbarOpen`**: Boolean. Controls visibility of the sidebar.
- **`currentLocation`**: String. Displayed in the Command Box (e.g., `/blogs`).

### 4.2. Key Handling (`useKeyHandler.js`)
This hook is the "brain" of the terminal interaction. It attaches a global `keydown` listener.
- **Mode Logic**: It checks `useStore.mode`. If in `INSERT`, it ignores most keys (except `Esc`).
- **Global Shortcuts**:
  - `i`: Switch to Insert Mode.
  - `Escape`: Return to Normal Mode or close Navbar.
  - `n`: Toggle Navbar.
  - `f`: Enter Hint Mode.

| Key | Mode | Action |
|---|---|---|
| `j`/`k` | Normal | Scroll Down/Up (or Arrow Keys) |
| `j`/`k` | Navbar | Next/Prev Item (or Arrow Keys) |
| `h` | Navbar | Close Menu (or Left Arrow) |
| `Esc` | Any | Return to Normal Mode / Close Menu |
| `l`/`Enter` | Navbar | Select Item (or Right Arrow) |

> **Note**: The Navbar can also be toggled by clicking the hamburger icon ☰ in the top-left corner.
- **Scrolling**:
  - Since the application uses a fixed layout, `window.scrollBy` does not work.
  - Instead, the hook targets the element with ID `#main-scroll-container` (defined in `Layout.jsx`).
  - `j`: Scroll Down (+50px)
  - `k`: Scroll Up (-50px)
  - `G` (shift+g): Scroll to bottom.
  - `g`: Scroll to top.
- **Navbar Navigation**:
  - When Sidebar is open, arrow keys or `j/k` change focus within the Navbar menu items.

### 4.3. Hint System (`HintOverlay.jsx`)
Inspired by Vimium/Qutebrowser.
1. **Scanning**: On mount, it queries the DOM for clickable elements: `a`, `button`, `input`, `textarea`, and elements with `role="button"`.
2. **Filtering**: It ensures elements are currently visible in the viewport.
3. **Generation**: It assigns a character sequence (hints) to each element (currently single letters `a-z`, falling back to `z1`..`zN`).
4. **Interaction**: It listens for key presses.
   - If input matches a hint label -> simulates a `.click()` on that element and exits Hint Mode.
   - If input partially matches -> filters displayed hints.
   - If no match -> resets.

### 4.4. Content Serving
- **Backend API**:
  - `GET /api/blogs` & `GET /api/projects`: Scans the directory, reads files, extracts Frontmatter (title, date, tags), and returns a JSON list.
  - `GET /api/content/:type/:slug`: Reads the specific file content and returns it.
- **Frontend Display**:
  - `ContentList.jsx` fetches the list.
  - Implements client-side **Tag Filtering**.
  - Renders list items as `div`s with `role="button"` (crucial for accessibility and Hint Mode detection).

### 4.5. Theming
- **Tailwind Config**: We extended the theme to include `tokyo-night` specific colors (e.g., `background: #1a1b26`, `blue: #7aa2f7`).
- **Typography**: Uses the system monospace font to ensure the terminal look.

## 5. Setup & Development

### Prerequisites
- Docker & Docker Compose
- (Optional) Node.js if running outside Docker (not recommended).

### Running the Application
The entire stack is defined in `docker-compose.yml`.

1. **Start Services**:
   ```bash
   docker-compose up --build
   ```
   - This builds `frontend` and `backend` images.
   - Mounts local directories as volumes (Hot Module Reloading works for Frontend!).

2. **Access**:
   - Open browser at `http://localhost:8080`.
   - API is accessible at `http://localhost:8080/api`.

### Adding Content
1. Navigate to `content/blogs` or `content/projects`.
2. Create a new `.md` file.
3. Ensure it has valid YAML Frontmatter at the top:
   ```yaml
   ---
   title: "Your Post Title"
   date: "YYYY-MM-DD"
   tags: ["tag1", "tag2"]
   description: "A short summary."
   ---
   ```

## 6. Maintenance & Troubleshooting

### Common Issues
- **"Connection Refused"**: Ensure all Docker containers are running (`docker ps`). Nginx depends on `frontend` and `backend`.
- **Changes not showing**: 
  - For Content: Refresh the page (Backend reads files on request).
  - For Code: Vite HMR should handle it. If not, restart container.
- **Scrolling not working**: Ensure the element has `id="main-scroll-container"`.

### Future Roadmap Ideas
- **Search Functionality**: A "grep" style search bar.
- **Complex Hints**: Support 2-character hints (aa, ab) for pages with >26 links.
- **Comments**: Integration with Giscus or similar.
- **File System Explorer**: A true `ls` interface in the command box.
