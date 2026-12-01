# Changelog

## [Unreleased] - Sprint 3

### Added
- "Get the app" buttons and a "Download APK" badge that open the test build of the mobile app.
- Optional social network links in the footer (`socialLinks` in `config.js`).

### Changed
- "Get the app" buttons and the "Download APK" badge download the `.apk` of the latest mobile app release directly instead of opening the releases page, which stays as fallback (`appRepo` in `config.js`).
- The demo form sends the request to `demoFormEndpoint` in the background and confirms it right away; a failed send is retried on the next visit. Without an endpoint it opens the visitor's email app. Before, it only saved the request in the browser (US02).
- Google Play and App Store badges look disabled while the app is not in the stores.
- Impact figures are labeled as pilot goals.
- The footer link to the console says it is for store staff.

## [0.3.0] - Sprint 2

### Added
- About-the-Product video embedded in the product section.

## [0.2.0] - Sprint 1

### Added
- Static landing page in Spanish and English: value proposition, how it works, benefits by segment, product, app, demo form with FAQ, team, terms and privacy (US01, US02, US03).
- Hover states and hero animation.
