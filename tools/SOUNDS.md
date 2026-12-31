# Where the sounds come from

- `models/sounds.js`: CC0 recordings (Kenney, OpenGameArt, Freesound).
- `models/sounds2.js`: 130 of the 171 sounds Rick (Muse) made for this game, packed by `tools/pack_sounds2.py`. Rumble under 45 Hz is taken out (speakers cannot play it), silence at the start is cut and the loudness is evened out.

Not used from that pack: the wind, rain and quiet-room loops and the heartbeats (the game makes its own), and a few sounds with no place yet (boiler, clock, fire, drawer, match). The pack's voices are not used.

What the maker of the pack says about where it comes from:

> # Sources & Provenance — The Crawler Sound Pack
> 
> Everything in this pack was made locally for this project and is free to use
> in a game. No stock libraries were bought, no copyrighted recordings used.
> 
> ## Sound effects (monster/, wall/, house/, player/, scares/)
> Designed from scratch with procedural synthesis (Python/NumPy: filtered
> noise, swept oscillators, FM/tanh distortion layering, additive bell/piano
> partials, Karplus-style decays) and, where a real recorded texture helps,
> layered and heavily processed material from the CC0 packs below:
> 
> - **Kenney impact-sounds, rpg-audio, interface-sounds, sci-fi-sounds**
>   (kenney.nl) — CC0 1.0 Universal (public domain dedication). Used as
>   layers/textures for: footsteps (wood/carpet/concrete recordings), door
>   open/close, creaks, cloth, book flips, wood/metal/glass impacts, bell
>   impact, coins (key jingle layer). Every use was pitch-shifted, filtered
>   and layered with synthesis — no file is a raw pack file.
>   Local copies + license texts: ~/workspace/sfx-library/ (LICENSES.md).
> - **Monster voice sounds** (growls, screams, breath, clicks, neck cracks)
>   are 100% synthesized: layered swept sawtooth/sub oscillators through
>   distortion and formant filtering, amplitude "throat rattle" modulation,
>   shaped noise. No animal recordings, no human recordings.
> - **Child laugh** (scare_laugh1-2): AI child voice (Edge TTS en-US-AnaNeural)
>   laughing syllables, trimmed to the strongest 2.2s, band-passed and
>   quieted to sound distant.
> - **Whistle, whispers, bells, piano, thunder, rain/wind loops**: synthesis.

- **Dog**: the barks are CC0 recordings from OpenGameArt. Growl, whine and panting were made for this game.
