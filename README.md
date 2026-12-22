# Paing Myo Thaw: Portfolio

My personal portfolio of robotics, embedded systems and software projects, built with [Astro](https://astro.build) and hosted on GitHub Pages.

**Live site:** https://paingmyothaw.github.io/Myportfolio/

## Running it locally

Requires Node.js 22.12 or newer.

```sh
npm install
npm run dev
```

Then open http://localhost:4321/Myportfolio/.

| Command           | What it does                                  |
| :---------------- | :-------------------------------------------- |
| `npm run dev`     | Start the dev server, reloading on every save |
| `npm run build`   | Build the static site into `dist/`            |
| `npm run preview` | Serve the built site, to check it before push |

## Where things live

```text
src/
├── data/
│   ├── projects.ts    ← project write-ups, facts, images and videos
│   └── site.ts        ← bio, skills, contact text and links
├── pages/
│   ├── index.astro            ← home page
│   ├── 404.astro              ← "page not found"
│   └── projects/[slug].astro  ← one template for every project page
├── layouts/BaseLayout.astro   ← <head>, header and footer shared by all pages
├── components/                ← Header, Footer, ProjectCard
├── styles/global.css          ← all styling; colors and sizes are at the top
└── utils/paths.ts             ← prefixes links with /Myportfolio
public/                        ← images, videos and favicons, served as-is
```

**To edit content**, change the files in `src/data/`. The pages only handle layout.

**To add a project**, add an entry to the `projects` array in `src/data/projects.ts`. Its page, card and links are generated from it. Put its images in `public/images/projects/<name>/` and videos in `public/videos/`.

**Links** must go through `sitePath()`, because the site is served from `/Myportfolio/`, not from the domain root.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.

## Videos

Demo videos are compressed for the web before being added:

```sh
ffmpeg -i input.mp4 -an -vf scale=-2:720 -c:v libx264 -preset slow -crf 28 \
  -pix_fmt yuv420p -movflags +faststart public/videos/output.mp4
```

`-movflags +faststart` lets the video start playing before it has fully downloaded.
