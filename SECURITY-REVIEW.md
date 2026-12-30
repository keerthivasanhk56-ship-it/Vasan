# Portfolio security review

This is a static HTML/CSS/JavaScript portfolio. It has no server-side application, admin dashboard, user accounts, API routes, or database.

## Changes included
- Added hosting-level security headers for Vercel (`vercel.json`) and Netlify (`_headers`).
- Added a Content Security Policy compatible with the current Google Analytics/Tag Manager, Google Fonts, FormSubmit contact form, and Figma prototype embed.
- Added contact form input length limits and stricter client-side validation.
- Kept the existing honeypot and added a 30-second per-browser cooldown as basic spam friction.
- Existing external links that open new tabs use `rel="noopener"`.

## Limitations and deployment actions
- No API keys or server secrets were found in the inspected source. Google Analytics and Tag Manager IDs are public measurement/container identifiers, not secret credentials.
- The contact form uses FormSubmit. Browser-side validation and cooldown can be bypassed. Configure provider-side anti-spam/rate controls or move the form behind a serverless function with server-enforced rate limiting for real protection.
- There are no admin routes, authentication system, API endpoints, or database in this static site, so those checklist items do not apply. Client-side authentication would not secure private data.
- No package manifest or application dependencies are present, so a package vulnerability audit is not applicable to this source package.
- The ZIP used for this review did not include Git history. Scan the actual Git repository history for leaked secrets before publishing; rotate any credential that was ever committed.
- Headers take effect only on hosts that support the included configuration. GitHub Pages does not apply `vercel.json` or Netlify `_headers`; configure equivalent headers at a supported CDN/hosting layer if using GitHub Pages.
- HSTS is configured in `vercel.json`; keep it only if production and all subdomains are HTTPS-only.

## Before publishing
1. Deploy to staging and check browser DevTools Console/Network for CSP violations.
2. Confirm Google Analytics, Figma embed, contact form, and local assets still work.
3. Confirm the production domain is HTTPS-only before enabling HSTS.
4. Review the resume and contact details that are intentionally public.
5. Run a Git-history secret scanner (such as Gitleaks) against the real repository; this ZIP cannot verify past commits.
