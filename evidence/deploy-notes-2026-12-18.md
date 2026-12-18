# Deploy notes — One Trip Desk (2026-12-18)

- Host: Netlify, free tier (no card, no paid add-on). Account: dodamy.official@gmail.com (Google sign-in).
- Project: `one-trip-desk-dodamy` (first auto-named `lucky-monstera-55f30e`, renamed in Settings → Project details).
- Live: https://one-trip-desk-dodamy.netlify.app/
- Deploy method: "drop a folder/.zip" of `site/` (zip root = contents of `site/`), artifact `one_trip_desk_site.zip` (61 files).
  First deploy 12:47 KST; after review fixes, second deploy ("Publish new version") 12:57 KST.
- Visibility: Netlify defaults a new project to "Private · only you" (401 login redirect). Switched to **Public** in
  Settings → General → Visitor access → Edit visibility. Verified: `GET /` 200, `GET /agent-manifest.json` 200 with
  `access-control-allow-origin: *`.
- Custom domain: none (free `*.netlify.app` only).
- Netlify badge ("Powered by Netlify") appears bottom-right: removing it is a paid feature → left as is (0원 유지).
- `.well-known/nsdeploy.json` / `nsdeploy-agent.json`: 404 on the host — Netlify Drop does not carry dot-folders.
  The spec marks these optional; Stage-1 conformance does not read them (see `conformance-live-scripted-2026-12-18.txt`).
- Source repository: not published — GitHub is not connected in this session (gh: "GitHub is not connected").
  Not required by the rules.
