NEXVAULT — COMPLETE EDITION V13 ROYAL CLOUD VAULT
Version 13.0.0
Built from the supplied V11 source with additive cloud-sync and visual updates. See the V13 section at the end for Firebase setup.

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

NEXVAULT V13 — ROYAL PURPLE & GOLD + OPTIONAL FIREBASE CLOUD SYNC
Version 13.0.0

PRESERVATION
- V13 is built from the supplied NEXVAULT 11 ZIP. The original V11 archive is not modified.
- The existing localStorage keys and IndexedDB database names are retained. V13 does not clear, rename, or reset existing app storage during upgrade.
- The app PIN remains device-local and is intentionally not uploaded to Firebase.
- Cloud Sync defaults to OFF. When OFF, NEXVAULT continues using local storage only.
- Turning Sync OFF does not delete cloud files, cloud records, or local files.

CLOUD SYNC SETUP (REQUIRED BEFORE IT CAN CONNECT)
1. Create a Firebase project at https://console.firebase.google.com/.
2. In Project settings, add a Web App and copy its Firebase config object. Paste the JSON object into Settings > Cloud Sync > Firebase Web App Configuration. Do not paste a private service-account key.
3. In Firebase Authentication > Sign-in method, enable Email/Password.
4. Create a Cloud Firestore database.
5. Enable Firebase Storage.
6. Publish these Firestore rules:

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}

7. Publish these Firebase Storage rules:

rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /users/{userId}/{allPaths=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}

8. On each phone, open the same deployed NEXVAULT website, paste the same Firebase Web App config, and sign in with the same account. On the first phone, enable Sync. Existing local records are merged into the cloud; they are not intentionally replaced by an empty cloud state.

WHAT SYNC INCLUDES
- Profile records, custom profiles, award winners/history, ranking records, online video links, app preferences/customization, sound favourites, profile photos and custom award trophy images.
- Local video files selected with Add Video can be uploaded to the signed-in user's Firebase Storage when Sync is ON. Their metadata and profile assignment are stored in Firestore.
- A video uploaded from Phone 2 appears in the Media Library on Phone 1 as a cloud video. It can be played from its cloud URL and has a “Save to this device” action that stores a local copy in that phone's IndexedDB.
- Online video links remain URL/metadata only; the original online video file is not downloaded or uploaded by NEXVAULT.
- Video files created with “Link from storage” are device-local file handles and are not uploaded.

COST / PRIVACY
- Firebase Storage and Firestore have usage quotas and may incur charges depending on project plan and use. Large video uploads consume Storage quota and bandwidth. Review Firebase billing and usage before syncing large files.
- Use only files you have the right to store. Do not put service-account credentials in the app. Firebase web config is public client configuration; security is enforced by Authentication and the rules above.
- PINs are not cloud-synced. Users must set/unlock the PIN separately on each device.

IMPORTANT LIMITATIONS
- Cloud Sync is an integration that requires the user's own Firebase project/configuration and published security rules. It is not active until those steps are completed.
- This source-only validation cannot verify a real Firebase account, Storage billing, Android browser permissions, multi-device network behaviour, or actual playback on physical phones. Test with small non-sensitive files first.
- Sync uses per-device snapshots and per-record timestamps for merging. It is not a transactional collaborative editor; avoid editing the same record simultaneously on both phones.

FIREBASE STORAGE CORS (FOR BROWSER DOWNLOADS)
Some Firebase Storage buckets require a CORS policy for browser-based video/image downloads. If media download or “Save to this device” reports a CORS error, install Google Cloud CLI, then run:

  gcloud storage buckets update gs://YOUR_STORAGE_BUCKET --cors-file=storage-cors.json

Replace YOUR_STORAGE_BUCKET with the storageBucket value from your Firebase Web App config. The supplied storage-cors.json allows the current GitHub Pages origin and localhost test origin. If your deployed domain changes, update the origin list and apply the policy again.
