# AI Content-Creation Asset Library

This file is the curated source-of-truth for reusable visual styles, animation systems, camera language, transitions, sound design and voice presets for Rahul's Animation Studio.

## Hardware-aware policy

- Target machine: Windows laptop with 4 GB RAM; keep the studio browser-first.
- Do not install large local diffusion, TTS or video-generation models by default.
- Prefer lightweight browser presets, hosted voice generation, imported MP3/WAV narration and on-demand assets.
- External repositories listed here are references/integration sources. They are **not vendored into this repository** unless a local file or dependency is explicitly listed below.
- Check each repository's current license and each media file's license before publishing.

## Core libraries

| Library | What to use it for | Integration status | Source |
|---|---|---|---|
| motion-pack | Film styles, camera moves, cuts, transitions, sound effects, music beds, templates and agent workflows | Catalogued; full package is large and needs a shell/runtime to render | https://github.com/ANVEAI/motion-pack |
| Opus Motion Library | Reusable motion graphics, 148 visual styles, transitions, camera moves, maps, charts and title treatments | Catalogued; React/Remotion-style components need a compatible renderer | https://github.com/GovinduSasanka/opus-motion-library |
| MotionCraft | Remotion motion-graphics templates, voice-synced text, synthesized music/SFX and social export presets | Catalogued; requires Node/Remotion workflow | https://github.com/ahmdd4vd/MotionCraft |

## Visual style catalogue

Use one dominant style per scene or sequence. Do not randomly mix styles inside one continuous scene.

- Cinematic 2D/3D hybrid — default house style for Hindi educational stories.
- Documentary grain / archival film.
- Neon night / cyberpunk.
- Paper-cut / layered diorama.
- Soft clay / stop-motion.
- Watercolour / ink wash.
- Madhubani.
- Warli.
- Ukiyo-e.
- Pahari miniature.
- Shadow puppet / Tholu Bommalata.
- Stained glass.
- Blueprint / technical illustration.
- Anime.
- Editorial mono / warm paper / tech-neon.
- Woodcut, cel-boil and paper-lantern treatments.

The first four hero film languages and multiple starter skins are represented in motion-pack. Opus Motion adds a large one-line style catalogue; consult its upstream style documentation before choosing a specific style ID.

## Camera shot and angle library

### Shot sizes
- Extreme wide / establishing wide
- Wide full-body
- Medium-wide
- Medium shot
- Medium close-up
- Close-up
- Extreme close-up / insert
- Two-shot
- Group reaction
- Over-the-shoulder
- Point-of-view
- Cutaway / prop detail

### Angles and perspective
- Eye-level
- Low angle / hero angle
- High angle
- Bird's-eye / top-down
- Worm's-eye
- Dutch tilt
- Over-the-shoulder
- Profile / side view
- Three-quarter view
- Rear follow
- Aerial / elevated view
- Macro detail

### Camera moves
- Static locked-off
- Slow push-in / dolly-in
- Pull-back / dolly-out
- Pan left / right
- Tilt up / down
- Truck / tracking left or right
- Follow / chase camera
- Crane rise / descend
- Aerial reveal
- Orbit / arc
- Whip pan
- Rack-focus simulation
- Dolly zoom
- Parallax drift
- Handheld documentary drift
- Match move / motivated reframing

Use motion-pack's camera catalogue (33 moves) and Opus Motion's camera recipes as implementation references. Camera movement must have a story purpose; avoid moving every shot.

## Animation and acting presets

Every character action should follow:
1. Clear start pose
2. Anticipation
3. Main action
4. Contact / weight response
5. Follow-through
6. Settle
7. Secondary motion
8. Facial reaction

Reusable motion categories:
- Idle breathing, blink, look-at and weight shift
- Walk, run, stop, turn and stumble
- Reach, pick up, hold, drop and place
- Point, wave, nod, shake head and shrug
- Surprise, fear, curiosity, anger, joy and confusion
- Group reaction and synchronized glance
- Cloth, hair, foliage, water and environmental motion
- Impact, squash-and-stretch, recoil and settle

## Voice-pack profiles

These are **voice direction presets**, not downloaded voice recordings or cloned identities. Generate narration with a provider that supports Hindi, or import a licensed/user-authorized MP3/WAV.

| Preset ID | Language | Delivery direction | Best use |
|---|---|---|---|
| warm_male_hindi_documentary | hi-IN | Warm, clear, measured, trustworthy | Educational documentary |
| energetic_male_storyteller | hi-IN | Lively, expressive, quick but intelligible | Shorts and stories |
| calm_female_explainer | hi-IN | Calm, friendly, precise | Explainers |
| dramatic_historical_narrator | hi-IN | Gravitas, controlled pauses, cinematic emphasis | History |
| child_friendly_storyteller | hi-IN | Gentle, playful, expressive | Children's stories |
| character_dialogue_neutral | hi-IN | Natural conversational acting | Character dialogue |
| urgent_action_announcement | hi-IN | Fast, focused, high-energy | Action beats |
| reflective_emotional_narrator | hi-IN | Soft, slower, emotionally restrained | Emotional scenes |

Voice controls to expose: voice, speed, pitch, emotion, pause length and pronunciation notes. Use only licensed voices or voice references with explicit permission; do not clone a real person's voice without consent.

## Sound and transition library

Sound layers:
- Narration and dialogue
- Foley / object handling
- Scene ambience
- Music bed
- Impacts and accents
- Risers, whooshes and transitions
- UI / notification sounds

motion-pack documents 356 synthesized SFX, music beds and stingers, plus a large transition catalogue. Full-size WAV libraries may need a separate release download or local build; they are not automatically included by linking this document.

## Integration order for this project

1. Keep the existing Three.js scene and GSAP camera timeline as the lightweight runtime.
2. Add shot, angle, camera-move and voice-direction selectors to the scene/shot data model.
3. Implement a small set of native camera moves first: push-in, pull-back, pan, tilt, orbit, tracking follow and static hold.
4. Add style tokens (palette, lighting, texture, outline, grain and caption treatment) as selectable profiles.
5. Add transition and SFX IDs as metadata/cue-sheet entries; only load the selected assets.
6. Keep neural Hindi TTS optional and hosted; preserve browser speech preview and MP3/WAV import as fallbacks.
7. Add a compatible renderer only when the current browser prototype needs frame-accurate export.

## Current installation truth

- Existing in-project technologies: Three.js and GSAP (per project README).
- Existing voice path: browser/device speech preview and imported narration audio (per project README).
- Newly added by this catalogue: documented style, camera, animation, voice and sound presets plus upstream library references.
- Not installed by this catalogue: external repositories, Node packages, voice model weights, WAV libraries, paid APIs or render engines.

## Licensing and publishing checklist

- Review upstream LICENSE and the exact asset's license before use.
- Preserve attribution where required.
- Do not assume a repository's code license also covers every bundled media file.
- Do not upload API keys, private credentials or unlicensed voice samples.
