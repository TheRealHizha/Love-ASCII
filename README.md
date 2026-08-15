# ✨ Overview
Love ASCII is a browser-based interactive art piece that combines retro ASCII aesthetics with modern web technologies. It features a heart-shaped ASCII illustration that pulses and glows in sync with a romantic audio track, while poetic subtitles in Arabic and Persian fade in with synchronized color shifts—creating a mesmerizing, multisensory experience.

# 🎨 Features
Dynamic ASCII Art Display – Renders a mirrored, monospaced ASCII heart that pulses with a glowing neon effect.

Synchronized Subtitles – Dual-language (Arabic & Persian) love poetry appears with fade transitions, timed to the music.

Color-Shifting Glow – Each subtitle line brings a new color theme (green, cyan, magenta, gold, red, etc.) that applies to the ASCII art and subtitle container.

Audio Integration – Background music (habibi.mp3) loops and controls the subtitle timeline.

Toggle Interaction – A single button activates/deactivates the full experience (music, glow, subtitles, and pulse).

Responsive Design – Adapts to mobile, tablet, and desktop with adaptive font sizes for the ASCII art

# 🧠 How It Works
Loading & Mirroring – The ascii.txt file is fetched, and each line is reversed (mirrored) to create a symmetrical visual for RTL reading.

Subtitle Timing – An array of subtitle objects (subtitleData) contains timestamps (in seconds), Arabic text, Persian translation, and color values.

Pulse & Glow – A blink interval toggles opacity and text-shadow intensity, creating a breathing effect.

Audio Sync – The subtitle interval checks audio.currentTime every 300ms and updates the displayed text and color when a new timestamp is reached.

Fade Transitions – CSS fade-out class is applied to subtitles before each update, creating a smooth crossfade.

# 📁 Project Structure
love-ascii/
├── index.html          # Main HTML structure
├── style.css           # Styling (dark theme, responsive, animations)
├── script.js           # Core logic (fetch, mirroring, timing, audio sync)
├── ascii.txt           # Raw ASCII art (heart shape)
├── habibi.mp3          # Background music (must be placed in the same folder)
├── favicon.ico         # Optional favicon
└── README.md           # You are here!

------------------------------------------------------------------------------
# 🚀 Getting Started

1. Clone or Download
Download all files into the same folder.

2. Add Your Audio
Place your habibi.mp3 file in the project root. (The script expects this exact filename.)

3. Run Locally
Open index.html in any modern browser.

Note: Because of fetch() usage, you must serve the files via a local server (e.g., Live Server in VS Code, or python -m http.server) – otherwise CORS will block the ASCII file.

4. Enjoy!
Click the "💜 Press The Button 💜" button to activate the full experience.

------------------------------------------------------------------------------
#📱 Responsive Breakpoints

Desktop: clamp(8px, 1.2vw, 16px) for ASCII font

Tablet (≤768px): clamp(6px, 1.5vw, 12px)

Mobile (≤480px): clamp(4px, 2vw, 10px)

All subtitle and button sizes scale accordingly.

#💖 Credits

Created with love by TheRealHizha

"For those who believe in the poetry of pixels and the rhythm of the heart."

#📜 License

This project is open source. Feel free to use, modify, and share – but please give credit to the original ME (:

