# IndexNow

The public UTF-8 verification file is https://lorvixsolutions.in/ab12b9454fd1aab1a1e98b9262bcce70.txt. Its body matches the filename stem exactly. Local Apache returned 200. Production verification remains outstanding.

Run npm run build and npm run indexnow:dry-run. A first run lists all 26 current canonical URLs as new because no accepted state exists. Keep .indexnow-state.json private and persistent on the release machine between deployments. Never upload it. The signature uses main HTML, title, description and schema, ignoring bundle filenames.

After an approved successful deployment only, run npm run indexnow:submit -- --deployed from the matching build workspace. The script checks the exact production key and sitemap, then verifies each changed page or deletion. A mismatch stops the operation. Run one release job at a time. Preserve the state file after each accepted batch. The script retries transient errors with bounded delays and logs status and count. It accepts 200 or 202. Recheck pending verification in Bing. A repeated dry run should have zero changes.

The [IndexNow protocol](https://www.indexnow.org/documentation) allows up to 10,000 URLs per POST. The script pins the production hostname and uses https://api.indexnow.org/indexnow. Local simulations verified transient retry, acceptance, duplicate prevention, updated content and removal. No external submission occurred. Submission cannot establish indexing and does not submit pages to Google.
