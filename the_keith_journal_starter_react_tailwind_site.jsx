// VORE VISUAL — Full React + Tailwind Portfolio Website
// All files needed are included. Replace any text, images, or sections as you like.

--- README.md ---
# VORE VISUAL — Portfolio Website
A clean cinematic video/photography portfolio website built with **React + Vite + Tailwind**.
Fully editable. Free to deploy.

## ▶️ Quick Start (Local)
```bash
npm install
npm run dev
```
Then open the link it prints (usually http://localhost:5173).

## 🚀 Deploy to the Internet (Vercel)
1. Create a GitHub account if you don't have one.
2. Make a new repo → upload these files.
3. Go to https://vercel.com → Sign in with GitHub.
4. Click "New Project" → select your GitHub repo.
5. Vercel auto-detects Vite → click **Deploy**.

You will instantly get a public link, like:
```
https://vorevisual.vercel.app
```

--- package.json ---
{
  "name": "vore-visual-site",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "vite": "^5.0.0",
    "tailwindcss": "^4.0.0",
    "postcss": "^8.0.0",
    "autoprefixer": "^10.0.0"
  }
}

--- index.html ---
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>VORE VISUAL</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>

--- tailwind.config.cjs ---
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [],
}

--- postcss.config.cjs ---
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}

--- src/main.jsx ---
import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

--- src/index.css ---
@tailwind base;
@tailwind components;
@tailwind utilities;

body { @apply bg-black text-white; }

--- src/App.jsx ---
import React from 'react'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      {/* Header */}
      <header className="border-b border-white/10 sticky top-0 backdrop-blur bg-black/70 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-widest">VORE VISUAL</h1>
          <nav className="hidden md:flex gap-6 text-sm opacity-80">
            <a href="#work" className="hover:opacity-100">Work</a>
            <a href="#services" className="hover:opacity-100">Services</a>
            <a href="#about" className="hover:opacity-100">About</a>
            <a href="#contact" className="hover:opacity-100">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <h2 className="text-5xl font-extrabold mb-6">Cinematic Visuals. Real Stories.</h2>
        <p className="text-lg text-white/70 max-w-2xl mx-auto mb-10">
          Videography • Photography • Creative Direction
        </p>
        <a href="#work" className="px-6 py-3 bg-white text-black font-semibold rounded-md hover:bg-gray-200 transition">View Portfolio</a>
      </section>

      {/* Portfolio */}
      <section id="work" className="max-w-5xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold mb-10">Featured Work</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/5 rounded-lg h-48 flex items-center justify-center">Video / Photo Slot</div>
          <div className="bg-white/5 rounded-lg h-48 flex items-center justify-center">Video / Photo Slot</div>
          <div className="bg-white/5 rounded-lg h-48 flex items-center justify-center">Video / Photo Slot</div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-5xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold mb-6">Services</h3>
        <ul className="space-y-3 text-white/70">
          <li>• Cinematic Videography</li>
          <li>• Photography Sessions</li>
          <li>• Product Shoots</li>
          <li>• Creative Direction</li>
          <li>• Brand Films</li>
        </ul>
      </section>

      {/* About */}
      <section id="about" className="max-w-5xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold mb-4">About</h3>
        <p className="text-white/70 max-w-3xl">
          Vore Visual is a Montreal-based video and photo studio led by a passion for cinematic storytelling. 
          Whether it's a brand film, lifestyle shoot, or creative project, everything is crafted with quality and intention.
        </p>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-5xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold mb-4">Contact</h3>
        <p className="text-white/70 mb-6">Email: <span className="text-white">your@email.com</span></p>
        <form className="grid gap-4 max-w-md">
          <input className="bg-white/10 p-3 rounded" placeholder="Your Name" />
          <input className="bg-white/10 p-3 rounded" placeholder="Email" />
          <textarea className="bg-white/10 p-3 rounded" placeholder="Message" rows={4} />
          <button className="bg-white text-black py-3 rounded font-semibold">Send</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-white/50 border-t border-white/10">
        © {new Date().getFullYear()} VORE VISUAL
      </footer>
    </div>
  )
}

--- END ---
