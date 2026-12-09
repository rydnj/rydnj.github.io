# rydnj.github.io

My portfolio: who I am in one screen, then case studies of ClaimLens and ComplianceScope. It's built with [Astro](https://astro.build/) as a static site on GitHub Pages, in my own design language (the same one ClaimLens uses). The first version was a fork of Ryan Fitzgerald's [DevPortfolio](https://github.com/RyanFitzgerald/devportfolio) template.

## Live

[https://rydnj.github.io](https://rydnj.github.io)

## Local development

```bash
git clone https://github.com/rydnj/rydnj.github.io.git
cd rydnj.github.io
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run og       # redraw the Open Graph images in public/og/ (needs Edge or Chrome)
```

Pushing to `master` deploys the site through GitHub Actions.

## Where things are

- `src/config.ts`: the home page's content, and the facts the case studies share.
- `src/pages/work/`: one page per case study.
- `src/styles/global.css`: the design tokens (Paper by day, Slate by night, gold, Cinzel, IBM Plex Sans, JetBrains Mono) and shared styles.
- `public/resume.pdf`: add it and the Resume link and button appear on the next build.

## Built with

- [Astro](https://astro.build/), static output
- [Fontsource](https://fontsource.org/) for self-hosted Cinzel, IBM Plex Sans and JetBrains Mono (SIL Open Font License)

## License

MIT
