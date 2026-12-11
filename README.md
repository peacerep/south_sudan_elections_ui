# South Sudan elections interface

Review interface for the Perceptions of Peace in South Sudan survey election findings.

The hosted site is a review build and is not yet approved for public release. It includes only browser-safe aggregate data; no respondent-level survey data are stored in this repository.

## Local development

```sh
npm ci
npm run dev
```

The production approval gate remains active. Use `npm run build:draft` to compile the visibly labelled review build.

## Analytics on Render

GA4 (`G-4B20RVYEPL`) runs only on
`peacerep-south-sudan-elections.onrender.com` after a visitor allows analytics.
Visitors can change their choice under **Analytics settings**. The GitHub Pages
build does not load the tag.

For basic traffic reporting, turn off **Enhanced measurement** in the GA4 web
stream if you don't want automatic interaction events. After deploying, check
that declining does not load `gtag/js`, and that allowing analytics on Render
registers a visit in GA4 **Realtime**.
