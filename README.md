# portfolio

Personal portfolio of **Thalapathigugan K (Gugan)**, Full Stack & AI Developer. It comes in four styles. Each is a static folder served as is, with no build step on deploy:

| Folder | Style |
| --- | --- |
| [`clean/`](clean/) | Clean editorial layout with motion and a dark mode toggle |
| [`anime/`](anime/) | Manga style: an animated anime character, sakura petals and comic panels |
| [`shonen/`](shonen/) | Dark neon shonen style: night city, rain, lightning and an animated character |
| [`scroll/`](scroll/) | Scroll experience: one story told in pinned, scroll-driven scenes (Next.js + GSAP, exported to static files) |

The root `index.html` shows one of the four at random, and each refresh switches to a different one. To open one style directly, go to its folder (`clean/`, `anime/`, `shonen/` or `scroll/`).

## The scroll style

`scroll/` is the static export of the Next.js app in [`scroll-src/`](scroll-src/). After changing the source, rebuild it and commit both folders:

```
cd scroll-src
pnpm install
NEXT_PUBLIC_BASE_PATH=/scroll pnpm build
rm -rf ../scroll && cp -R out ../scroll
```

For local development run `pnpm dev` in `scroll-src/` (served at `/` there).
