GPS Permission Testing

Description: Test app behavior when user denies or blocks browser location permission.

Acceptance Criteria: App does not crash, displays clear permission message, and offers Manual Location Search.

Geolocation API Demo

Description: Build a working HTML5 page with a "Get My Location" button to capture Latitude and Longitude.

Acceptance Criteria: Displays accurate lat/lng on screen over localhost/HTTPS.

Leaflet Map Integration

Description: Integrate Leaflet.js with OpenStreetMap tiles and plot a marker at the user's coordinates.

Acceptance Criteria: Map renders smoothly and marker updates on GPS or manual input.

Distance Sorting Testing

Description: Validate sorting logic using 5 dummy services at varying distances.

Acceptance Criteria: Nearest service always appears first in the results list.

Open / Closed Status Testing

Description: Verify display of Open, Closed, and Unverified states plus 4-hour expiry simulation.

Acceptance Criteria: Status badges match mock data; expired (>4 hr) Open listings revert to Unverified.

PWA Manifest Setup

Description: Create manifest.json with name, short_name, start_url, display mode, theme/bg colors, and icon paths.

Acceptance Criteria: Valid JSON linked properly inside index.html.

Service Worker Setup

Description: Create service-worker.js skeleton with register, install, activate, basic cache, and offline fallback.

Acceptance Criteria: Service Worker registers cleanly in Chrome DevTools → Application tab without console errors.

QA Test Report

Description: Document Sprint 1 test cases, Pass/Fail results, demo screenshots, and push everything to GitHub.

Acceptance Criteria: Complete report committed and pushed to the shared repository.