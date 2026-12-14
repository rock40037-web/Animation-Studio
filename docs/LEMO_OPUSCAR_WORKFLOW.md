# Lemo-Opuscar workflow adaptation for Rahul's Animation Studio

This is an original implementation guide based on studying the public Lemo-Opuscar project structure and its directing/technique principles. It is not a copy of its licensed documentation or style prompts.

Upstream project: https://github.com/lemomo-ai/lemo-opuscar
Style gallery: https://lemomo-ai.github.io/lemo-opuscar/
The upstream library advertises 99 styles across 15 categories. Use its gallery and each style's own page as the canonical style reference.

## What to learn from the upstream system

The production system separates three concerns:
1. Directing: story, rhythm, camera, acting, sound and review.
2. Style grammar: each style has fixed visual rules, motion language, camera vocabulary, sound palette and pitfalls.
3. Rendering technique: a deterministic timeline drives picture, voice, music, effects and subtitles.

Do not treat a style as a colour filter. A style changes composition, material, typography, motion, camera grammar, transitions and sound.

## Default profile for this studio

- Main output: vertical 9:16, 1080×1920, 30 fps, MP4/H.264 + AAC when the export path supports it.
- Main visual language: cinematic 2D/3D hybrid, expressive illustrated characters, dimensional stylized environments, warm cinematic light and readable Hindi captions.
- Keep 9:16 as the project default even though the upstream tool's general default is landscape 1920×1080 at 24 fps.
- Prefer a 30–60 second first cut.
- Keep local preview quality adjustable for the 4 GB RAM laptop. Do not install every optional engine, sample library, voice model or renderer up front.

## Directing workflow

### 1. Brief
Resolve topic, audience, platform, language, duration, chosen style, must-include facts/assets, narration preference and whether a storyboard is requested. Ask only for information that materially changes the film.

### 2. Treatment before demo imitation
Create TREATMENT.md before building visuals. Include three possible story structures and the selected one; a logline and story arc; visual benchmarks with what to learn and what not to copy; a shot list with size, angle, movement, duration and purpose; a beat sheet; music/cue map; sound-design plan; and subtitle/title treatment.

Never copy an upstream demo's story, characters, exact shot sequence, props, music or distinctive design. Learn the technique, then create an original treatment.

### 3. Prove the look
For character films, prepare a consistent character sheet with views, expressions, key poses and palette. Prepare two or three real style frames before full animation. For non-character films, prepare three representative frames including the signature shot. Use the actual renderer, not a placeholder.

Only prepare a storyboard when requested. If requested, show 6–9 key shots and wait for approval before full production.

### 4. Build one timeline
Treat one timeline as the source of truth for visual frames, animation, camera moves, narration, music, sound effects, captions and titles. In a frame-accurate renderer, each frame should be reproducible from time alone using render(t). Avoid hidden state carried from previous frames. Seed procedural randomness.

### 5. Animate and direct
Use start pose → anticipation → main action → contact/weight response → follow-through → settle. Add secondary motion and readable facial reaction. Blend keyframes smoothly; props must visibly meet hands and respond to weight/contact.

Use camera moves with purpose. Every shot needs a reason to be wide, close, high, low, static, tracking or moving. Reserve one signature shot. Avoid constant camera motion.

### 6. Sound and voice
Plan ambience, action-linked foley and music. Add narration/dialogue where needed. Duck music under speech and important foley; use silence deliberately. Use licensed music/SFX and licensed or user-authorized voices only.

Hindi voice direction presets: warm male documentary; energetic male storyteller; calm female explainer; dramatic historical narrator; child-friendly storyteller; natural character dialogue; urgent action announcement; reflective emotional narrator.

These are direction presets, not actual voice models or recordings. Keep browser voice preview and imported MP3/WAV as fallbacks until a suitable hosted Hindi TTS is integrated.

### 7. Captions
Keep Hindi captions phrase-synced, bold and mobile-readable. Keep them inside the safe area, away from faces and important action. Hold each line long enough to read. Export a separate SRT where supported.

### 8. Review before delivery
Inspect contact sheets and key frames at final mobile size; step through important actions to catch pose/prop glitches; watch the complete film with sound; check continuity, audio/caption sync, blank frames, clipping and safe margins. Fix issues in one consolidated pass, then review again. Deliver video, poster, treatment, subtitles, credits and editable source/build instructions when available.

## Style selection

The upstream gallery is the source of truth for the 99 named styles and their detailed rules: https://lemomo-ai.github.io/lemo-opuscar/. Open the chosen style page before production. Do not flatten all styles into one generic preset.

Useful starting directions:
- Hindi educational explainers: Watercolor Brush, Colored-Pencil Science Illustration, Isometric Infographic, Whiteboard Explainer.
- History: Comic History Cartoon, 1920s Newsreel, Woodcut Print, Shadow Puppetry, Archive Light Table.
- Science/engineering: Blueprint, Product Teardown, Line-Art Cutaway, Under the Microscope, 3D Map Explainer.
- Modern/social content: Dark Tech Keynote, Swiss Motion Graphics, Neon Tubes, Mascot Screencast.
- Short story animation: Crayon Picture Book, Paper Pop-up Book, 1930s Rubber Hose Cartoon, 80s Cel Anime.

Some styles require an external image-generation service. Check the chosen style's requirements before promising production.

## Hardware and installation gate

The upstream full production stack expects Node.js 20+, FFmpeg 7+ and Python 3.11+ (or uv), plus browser/render dependencies. Optional voice, music and style-specific packages add substantial storage and downloads. A complete local install is not the default for this machine.

1. Study style guides and create treatments without installing anything.
2. Reuse the current browser-based Three.js/GSAP prototype for lightweight previews.
3. Add only the renderer or utility needed for a selected style.
4. Keep neural TTS hosted or use imported narration; do not download large voice models by default.
5. Keep sample libraries and HDRI packs optional and fetch only when needed.

## Licensing

The upstream LICENSE is mixed: code identified by its rules is MIT; documentation and style prompts are CC BY-NC 4.0 with a separate limited permission for adapting them in project files delivered to a film's collaborators/client; films, stills and other media have separate rules; embedded third-party music, voices, maps, fonts, models and marks retain their own terms. Some excluded characters and voice tracks have no reuse permission.

This studio stores an original workflow adaptation and links to the upstream source. It does not bulk-copy upstream documentation, prompts, demo films, voices, sound packs or binary assets. Check the exact file's licence and credits before reusing code or media.

## Learning status

Reviewed at workflow level: upstream README and agent instructions, directing principles, rendering/technique guide, style index, licence rules and representative style guidance. This is a working production method; it does not mean every one of the 99 individual style guides or demo source files has been exhaustively audited.