# training-plan (retired)

The PWA this repo served was retired on December 16, 2026. The live plan is in
Garmlink's Firestore (`PLAN_BACKEND=firestore`, see `../CLAUDE.md`), and the
"Training today" artifact in `../garmlink/web/` replaces the app.

- `content/` (the plan) was removed after the move. The live plan is only in
  Firestore; don't recreate it here.
- `index.html` is the retirement notice. `service-worker.js` exists to clean up
  installed copies of the old app; keep it at that path until GitHub Pages is
  turned off.
- The app's code (`src/`, tests, styles, icons) is in the history before the
  retirement commit. Its parser lives on as `../garmlink/web/plan-lib/`.
- Public repo: no personal data here.
