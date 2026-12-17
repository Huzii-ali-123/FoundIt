# FoundIt

FoundIt is a KIET campus lost-and-found website for North Nazimabad. It is a set of static pages with a short user guide on each workflow. Reports and claims are kept in that browser's localStorage.

## Files

- `index.html` — Home page with search, report counts, recent reports, navigation, and footer.
- `browse.html` — Report table with search, category and location filters, order buttons, and details.
- `report.html` — Lost or Found form with an optional photo picker and preview.
- `matches.html` — Lost report picker and match scores.
- `claims.html` — Claim form and claim status buttons.
- `dashboard.html` — Counts and status controls for the signed-in account.
- `login.html` — One-at-a-time local login and signup forms.
- `profile.html` — Profile settings for the signed-in account.
- `css/style.css` — Shared colors, spacing, responsive rules, modal styles, and CSS animations.
- `js/jquery-3.4.1.min.js` — Local jQuery library file, included using the lab's file style.
- `js/data.js` — Starts with empty reports and claims, and removes old unowned sample records.
- `js/auth.js` — Signup, login, logout, and profile settings actions.
- `js/nav.js` — Shows the signed-in account initial in the navbar.
- `js/home.js` — Home page counts and latest reports.
- `js/browse.js` — Browse search, filters, detail toggle, and order buttons.
- `js/report.js` — Report form checks, local photo preview, and saving.
- `js/matches.js` — Match score and display.
- `js/claims.js` — Claim form, list, and status updates.
- `js/dashboard.js` — Signed-in user's dashboard counts, status buttons, and personal reset.
- `TAUGHT_TOPICS.md` — Topics found in the supplied lab PDFs.

The same simple navbar and footer are copied into each HTML page. Bootstrap 5 CSS is linked from its CDN, so Bootstrap styling needs an internet connection. Bootstrap's JavaScript is not included.

## Functions

- `home.js` — `showHomeCounts`: counts saved reports by type and recovered status.
- `home.js` — `showRecentReports`: displays the last three saved reports.
- `home.js` — `saveHomeSearch`: saves the Home search word before opening Browse.
- `browse.js` — `useHomeSearch`: puts the saved Home search word in Browse.
- `browse.js` — `showLocations`: fills the location filter from saved reports.
- `browse.js` — `showReports`: applies the search and dropdown filters and displays matching rows.
- `browse.js` — `newestFirst`: displays the saved list in its original order.
- `browse.js` — `oldestFirst`: displays the saved list in reverse order.
- `browse.js` — `toggleDetails`: opens the selected report details using jQuery fadeIn.
- `browse.js` — `closeDetails`: closes the report details using jQuery hide.
- `report.js` — `checkForm`: checks that the report fields are filled in.
- `report.js` — `previewImage`: reads a selected photo and starts a preview.
- `report.js` — `savePreview`: resizes a photo and displays it before saving.
- `report.js` — `saveReport`: creates an ID and saves a valid report.
- `nav.js` — `setProfileIcon`: shows the signed-in name initial and links to profile settings.
- `auth.js` — `signup`: saves a local account.
- `auth.js` — `showSignup`: shows only the signup form.
- `auth.js` — `showLogin`: shows only the login form.
- `auth.js` — `login`: checks the local account and opens its dashboard.
- `auth.js` — `logout`: clears the active account.
- `auth.js` — `showProfile`: loads the current account settings.
- `auth.js` — `saveProfile`: saves profile name and password changes.
- `matches.js` — `getScore`: gives points for category, name, location, and date, and saves the reasons.
- `matches.js` — `showLostOptions`: adds lost reports to the dropdown.
- `matches.js` — `getLostReport`: returns the selected lost report.
- `matches.js` — `showMatchCard`: builds one found report's score and reasons.
- `matches.js` — `showMatches`: displays the found reports and their scores.
- `claims.js` — `showFoundOptions`: fills the claim form with found reports.
- `claims.js` — `saveClaim`: checks and saves the signed-in user's claim as Pending.
- `claims.js` — `showClaims`: displays only the signed-in user's claims and status buttons.
- `claims.js` — `updateClaim`: changes a claim status and marks its report recovered when selected.
- `dashboard.js` — `showReportCounts`: counts only this user's Lost and Found reports.
- `dashboard.js` — `showPendingCount`: counts only this user's pending claims.
- `dashboard.js` — `showStatusButtons`: displays controls for this user's reports.
- `dashboard.js` — `showDashboard`: shows the active account name and dashboard data.
- `dashboard.js` — `setStatus`: changes one of this user's report statuses.
- `dashboard.js` — `resetMyData`: removes only this user's reports and claims.

