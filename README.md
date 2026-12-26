# AISS Sandbox (sandbox.aiss.studio)

Working demos of the tools AISS builds, with made-up data. The front page (`components/Hub.tsx`) has the live AISS Team,
a tile for each part of it, four quick demos, and the workshop.

1. **The workshop's progress** lives in `app/sandboxes.ts`. Each project has a `stage` from 1 to 5 (Idea, Drawn, Making,
   In use, Sandbox). Change it only when the work has really moved: the drawing and the tape measure both follow it.
2. **Asking for something** opens the letter on the main site, already started, through `letter("words")`.
3. **Build:** `npm run build` writes `out/`, served with `npx serve out` (see .replit).
4. **Private preview:** after a build, `node preview/build.mjs` writes `preview/dist/`, the whole site as one page.
5. **Check:** after a build, `python3 tools/check.py` opens every page at five widths and reports errors, missing files,
   and sideways scrolling.
