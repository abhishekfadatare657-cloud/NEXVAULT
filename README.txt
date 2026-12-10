NEXVAULT 13.0.1 — LOCAL-ONLY EDITION

Cloud Sync / Firebase integration has been removed from the app UI and runtime. All other app features and existing local data structures are retained. Videos and profile data remain local to this browser/device. This package does not connect to Firebase.

The previous cloud-enabled V13 source was retained separately as an untouched backup; this package itself is local-only.

NEXVAULT — COMPLETE EDITION V13.0.1 LOCAL-ONLY
Version 13.0.0
Built from the supplied V13 source with the Firebase Cloud Sync feature removed. All remaining features operate locally.

INCLUDED FEATURES
- Battery lock screen with five-tap setup gesture and four-digit PIN.
- 50 built-in performer profile presets plus custom profiles.
- Profile photo upload and clipboard image paste, with compressed images stored in IndexedDB instead of filling localStorage; supports Google Images search.
- Google Images query: performer name + "xxx portrait"; opens in the current Samsung/Android browser tab.
- Media Library with IndexedDB video storage, profile assignment, playback speed and fullscreen controls.
- Games Arcade with Queen's Guess. Add profile photos before starting the guessing game.
- Single-winner Royal Queen title and persistent winner history; awarding another profile transfers the title.
- Appearance customization saved independently, local settings backup/import, and app update checker.
- Offline-capable service worker and portrait-oriented PWA manifest.

NOT INCLUDED
- Royal Splash animation feature, its settings, scripts, or image assets.
- Fashion Studio / avatar editor.

LOCAL DATA AND MIGRATION
This ZIP contains the app source and built-in preset data. It does not contain personal videos, saved PINs, uploaded profile photos, or other information stored privately in the old VAULTPLAY browser origin. A new website has separate browser storage. You can export the old app's Settings Backup and import the JSON into NEXVAULT for compatible profile/settings data. The old app's export does not include IndexedDB video files, so those videos must be added again on the new website unless separately backed up.

PUBLISH AS A SEPARATE WEBSITE
1. Create a NEW public GitHub repository named NEXVAULT.
2. Extract this ZIP.
3. Upload the files and folders INSIDE the ZIP directly to the repository root (do not upload the ZIP itself).
4. Commit the upload to the main branch.
5. In repository Settings → Pages, select Deploy from a branch, choose main and /(root), then Save.
6. After deployment, the website URL will be https://YOUR-USERNAME.github.io/NEXVAULT/.

Do not overwrite the existing VAULTPLAY repository. This is a separate project.


NEXVAULT 2 audit notes
- Improved profile-image clipboard handling: rich image data, HTML image references, URI/text fallbacks, and paste events are handled independently so a denied rich clipboard read does not stop the fallback.
- Clipboard image access is controlled by Android/browser permissions and secure-context support. Some Google Images copy actions place a webpage URL rather than image bytes; in that case use Add photo or copy a direct image link.
- Updated the service-worker cache/version so browsers can detect the revised files.
- Static validation performed: JavaScript syntax check, archive content check, required-page and asset-reference checks. A real Samsung/Android device test has not been performed in this environment.
- Added best-effort same-origin migration from the prior VAULTPLAY v3 browser storage keys (including compatible saved video records). Existing VAULTPLAY records are left in place; migration is possible only when both apps are served from the same browser origin and the browser exposes the old storage.
- NEXVAULT locks when the app is sent to the background while a PIN is configured. Opening the Android file picker may also trigger a background transition on some devices.


NEXVAULT v4 — ROYAL AWARDS
The Royal Queen section now has six independent award categories, each with its own trophy artwork, current winner, profile picker, video/profile-image counts, and winner-change history. Winner selections are stored in the local app data on this device. Profile portraits continue to use IndexedDB image storage. The six trophy PNG assets are bundled in /assets and cached by the service worker.


VERSION 6 ADDITION
- Added a Home-page-only AI Moaning Studio section (not a bottom navigation tab).
- Includes 10 fictional adult voice profiles and 2 original wordless, computer-synthesized vocal-effect clips per profile (20 WAV files total).
- Audio files are bundled and cached for offline playback after the first successful load. Sound favourites are stored separately in this browser and do not alter existing profile, award, PIN, media, or settings data.
- The bundled audio is synthetic vocal-effect audio, not a naturalistic AI voice model, a recording, or a voice clone.


NEXVAULT V9 — ROYAL RANKING + ONLINE VIDEO LINKS (retained)

ADDITIONS
- Royal Ranking: all-time, monthly and weekly points views; top-three podium; ranking movement indicators; points chart; career-best totals and achievement chips.
- Point controls: add or deduct points for a profile. Activity journal entries can be edited or deleted; the latest actions can be undone. Protected two-step reset and CSV export are included.
- Video Search: five independent HTTPS website shortcut fields. Each shortcut can be saved and opened; saved URLs persist in the app data. Android will use the available browser handoff, with Samsung Internet targeted when installed.
- Online Video Library: save HTTPS video/source URLs, rename, search, delete, and assign or move each link between profiles. Assigned links are also shown on the corresponding profile detail.
- Online playback: supported direct MP4/WebM/OGV URLs use the in-app video element with playback speed, seek controls, double-click ±10-second seeking, fullscreen and best-effort landscape orientation. YouTube and Vimeo URLs are converted to their official embed players where possible.
- Resume: direct-stream playback position is saved locally and restored when supported. Provider iframe playback controls and resume behavior depend on the provider.
- Privacy: only the URL, display name, profile assignment, date and supported playback position are saved for online items. The online library does not fetch, download, or upload video files.
- The existing V8 Media Library for local files is retained unchanged for backward compatibility; it is separate from the new Online Video Library.
- New ranking records, shortcut URLs and online video metadata are included in the existing Settings Backup JSON because they are part of the app data object.

