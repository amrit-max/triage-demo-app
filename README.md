# TriAge demo app

A browser-only release checklist for testing TriAge against a separate website.

## Live demo

- [TriAge dashboard](https://p01--triage-devops-automation--9rxbs958tyg4.code.run/) — sign in and run tests.
- [Release Checklist demo app](https://lucent-sprite-f1a6eb.netlify.app/) — the website TriAge tests.

The site has no build step and needs no environment variables. Serve the repository root with any static host. The entry point is `index.html`.

## Demo flow

1. Open the release checklist.
2. Enter `Review release notes` in **Task name**.
3. Click **Add task**.
4. Check that **Task added.** appears and **Review release notes** is listed under **Tasks**.
5. Optionally check off the task, then remove it and verify that **No tasks yet.** reappears.

Refreshing the page starts a new checklist, so you can repeat the same flow during the demo.
