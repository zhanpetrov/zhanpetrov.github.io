# Zhan Petrov — Portfolio

One-page portfolio site (`index.html`, no build step) for GitHub Pages.

## Placeholders

Open the page with `?draft` at the end of the URL (for example `http://localhost:8765/?draft`)
to see every slot still to fill, outlined in orange. Without `?draft` the slots are hidden, so
the live site never shows them. Search `index.html` for `todo` to find them in the code.

To fill:
1. **Reel** (60–90 s): the most important piece.
2. **Antigravity build video** (2–3 min screen recording with voiceover).
3. **The Way Things Seem to Be** trailer.
4. **Behind-the-scenes photos**: camera, lighting, sound or live switcher.
5. **Gear list**: cameras, lights, audio, OBS / ATEM.
6. Your role on **Precipice** and **Nomad Trilogy: Faultline**; details for **Love Funeral** and **Helen**.
7. A 9:16 **Digital Cowboy** launch reel.
8. `resume.pdf` in this folder.

For a video, replace its placeholder `<div class="todo box">…</div>` with:

```html
<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID?rel=0"
  title="…" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div>
```

Host videos on YouTube or Vimeo (unlisted is fine); GitHub rejects files over 100 MB.

## Publish on GitHub Pages

1. Create a public repository named `zhanpetrov.github.io`.
2. Push `index.html`, `README.md` and `resume.pdf` to `main`.
3. The site goes live at `https://zhanpetrov.github.io/`.
