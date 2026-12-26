# Michael Luo’s portfolio

A single-page portfolio built with Next.js, TypeScript and Tailwind CSS.

## Local preview

Use Node.js 22 and pnpm. Run `pnpm install --frozen-lockfile`, then
`pnpm dev --hostname 127.0.0.1`. Open the local address printed by Next.js.

Run `pnpm lint` and `pnpm build` before reviewing the production version
with `pnpm start --hostname 127.0.0.1`.

## Updating the portfolio

- [Portfolio data](src/data/resume.ts) holds the study results, project links,
  experience, degree information, contact details and skills.
- The header and download link share the [public résumé](public/Resume_Michael_Luo.pdf).
  When replacing it, check that the GPA, graduation date and project status match the site.
- The site serves Inter locally. The research charts use the values and scales
  in the data file. The contour graphic in the header is decorative.
- [Project screenshots](public/projects) show the public SwipeNet demo, the
  simplified DroppingCalc demo and the local Court Logic interface. Keep NBA
  records out of the site and any screenshots. Link only to the public code
  and aggregate benchmarks for Court Logic.
- The HDSI means use the April 2026 export with partial responses included.
  The 93 completed surveys contributed 465 ratings. Nine partial surveys
  contributed 24 more. Recheck the sample size before updating the figures.
- The full-size [HDSI research poster](public/projects/HDSI_Research_Poster.png)
  matches [the version in the research repository](https://github.com/MichaelLuo123/ai-voice-emotion-study/blob/main/HDSI_Research_Poster.png).
  The site generates its thumbnail from that same file.
- The blog redirects to the homepage until the first Markdown post is added.
  [Example front matter](content/hello-world.mdx.example) is available for reference.

Adapted from [Dillion Verma’s portfolio](https://github.com/dillionverma/portfolio)
under the [MIT license](LICENSE).