IMPORTANT SOURCE LIMITATIONS
- A website must allow embedding or direct streaming for in-app playback. Some sites block embedding, require login, use DRM, or prohibit external playback. NEXVAULT does not bypass those restrictions; use the source website in the browser when in-app playback is unavailable.
- Quality selection is available only if the source/provider exposes quality variants and its own player controls.
- The app uses browser localStorage for these small metadata records. Browser data clearing or changing browser/origin can remove or isolate them. Export Settings Backup before moving the app to another browser/origin.
- Static validation was performed on JavaScript syntax, JSON metadata, required HTML IDs, cache references, and ZIP integrity. Automated interactive browser testing was blocked by the execution environment; verify the published site on the target Android browser before relying on it.


NEXVAULT V10 UPDATE
- Online video playback no longer falls back to opening a website in an external browser.
- Direct MP4/M4V/WebM/OGV streams play in the built-in player; HLS plays only where the browser natively supports it.
- YouTube and Vimeo use their official embedded players inside the app when permitted by the provider.
- Ordinary webpage URLs and unsupported/blocked streams remain saved but show an in-app unsupported message.
- The iframe is sandboxed to prevent top-level navigation/popups.
- Video URL, profile assignment and playback position remain metadata only; video files are not downloaded or uploaded by the Online Video Library.


NEXVAULT V11 UPDATE
- Website-page URLs now attempt to load the original HTTPS page inside the NEXVAULT online player using a sandboxed in-app iframe. The website remains the host; NEXVAULT stores only link metadata and playback position where available. No video files are downloaded or uploaded.
- The in-app page view does not automatically open an external browser. Sites that block framing, require unsupported authentication, or use DRM may still refuse playback; NEXVAULT does not bypass those restrictions.
- Fixed startup PIN reveal: the PIN panel remains hidden until the battery ring is tapped five times, whether a PIN already exists or not.
- Battery percentage continues to update from the browser Battery Status API where the browser/device exposes it. Some Android browsers do not expose this API and will show --%.
- Updated the interface default font to Inter (with system fallback); existing system-font preference is migrated to Inter.
- Existing V10 features and local data schema are retained.


LOCAL-ONLY EDITION NOTES
- No Firebase SDK or cloud synchronization is included.
- Profile data, images and selected video files remain stored locally in the browser/device.
- The app does not upload local videos or profile images.
- Existing local data storage keys and media databases are retained.


Version 13.0.2 fixes:
- Removed leftover sync-only deletion markers and stale cloud branding from the local-only build.
- Fixed profile image persistence: saving a Blob URL no longer strips the live image reference from in-memory profile data.
- Improved Android clipboard image handling, verified pasted image URLs before saving, and added an image-decoding fallback for browsers without createImageBitmap.
- Profile images continue to be stored in the existing IndexedDB image store; app data keys and existing records are preserved.

NEXVAULT 13.1.0 — PURPLE GLASSMORPHISM + VISUAL CUSTOMIZATION STUDIO

This build adds:
- Unified royal-purple glassmorphism styling with frosted panels, bright lavender/purple glow, rounded glass cards and high-contrast labels.
- Five primary navigation destinations: Home, Profiles, Library, Ranking and More. More contains Royal Queen, Online Video Library, Video Search, Games Arcade and Settings.
- Mobile bottom navigation using the same five destinations.
- Settings > Visual Customization Studio with section and subsection targets, ten starting image bars per selected target, Add Bar for additional slots, image upload/replace, opacity, image size, layer placement, direct touch/mouse drag positioning, center-to-background placement, reset, undo/redo and local saving.
- Image layers and their settings are stored in a separate local IndexedDB database; no cloud sync is used.
- Lady 02 is bundled as assets/lady-02.webp and applied to the Profiles screen background at 60% opacity.
- Lady 03 is bundled as assets/lady-03.png and applied to Games Arcade and Queen's Guess game backgrounds at 25% opacity. The same editor can customize all other sections and subsections.

IMPORTANT ASSET NOTE:
The exact approved Lady 01 generated image was not available among the supplied files at build time. It has not been replaced with a different image. Re-upload the exact approved Lady 01 asset to add it to a later ZIP.

Preservation notes:
- Existing local app data keys and existing profile/media data logic remain unchanged.
- Existing sections and game logic are retained; navigation is reorganized only.
- Existing local-only behaviour is retained. There is no Firebase SDK or cloud synchronization.
- The Online Video Library continues to save links/metadata locally and does not download or upload external video files.

Testing performed:
- JavaScript syntax check (Node.js): passed.
- HTML parsing: passed.
- manifest.json and version.json JSON parsing: passed.
- ZIP integrity check: performed after packaging.
- Full interactive Android/device testing was not possible in this environment; test drag placement and image persistence in the target Android browser after installing.
