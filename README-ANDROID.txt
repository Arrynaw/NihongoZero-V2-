NihongoZero V2 — Android Offline Build Starter

STATUS
This ZIP is a prepared Android/cloud-build project, NOT an APK yet.
The original learning data and app logic are retained. External Tailwind CDN,
Google Fonts CDN, and SheetJS CDN references have been removed from index.html.
Tailwind CSS is generated locally during the cloud build, and SheetJS is loaded
from the local npm package so Excel import/export does not need internet.

BUILD APK USING AN ANDROID PHONE
1. Create a GitHub repository and upload the contents of this ZIP.
2. Open the repository in GitHub using your phone browser.
3. Go to Actions, enable workflows if prompted, then select
   "Build NihongoZero APK".
4. Tap "Run workflow" and wait for the build to finish.
5. Open the successful workflow run, scroll to Artifacts, and download
   "NihongoZero-debug-apk". Extract it to get app-debug.apk.
6. Install the APK on your Android phone. Android may ask permission to
   install apps from that browser/file manager.

IMPORTANT
- The APK bundles the web app locally; no hosted website is required at launch.
- Google Fonts are no longer fetched online; Android system fonts are used as
  fallbacks. Japanese font appearance can vary slightly by device.
- LocalStorage-based vocabulary, Dokkai, Question Studio, and SRS data are
  stored per installation/device. They do not automatically sync between users.
- This workflow creates a debug APK for testing and sharing. A release APK
  intended for wider distribution should later be signed with a persistent
  private keystore. Keep that keystore and passwords private and backed up.
- Before sharing widely, test the APK offline, Excel import/export, file picker,
  JSON import/export, SRS persistence, and Dokkai/Question Studio persistence.
- The app ID is com.nihongozero.app. Do not change it for future updates.
