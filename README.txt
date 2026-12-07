NEXVAULT — COMPLETE EDITION
Version 1.0.1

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
