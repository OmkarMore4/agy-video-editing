# Video Editing Rules

- On Windows, invoke `.agents/skills/ffmpeg-skill/scripts/<tool>.py` using `.venv\Scripts\python.exe` (this project virtual environment includes `faster-whisper` for local transcription/captions).
- If `ffmpeg`/`ffprobe` is not yet on the current session `PATH`, prepend `C:\Users\Vikas gautam\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.1-full_build\bin` to `PATH`.
- For `drawtext` captions/text overlays on this Windows build, always pass `--font-file` (do not pass a bare `--font <family>` without fontconfig).
- Never modify, overwrite, or delete source files inside `raw-footage/` or `music/`.
- Write all final rendered video, audio, and subtitle outputs inside `out/`.
- Keep intermediate cuts, transcripts, and probe metadata inside `tmp/` and confirm before deleting intermediate assets.
- Always probe input media first (`ffprobe`) before running cuts, merges, or re-encodes.
- Prefer lossless stream copying (`-c copy`) for simple trims/splits when keyframes and codecs allow; re-encode when reframing, burning captions, or normalizing audio.
- Standard export presets:
  - Landscape (YouTube / 16:9): `1920x1080`, `h264` (`yuv420p`), `aac`
  - Vertical (Shorts / Reels / 9:16): `1080x1920`, `h264` (`yuv420p`), `aac`
- Normalize final audio loudness to `-14 LUFS` using FFmpeg two-pass `loudnorm` when audio mastering is requested.
- Verify output resolution, duration, frame rate, and audio streams with `ffprobe` before reporting completion.
