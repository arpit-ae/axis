# GOAXIS portal

This is a separate Cloudflare Worker, goaxis-business-portal, on goaxis.in/*. The axis custom domain is the origin for existing billing, checkout, enquiry, and static routes. Keep the dedicated admin, canteen and billing routes. Do not deploy the repository root Worker as a substitute for the production axis Worker.

Run node test.mjs from src/portal on Node 24. Tests use an isolated SQLite database and synthetic accounts.

Deploy portal.mjs as an ES module with the existing DB binding to goaxis-consultancy-db. Apply schema.sql once. Preserve DOC_KEY as a Worker secret (32 random bytes encoded as base64). Do not regenerate it on deployment. Key loss would make uploaded documents unreadable. Configure GOOGLE_CLIENT_ID with the Google Identity Services web client for https://goaxis.in. No client secret is needed.

The owner address is the existing GOAXIS email from the axis mail module. Signed-in applications link to a verified Google subject on creation. Guest and historical leads remain owner-only. Status notes are customer visible. Only open trusted files, as the PDF format check is not a malware scan. Delete documents when no longer required.

Page counts measure HTTP GET requests, including crawlers. They are not unique visitors. Prices in the service map must stay aligned with the origin checkout catalogue. Sitemap and canonical URLs are generated from that map.

Rollback by restoring the previous portal version in Workers. Removing the catch-all route alone restores the legacy offer for Udyam, so keep the payment restriction in place if rolling back.
