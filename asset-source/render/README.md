# Hero film: from pictures to frames

The hero is a set of still frames that change as the visitor scrolls. This folder makes them. Run every command from the project folder.

## Using your clips from Flow

Each clip is 8 seconds here. If yours is a different length, change the `8`.

```powershell
mkdir asset-source/videos/frames/wide
```

```powershell
ffmpeg -i asset-source/videos/home/home-hero-sequence-a.mp4 -vf "fps=67/8" -frames:v 67 asset-source/videos/frames/wide/frame-%04d.png
```

```powershell
ffmpeg -i asset-source/videos/home/home-hero-sequence-b.mp4 -vf "fps=30/8" -frames:v 30 -start_number 68 asset-source/videos/frames/wide/frame-%04d.png
```

For phones, use the two `-tall` clips with 34 and 14 frames, starting the second at 35.

Then, in order:

1. Add the last frames, 98 to 120 (49 to 60 on phones). They enlarge the flat crystal face in the middle of the crystal picture until it fills the frame with `#dbe4ea`.
2. Compress the film and the molecule frames together:

   ```powershell
   node asset-source/render/encode.mjs wide asset-source/videos/frames/wide <lattice folder>
   ```

3. Replace the stills in `public/images/home/hero/` (`range`, `range-tall`, `dish`, `crystals`).
4. Correct the ruler. Its numbers match the stand-in camera, so measure the new pictures and update `SPANS` and `zoom()` in `src/components/media/zoom.ts`, then run `npm run check:scale`.
5. Set `standIn: false` under `hero` in `src/content/home.ts`. The "Stand-in film" tag disappears.

`encode.mjs` empties the matching `public/images/home/hero/sequence-*` folder before it writes.

## Making the stand-in film again

`render.mjs` draws `film.ts` and the molecule scene in Chrome. It needs a folder where `esbuild` and `puppeteer-core` are installed. They are not part of the website, so point `TOOLS` at that folder.

```powershell
$env:TOOLS = "C:\path\to\tools"
```

| Set | Command |
| --- | --- |
| Film, wide | `node asset-source/render/render.mjs film 1600 900 64 <folder> all 120 0/1` |
| Film, tall | `node asset-source/render/render.mjs film 720 1280 64 <folder> all 60 0/1` |
| Molecules, wide | `node asset-source/render/render.mjs lattice 1600 900 1 <folder> all 30 0/1` |
| Molecules, tall | `node asset-source/render/render.mjs lattice 720 1280 1 <folder> all 30 0/1` |

To share the work between two terminals, run one with `0/2` and the other with `1/2`.
