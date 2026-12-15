# UMANG Accessibility & Repository Architecture Audit

A Full Stack Web Development internship project completed as part of the RabTech Academy internship task: Accessibility Baseline and Repository Architecture Audit.

## 1. Target Website

**UMANG:** https://web.umang.gov.in/

UMANG is a Government of India digital public-services platform. This project performs an initial manual accessibility review of selected website elements.

**Note:** This repository contains a local audit dashboard. It does not connect to UMANG's internal systems.

## 2. Project Objectives

- Identify possible accessibility barriers.
- Perform basic keyboard navigation testing.
- Check image alternative text.
- Measure text contrast.
- Inspect heading structure and form labels.
- Document findings and maintain repository architecture.

## 3. Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Markdown
- CSV
- Chrome Developer Tools

## 4. Project Features

- Local accessibility audit dashboard.
- Accessibility findings documentation.
- CSV-based audit records.
- Repository architecture documentation.
- Manual accessibility testing checklist.
- Local server health endpoint.

## 5. Accessibility Audit Summary

The initial manual audit covered five areas:

| ID     | Audit Area             | Initial Result          |
| ------ | ---------------------- | ----------------------- |
| UM-001 | Keyboard Navigation    | Potential issue         |
| UM-002 | Image Alternative Text | Issue observed          |
| UM-003 | Text Contrast          | Selected heading passed |
| UM-004 | Heading Structure      | Partially verified      |
| UM-005 | Form Labels            | Potential issue         |

**Note:** These are preliminary findings from selected elements. Further testing is required before making a complete accessibility compliance assessment.

## 6. Project Structure

```text
umang-accessibility-audit/
├── client/
│   ├── index.html
│   └── src/
│       ├── styles.css
│       └── app.js
├── server/
│   └── src/
│       └── server.js
├── docs/
│   ├── accessibility-audit.csv
│   ├── accessibility-audit.md
│   ├── architecture.md
│   └── screenshots/
├── tests/
│   └── manual-test-plan.md
├── README.md
└── .gitignore
```

## 7. How to Run the Project

**Requirements:** Node.js installed on your computer.

1. Open the project folder in VS Code.
2. Open the terminal.
3. Run the following command:

```bash
node server/src/server.js
```

4. Open your browser.
5. Visit:

```text
http://localhost:3000
```

The local audit dashboard will open in your browser.

## 8. Testing Tools

- Chrome Browser
- Chrome Developer Tools
- Keyboard Tab and Enter testing
- WebAIM Contrast Checker
- Manual inspection

## 9. Documentation

The `docs` folder contains:

- `accessibility-audit.csv` – Records accessibility findings.
- `accessibility-audit.md` – Detailed audit report.
- `architecture.md` – Repository architecture and workflow.
- `screenshots/` – Folder for testing evidence.

## 10. Conclusion

This project provides an initial accessibility baseline audit of the UMANG website. It demonstrates basic accessibility testing, documentation, repository organization and full-stack development concepts.

The project also helps identify areas that may require further accessibility improvements.
