# Training Plan (retired)

This was an installable web app (PWA) showing the endurance training plan,
served from GitHub Pages. It was retired on December 16, 2026, when the plan
moved into the Garmlink server's own private storage. The "Training today"
artifact in Claude replaces it.

What's left:

- `index.html`: a retirement notice.
- `service-worker.js`: replaces the old offline worker on installed copies,
  clears their cache and unregisters itself.
- `content/`: the plan as it stood at the move. It is no longer updated.

The app's code is in the git history before the retirement commit.
