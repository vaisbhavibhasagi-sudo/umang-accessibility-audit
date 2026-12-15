# Repository Architecture

## 1. Overview

This repository is designed to perform an initial accessibility audit of the UMANG website. It separates the local audit dashboard, Node.js server, documentation and manual testing checklist.

## 2. Project Components

- **Client:** HTML, CSS and JavaScript dashboard for displaying accessibility audit progress.
- **Server:** Node.js built-in HTTP server that serves dashboard files and provides a health endpoint.
- **Docs:** Contains audit results, methodology and architecture documentation.
- **Tests:** Manual accessibility testing checklist.

## 3. Project Folder Structure

```text
umang-accessibility-audit/
│
├── client/
│   ├── index.html
│   └── src/
│       ├── styles.css
│       └── app.js
│
├── server/
│   └── src/
│       └── server.js
│
├── docs/
│   ├── accessibility-audit.csv
│   ├── accessibility-audit.md
│   ├── architecture.md
│   └── screenshots/
│
├── tests/
│   └── manual-test-plan.md
│
├── README.md
└── .gitignore
```

## 4. Request Flow

1. User opens the local dashboard in a browser.
2. Browser requests the dashboard at `http://localhost:3000`.
3. Node.js server provides the HTML, CSS and JavaScript files.
4. Dashboard requests the `/api/health` endpoint.
5. Server returns a JSON response confirming that the local server is running.

## 5. Architecture Diagram

```text
        User / Browser
               |
               v
       Local Dashboard
       HTML + CSS + JS
               |
               v
        Node.js Server
               |
        GET /api/health
               |
               v
         JSON Response

    Documentation and Testing
               |
               v
       Accessibility Audit
       CSV + Markdown Report
```

## 6. Technology Stack

- HTML – Dashboard structure.
- CSS – Dashboard design and layout.
- JavaScript – Dashboard interactions.
- Node.js – Local HTTP server.
- Markdown – Project documentation.
- CSV – Accessibility audit records.
- Chrome Developer Tools – Manual accessibility inspection.

## 7. Conclusion

The repository follows a simple and modular architecture. It keeps the dashboard, server, documentation and testing files separate, making the project easier to understand, maintain and extend.

```

```
