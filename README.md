# Antigravity Video Editing Workspace

Hybrid **FFmpeg + Faster-Whisper + Remotion** video editing workspace configured for Google Antigravity.

## Workspace Structure

```text
video-editor/
├── AGENTS.md              # Project editing rules & Windows tool invocation guide
├── requirements.txt       # Python speech-to-text dependencies (faster-whisper + PyAV pin)
├── skills-lock.json       # Installed Agent Skills lockfile
├── .agents/
│   └── skills/            # ffmpeg-skill + 14 official remotion-* agent skills
├── raw-footage/           # Place raw source clips here (gitignored)
├── music/                 # Place background audio tracks here (gitignored)
├── out/                   # Final exported videos (gitignored)
└── studio/                # Remotion project for motion graphics & popping captions
    ├── public/assets/     # Editorial B-roll illustrations & transition SFX
    └── src/               # React/TypeScript compositions & word-synced captions
```

## Setup (Windows)

1. **Install FFmpeg & FFprobe** (full build):
   ```powershell
   winget install --id Gyan.FFmpeg -e --source winget
   ```
2. **Set up Python virtual environment** (for `ffmpeg-skill` & Marathi/multilingual `faster-whisper` transcription):
   ```powershell
   python -m venv .venv
   .\.venv\Scripts\python.exe -m pip install -r requirements.txt
   ```
   Verify tools:
   ```powershell
   .\.venv\Scripts\python.exe .agents/skills/ffmpeg-skill/scripts/_contract.py doctor --json
   ```
3. **Install Remotion dependencies** (for animated motion-graphics Reels, punch-in zooms, and word-by-word captions):
   ```powershell
   cd studio
   npm install
   ```

## Usage

* **Preview Remotion Studio:** `cd studio && npm run dev`
* **Render Remotion Reel:** `cd studio && npx remotion render CaptionsAiReel ../out/output.mp4`
* **Run FFmpeg Skill Scripts:** `.\.venv\Scripts\python.exe .agents/skills/ffmpeg-skill/scripts/render.py <project.json>`

*(Note: Place your source video at `studio/public/source_clean.mp4` before rendering `CaptionsAiReel`; large `.mp4` videos, `.venv/`, `node_modules/`, and `tmp/` are excluded via `.gitignore`.)*
