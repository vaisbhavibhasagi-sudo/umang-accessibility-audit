# UMANG Accessibility Audit

**Target:** https://web.umang.gov.in/

**Audit type:** Initial manual accessibility baseline audit

**Status:** Initial testing completed for five accessibility checks

## 1. Scope

This audit reviews publicly accessible pages of the UMANG website to identify possible accessibility barriers. The testing was performed using manual browser inspection and basic keyboard testing.

## 2. Accessibility Checks and Findings

### UM-001 – Keyboard Navigation

**WCAG:** 2.1.1 Keyboard

**Test Method:** Keyboard Tab and Enter

**Page Tested:** UMANG Search

**Observation:** Focus outline appeared around the search results container, but pressing Enter did not activate the result. Mouse clicking worked.

**Status:** Potential issue – needs verification.

### UM-002 – Image Alternative Text

**WCAG:** 1.1.1 Non-text Content

**Test Method:** Chrome Accessibility panel

**Page Tested:** UMANG Homepage

**Observation:** The selected banner image was found to have empty alternative text in the Chrome Accessibility panel.

**Status:** Issue observed – needs assessment.

### UM-003 – Text Contrast

**WCAG:** 1.4.3 Contrast (Minimum)

**Test Method:** WebAIM Contrast Checker

**Page Tested:** UMANG Homepage

**Observation:** Blue text (#00599F) on a white background (#FFFFFF) produced a contrast ratio of 7.16:1. The selected heading passes the contrast requirement.

**Status:** Pass – selected heading only.

### UM-004 – Heading Structure

**WCAG:** 1.3.1 Info and Relationships

**Test Method:** Chrome Developer Tools

**Page Tested:** UMANG Homepage

**Observation:** H1 and H2 elements were found on the page. The Departments/Entities section text was found inside a paragraph element. The complete heading hierarchy needs further review.

**Status:** Partially verified.

### UM-005 – Form Labels and Instructions

**WCAG:** 3.3.2 Labels or Instructions

**Test Method:** Chrome Accessibility panel

**Page Tested:** UMANG Search

**Observation:** The search input has the computed accessible name "Search In UMANG". No associated label, aria-label or aria-labelledby was specified. The name appears to come from the placeholder.

**Status:** Potential issue – needs verification.

## 3. Summary of Findings

The initial audit covered five accessibility areas:

1. Keyboard navigation
2. Image alternative text
3. Text contrast
4. Heading structure
5. Form labels and instructions

The selected heading passed the contrast check. Potential accessibility issues were observed in keyboard navigation and the search input label. The selected banner image had empty alternative text, and the heading structure requires further review.

## 4. Limitations

- Only selected elements and publicly accessible pages were tested.
- The audit was performed manually using browser tools.
- Not every page and interactive element of UMANG was tested.
- Further testing is required before making a complete accessibility compliance assessment.

## 5. Conclusion

This initial accessibility audit helped identify possible usability and accessibility issues in the UMANG website. It also demonstrated the use of keyboard testing, browser developer tools, accessibility inspection and contrast checking.
