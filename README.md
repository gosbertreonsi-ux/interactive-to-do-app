# TaskFlow

Task cards include category and priority; completion changes visual styling.

## Architecture and data flow

```mermaid
flowchart LR
N0["Form"] --> N1["createTask"] --> N2["task card"] --> N3["DOM counter"]
```

## Actual root structure

```text
interactive-to-do-app/
├── ndex.html
├── script.js
├── style.css
├── leonce.png
└── README.md
```

HTML, CSS and vanilla JavaScript; no package installation required. Nested configuration directory contents, if present, were not inspected.

## Run locally

From the repository folder, run `python -m http.server 8000 --bind 127.0.0.1` and open http://localhost:8000/ndex.html. No verified public deployment URL.

## Engineering and security findings

Critical: HTML uses taskContainer but script expects tasksContainer; dueDate element is absent. User text is interpolated into innerHTML (XSS). Search, theme and overview metrics are not wired. No persistence.

## Verification and deployment

Test primary interactions, error handling, keyboard navigation and responsive layout before static hosting. Capture genuine screenshots after running. No runtime tests or screenshots were produced in this source review; application code remains unchanged.
