# training-plan (retired)

The PWA this repo served was retired on December 16, 2026. The live plan is in
Garmlink's Firestore (`PLAN_BACKEND=firestore`, see `../CLAUDE.md`), and the
"Training today" artifact in `../garmlink/web/` replaces the app.

- `content/` is frozen at the move. Editing it changes nothing live: the server
  only reads it when `PLAN_BACKEND` is `github`.
- `index.html` is the retirement notice. `service-worker.js` exists to clean up
  installed copies of the old app; keep it at that path until GitHub Pages is
  turned off.
- The app's code (`src/`, tests, styles, icons) is in the history before the
  retirement commit. Its parser lives on as `../garmlink/web/plan-lib/`.
- Public repo: no personal data here.