## Matching rules

The score is out of 100: same category adds 30, a name that contains the other name adds 30, same location adds 25, and the exact same date adds 15. Scores of 60 or higher are labelled potential matches. The score is only a suggestion and does not prove ownership.

## How to try it

1. Open `index.html`. The report board starts empty.
2. Choose Account and sign up with a made-up email and password.
3. Open Report, fill the fields, and optionally choose a JPG or PNG up to 8 MB. The browser resizes it, shows a live preview, and saves it with the report. Browse shows the photo in its table.
4. Use the Home search box to open Browse with that word filled in, then choose filters.
5. Open Matches, choose a lost report, and view the scores and reasons.
6. Open Claims, select a found item, enter contact details, and send a claim.
7. Open Dashboard to see your own reports and claims, change your report statuses, or reset your account's entries.
8. Log out, sign up as a second user, and add a report. Each dashboard shows only its owner's entries; Browse stays shared for matching.

## Extra topics used

- Bootstrap 5 CDN CSS and its basic layout classes. The lab manual only showed a Bootstrap 4 CSS example.
- `localStorage`, `JSON.stringify`, and `JSON.parse` to keep data in the browser.
- `FileReader` to preview an optional uploaded image and save its small data string with the report.
- Canvas resizing to shrink uploaded photos before keeping them in localStorage.
- Local signup/login and an owner email field to filter dashboard entries.
- JavaScript arrays of objects, `push`, loops, `if/else`, and simple localStorage data handling.
- jQuery is included as the local `jquery-3.4.1.min.js` file, following the lab's inclusion example.
- CSS gradients, keyframe animations, transforms, and media queries are used for the visual design and mobile layout.

## Known limits and uncertainties

- Accounts are stored only in this browser. Email and password are stored as plain text in localStorage, which is not secure. Do not use a real password.
- Data is filtered by the active account in the website interface, but anyone with browser access can inspect or edit localStorage. This does not provide true account privacy.
- Photos up to 8 MB are resized to 600 pixels and compressed before saving. Browser storage can still fill if many reports and photos are added.
- The order buttons reverse the saved report list. They do not calculate order from date values, so a report entered later with an older date remains at the end of the saved list.
- Claims and review actions run locally. The campus board is shared inside this browser, while the dashboard filters by account email; there is no online database.
- Bootstrap styling depends on an internet connection. The pages and basic HTML still open without it.
- The item details overlay is styled with CSS and opened with jQuery fadeIn; it does not use Bootstrap's JavaScript modal component.

## Visual design notes

The pages share a warm paper, cobalt blue, and orange palette, responsive Bootstrap columns, an animated campus ticker, floating item card, match score bars, an item details overlay, and a large link-rich footer CTA. Home explains the three-step flow, Report explains Lost versus Found entries, Matches explains its score, and Claims explains each status. Each page also links to the next useful action. User photos are picked from the device. No remote images, icon packs, or custom fonts are used.

The local jQuery file is version 3.4.1, copyright JS Foundation and other contributors, under the MIT License: `https://jquery.org/license`.
# FoundIt
# FoundIt
# FoundIt
