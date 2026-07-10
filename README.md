# Halosight Website Experiment

Experimental static website prototype for a new Halosight messaging flow and page structure.

This project is intentionally separate from `tmott-oss/halosight-test-template` and from the local `halosight-test-template` folder.

## Run locally

```bash
python3 -m http.server 5174
```

Then open `http://localhost:5174`.

## Edit content

- Main structured copy lives in `content.js`.
- Visual styling lives in `styles.css`.
- The browser editor supports quick local testing:
  - `Edit` enables text editing and image replacement.
  - `Save` stores changes in this browser with `localStorage`.
  - `Export HTML` downloads a flattened HTML snapshot.
  - `Reset` clears local browser edits.

## Assets

Copied from the existing test template:

- `assets/halosight-color-logo.png`
- `assets/hipaa-compliant-badge.png`
- `assets/slide3-ai-assistant.gif`

Generated concept reference:

- `design/homepage-concept.png`

## GitHub target

Suggested new repository:

```text
tmott-oss/halosight-website-experiment
```
