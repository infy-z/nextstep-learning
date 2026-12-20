# base.apk Reverse Engineering → NextStep Learning Implementation Plan

Date analyzed: 2026-12-21 (Asia/Kolkata)  
Input: `~/uploads/041bd97a-4fc6-4c6f-9900-ba6a4af08ad5/base.apk`  
Home data: `~/workspace/apk-analysis/assets/json/HomeList.json`  
SHA-256: `58539b836a6eaea763c0ac2b6bfae77a7e87b1a17cb0d33a57f92c8cff540f1c`

## 0. Executive verdict

This is a native Android/Kotlin education app, not a WebView wrapper and not React Native/Flutter. Its core product pattern is:

**Splash → optional/required login/profile preference → Home dashboard → category sections → sub-category tiles/tabs → class tabs → subject list → chapter/content list → PDF/WebView/MCQ/video viewer**, with bottom navigation (**Updates, Home, Test Series, Profile** in the main menu), a navigation drawer, search, bookmarks/downloads/history, notifications, premium/payment, ads, Firebase auth/messaging/analytics/remote config, and several bundled feature modules (login, MCQ/mock tests, PDF viewer, YouTube player, rank predictor, paid tests).

For NextStep, copy the **information architecture and interaction pattern**, not the third-party branding/assets/endpoints. The manifest identifies the APK as **“Ncert Books & Solutions”**, package `fastresult.ncertbooks.solutions`, versionName `0.3`, versionCode `3`, minSdk `25`, targetSdk `36`, launcher `letest.ncertbooks.SplashActivity`. That identity conflicts with the conversation claim that it is Md's own app; before reusing any icon/image/text/code asset, ownership/licence must be verified. The safe implementation is a clean-room NextStep UI using Md's logo/colors/fonts and Md-approved content links/PDFs.

Important user requirements from context to preserve:

- Signed-out: only login page, reference-style design, nothing else.
- After login: banner, “Choose your class”, beautiful class tiles, dashboard; bottom nav Home / Progress / Fees / Dashboard was requested in NextStep screenshot discussion, while APK nav is Updates / Home / Test Series / Profile. Decide one nav model; recommended NextStep nav below merges both.
- Do **not** dump all content after login. Student selects class tile first; then show that class's categories/sub-categories/subjects/content.
- Do not skip CUET/UPSC/JEE/NEET/Olympiad etc.; show them as categories after/with class selection, classified so students are not confused.
- Direct PDF links only where possible: click title → PDF opens directly. Later replace external links with Md's uploaded PDFs in Supabase Storage.
- In-app PDF viewer: no download button/toolbar, watermark; web cannot truly block screenshots. Android app later can use `FLAG_SECURE`.
- Current NextStep colors/fonts: dark indigo/violet/cream, Fraunces headings + Inter body. APK itself is light Material/Roboto with indigo primary; adapt structure to NextStep theme, not APK light theme.
- Every update: push + versioned GitHub release + changelog, old releases kept.

---

## 1. Method and confidence

Tools used:

- ZIP/APK entry inventory with Python `zipfile`.
- `HomeList.json` parsed directly.
- DEX string tables parsed from `classes.dex`, `classes2.dex`, `classes3.dex` (133,822 string entries, 110,360 unique) for class/package/feature evidence. Secrets, ad IDs, API keys, private endpoints and payment identifiers were intentionally not copied into this report.
- Androguard installed under `/tmp/apktools` to decode binary `AndroidManifest.xml`, `resources.arsc`, selected binary layout/menu XML, named colors/dimens/strings.
- FontTools to identify `assets/rr.ttf`.

Confidence:

- **High**: package/version/SDK, entry counts, assets, HomeList categories/sub-categories, activity names, layout/menu names, named colors/dimens/strings, font identity.
- **Medium**: exact screen order and which layouts are actually reachable in current build; inferred from activity/layout/menu names and HomeList routing fields.
- **Low/not verified**: live API contracts, server response schemas beyond HomeList, exact visual pixel layout, premium rules, ad placement frequency, whether every bundled module is enabled by remote config. Do not call the APK's backend from NextStep.

---

## 2. APK inventory

APK size: about 29 MB. ZIP entries: **2,569**. Uncompressed total: **33,793,394 bytes**.

| Area | Count / size | Notes |
|---|---:|---|
| `res/` | 2,412 entries | Most of APK is compiled Android resources. |
| `res/layout/` | 663 XML | Includes AndroidX/Material/Firebase/ads library layouts; about 168 app-like activity/fragment/item/dialog layouts by name. |
| `res/drawable/` + density variants | 1,291 entries | 565 PNG total in APK, 740 XML drawables. Many are library icons; app icons are category/subject/book/test/PDF icons. |
| `res/color/` | 269 entries incl. variants | Material selectors plus app colors. |
| `res/menu/` | 41 XML | Drawer, bottom nav, PDF viewer, MCQ, search, share, paid test menus. |
| `res/anim/` + animator/interpolator | 45 + 41 + 18 | Mostly Material/library motion; app uses standard transitions/bottom sheet/snackbar. |
| `res/raw/` | 9 | Lottie JSON/GIF success/waiting/message/progress/winner, YouTube player HTML. |
| `res/mipmap-*` | 15 | Launcher/round/foreground icons, mdpi→xxxhdpi. |
| `assets/` | 7 | See below. |
| DEX | 3 app DEX + 1 ads DEX | `classes.dex` 8,464,060 B; `classes2.dex` 7,974,492 B; `classes3.dex` 6,116,268 B; `assets/audience_network.dex` 5,017,908 B. |
| `resources.arsc` | 1,065,980 B | Compiled strings/colors/dimens/styles/IDs. |
| `AndroidManifest.xml` | 68,692 B binary XML | 143 activities declared including library activities. |

### Assets

| Asset | Size | Meaning |
|---|---:|---|
| `assets/json/HomeList.json` | 27,461 B | Bundled home category/sub-category catalogue. This is the key IA source. |
| `assets/rr.ttf` | 145,348 B | Roboto Regular 2013, Apache-2.0. |
| `assets/gif_tick_success.json` | 13,646 B | Lottie success animation. |
| `assets/audience_network.dex` | 5,017,908 B | Facebook Audience Network ads code. Do not reuse. |
| `assets/PublicSuffixDatabase.list` | 132,737 B | URL/public-suffix handling, likely browser/ads. |
| `assets/dexopt/baseline.prof/.profm` | 7,288 / 788 B | Baseline profile for startup performance. |

No bundled PDFs, books, notes, chapter content, SQLite database, or large image catalogue were found. Content is overwhelmingly server-driven. The APK is a shell/catalogue + viewers/tests; content publishing is backend/API driven.

### Permissions / platform

Declared permissions include Internet, network state, notifications, wake lock, foreground service, read/write external storage (legacy), biometric/fingerprint, ad ID/topics/attribution, install referrer, Play licence check, Firebase messaging receive. For NextStep web/PWA, only notifications/install are relevant; storage/biometric/ads permissions should not be copied.

### Bundled modules/libraries inferred

- AndroidX AppCompat, Material Components, ConstraintLayout, CoordinatorLayout, CardView, RecyclerView/ViewPager/Tabs, DrawerLayout/NavigationView, BottomNavigation.
- Kotlin + coroutines; Room/DataStore/Lifecycle/ViewModel present in metadata.
- Firebase Auth/UI, Firestore/Analytics/Messaging/Remote Config/Crashlytics indicators; Google Sign-In/Credential Manager.
- Google Mobile Ads + Facebook Audience Network; OneSignal strings; Picasso image loading; Lottie animations.
- PDF viewer module (`com.pdfviewer.*`), MCQ/mock module (`com.mcq.*`, `gk.mokerlib.paid.*`), login/profile module (`com.login.*`), payment/premium module (`com.payment.*`, Instamojo strings), YouTube player module (`com.ytplayer.*`), rank predictor (`com.rankpredictor.*`), image cropper, browser/WebView helper.
- Play in-app update/review/licence components.

NextStep equivalent: Supabase Auth/DB/Storage + Cloudflare Pages + vanilla JS/PWA today; no ads/payment/Firebase unless Md explicitly chooses later.

---

## 3. Home catalogue: categories and sub-categories

`HomeList.json` contains **8 categories, 91 sub-categories**. Every category has `rank`, `title`, `have_more_button`, `sub_category[]`. Every sub-category has `id`, `title`, `imageResource`, `imageUrl` (empty in bundled file), `host`, `type`, `isSubCat`, `seeAnswer`, `isTabsDisplay`.

Routing fields:

- `host`: `gk_main_host` for 70 items; `translater_host` for 21 items. This implies at least two backend/content services. NextStep should replace with one Supabase query + `category/subcategory/type` fields.
- `type`: `0` ×57 (standard content/category), `1005` ×12 (advanced reference solutions), `39` ×10 (MCQ/test/subject test), `15` ×6 (scholarship/olympiad), `1041` ×2 (CBSE MCQ PDF/case study), `7` ×2 (JEE/NEET mock), `50` ×1 (school kits/lab), `1007` ×1 (videos). Exact enum meanings are inferred; do not hard-code these numbers in NextStep. Use readable types.
- `isTabsDisplay=true`: next screen likely shows class/subject tabs (ViewPager + TabLayout) rather than a simple list.
- `have_more_button=true` for first four categories: home shows a horizontal/grid preview with “More” expanding to full sub-category list.

### Full catalogue

#### 1. NCERT Books & Solutions — More button

1. NCERT New Books (2020-21) — icon `ncert_books`, tabs
2. NCERT Solution — `ncert_solutions`, tabs
3. NCERT Old Books (2019-20) — `ncert_books`, tabs
4. NCERT Notes — `ncert_notes`, tabs
5. NCERT Exemplar Books — `ncert_exemplar_books`, tabs
6. NCERT Exemplar Solution — `ncert_exemplar_solution`
7. States UT Book — `ic_states_uts_book`
8. School Kits & Lab Manual — `ic_school_kits`, type 50
9. NCERT Old Books (2015-16) — `ncert_books`, tabs

NextStep adaptation: rename years to current session (2026-27) and keep only editions Md actually publishes. Add **Handwritten Notes** here or as its own section per Md's later instruction.

#### 2. Books & Solutions — More button

RD Sharma, HC Verma, RS Aggarwal, TS Grewal, DK Goel, TR Jain, Sandeep Garg, Michael Vaz, S.S. Krotov, KC Sinha, Selina, Frank, ML Aggarwal, Lakhmir Singh & Manjit Kaur, Evergreen Science, Xamidea, Oswaal, All In One, DC Pandey, Together With, I.E. Irodov, ICSE Jayanti Sengupta/Oxford, ICSE Allied, ICSE Goyal Brothers, ICSE Dorothy M. Noronha, Thomas & Finney, SL Loney, SB Mathur, P Bahadur, Narendra Awasthi, MS Chauhan, LA Sena, Integral Calculus Amit Agarwal, IA Maron, Hall & Knight, Cengage G Tewani, OP Tandon.

NextStep adaptation: show only reference books relevant to selected class/subject and only lawful solutions/notes links or Md-uploaded PDFs. Do not publish pirated scans of paid books. This category is huge; on home show 6-8 tiles + More, exactly like APK.

#### 3. CBSE — More button

Sample Paper; Previous Year Question Paper (tabs); Value Based Questions (tabs); CBSE Syllabus; Concept; New Revision Notes; Revision Notes; HOTS Question; LAB Manual; Marks Wise Question; Toppers Answer Sheets; Exam Paper Analysis; Concept Map; Chapterwise Test Paper; Vocational Book; MCQs Test PDF; Case Study.

NextStep adaptation: this is the main specialized section for Md's institute. After class selection, prioritize CBSE sub-categories for that class.

#### 4. ICSE-ISC — More button

Previous Year Paper; Sample Paper; Syllabus; Concept; Revision Notes; MCQ Test; Important Question.

#### 5. Must Study

Mock Test (tabs); Competitive Exam (tabs); Videos (tabs).

#### 6. Scholarship & Olympiad

NTSE; IMO; KVPY; NSO; Navodaya Vidyalaya; Sainik School (AISSEE).

#### 7. JEE

Physics; Chemistry; Maths; Previous Year Paper (tabs); Mock Test (sub-category); Important Info.

#### 8. NEET

Physics; Chemistry; Biology; Previous Year Paper (tabs); Mock Test; Important Info.

### Missing from HomeList but present elsewhere / requested by Md

- **CUET**: drawable `ic_cuet`, privacy/content strings indicate CUET modules in the wider product family. Add CUET category: Notes, Previous Year, Mock Test, Syllabus, Important Info.
- **UPSC**: not in HomeList; Md explicitly wants it shown as category. Add UPSC: Notes, Previous Year, Syllabus, Current Affairs, Mock Test.
- **Handwritten Notes**: Md wants a separate section. Add under NCERT/CBSE or top-level category after class selection.
- **Fees / Progress / Dashboard**: NextStep-specific, not APK home categories. Keep in bottom nav/profile/teacher dashboard.

Recommended NextStep category order after class selection:

1. NCERT Books & Solutions
2. CBSE
3. Handwritten Notes
4. Books & Solutions
5. Must Study
6. JEE
7. NEET
8. CUET
9. UPSC
10. Scholarship & Olympiad
11. ICSE-ISC

Reason: Md's core is CBSE Classes 6-12; competitive categories remain visible but do not bury school content. If Md wants exact APK order, use HomeList order and append CUET/UPSC/Handwritten.

---

## 4. Screen map

Activity/layout evidence, grouped by product area. Names are evidence, not a requirement to recreate every screen.

### Entry / auth / profile

- `SplashActivity`, `activity_splash.xml`, splash drawable.
- `MainActivity`, `activity_main.xml`: DrawerLayout + included content + NavigationView drawer.
- Login: `LoginActivity`, `LoginMobileActivity`, `LibLoginMobileVerifyActivity`, `LibLoginUserDataActivity`, `AnonymousAuthActivity`, FirebaseUI email/phone/Google activities; layouts `activity_signin`, `activity_login_user_data`, `lib_activity_login`, `lib_activity_login_mobile`, result-login containers.
- Profile/preferences: `ProfileActivity`, `UserProfileActivity`, `UserPreferenceActivity`, `activity_user_preferences`, fragments `fragment_user_profile`, `fragment_user_profile_editable`, `fragment_user_preferences`.
- Strings show profile completion, name/mobile/email/exam/class/state selection, OTP resend, terms/privacy acceptance, personalized recommendations/alerts.

NextStep: keep compulsory Gmail code login; first-login profile name/class/school; teacher same login page; profile tab edits name/class/school; class promotion only in profile/teacher tools, not a big home button (Md rejected “move to next class” on home).

### Home / discovery

- `HomeDashboard`, `activity_home_dashboard.xml`
- `fragment_ncert_home.xml`, `fragment_ncert_home2.xml`, `fragment_dynamic_home.xml`, `fragment_home.xml`, `fragment_ncert_home_slider.xml`
- `HomeSearchActivity`, `activity_home_search.xml`, search menus/layouts.
- `fragment_main_ncert_updates`, news categories/updates/quotes, `DailyUpdateFullDesActivity`, `NotificationActivity/List`.
- Home layout pattern decoded: ScrollView → vertical LinearLayout, grey background, section title, white CardView radius 2dp elevation 2dp, inside 3-column icon+label cells separated by 1dp dividers, repeated rows; then more cards/sections. Category item layout: white card, centered icon 60dp, label 18dp, padding 20dp horizontal / 40dp vertical, margin 5dp, radius 2dp.
- Slider: `item_home_slider`, image slider dimens 280×120dp; placeholder drawables.
- Search bar drawables and `layout_search`, `menu_search_home`.

NextStep home should be: greeting/banner card → Choose your class colorful tiles → Categories grid (icon+label cards, More) → Updates/notice → Continue/bookmarks/downloads → Daily MCQ. But per Md's latest flow, content list must not appear until class tile tapped. Categories can be visible, but tapping category should either require/select class first or filter by profile class.

### Category → sub-category → class → subject → content

- `activity_category.xml`: CoordinatorLayout, collapsing toolbar 120dp, toolbar 100dp, TabLayout pinned bottom of app bar, ViewPager, bottom ad/action container.
- `activity_classes.xml`: toolbar + TabLayout + ViewPager; background grey; bottom container.
- `ClassesActivity`, `ClassesDynamicActivity`, `SectionClassActivity`, `SectionClassDynamicActivity`, fragments `fragment_classes`, `fragment_classes_list`, layouts `list_classes`, `list_classes_board_deisgn`.
- `SubCatActivity`, `SubCategoryTreeActivity`, `activity_sub_cat.xml`, `fragment_sub_cat_list.xml`, `item_grid_cat.xml`, `item_select_cat.xml`.
- `SubjectsActivity`, `NewSubjectsActivity`, `SubjectWiseDataActivity`, `SubjectDymaicallyWiseDataActivity`, `activity_subjects.xml`, `activity_new_subjects.xml`, `activity_subject_cat.xml`, `item_subject_cat.xml`.
- `BooksActivity`, `activity_books.xml`, `activity_books_holder.xml`, `activity_book.xml`.
- `ContentActivity`, `activity_content.xml`, `activity_content_advance.xml`: NestedScrollView, title 17sp bold, optional image, up to five full-width primary-color action cards (20sp bold white text, radius 2dp, side margins 20dp), WebView below, bottom container.
- `BrowserActivity` variants, `activity_browser.xml`, result browser.
- `AllBoardsActivity`, `ResultListActivity`, board result fragments/layouts.

Inferred flow:

```text
Home category section
  -> More / sub-category tile
    -> Category screen with tabs (class or subject tabs) + ViewPager pages
      -> Class list/grid (if tabs are subjects) OR subject list (if tabs are classes)
        -> Subject-wise data list (chapters/books/papers)
          -> Content detail (title/image/action cards/WebView)
            -> PDF viewer / download / browser / MCQ / video
```

NextStep flow should be simpler and classified:

```text
Login
  -> Home (banner + Choose your class + Categories + Updates)
    -> Tap class tile (6-12)
      -> Class hub: category chips/sections for that class only
        -> Tap category (NCERT/CBSE/Handwritten/JEE/NEET/CUET/UPSC...)
          -> Sub-category tiles (Books/Solutions/Notes/Sample/PYQ/Mock...)
            -> Subject accordion (Maths/Science/Physics...)
              -> Chapter/resource rows (direct PDF title, type chip, bookmark/progress)
                -> In-app PDF viewer / MCQ / video
```

State must be deep-linkable in web: `#/class/10/category/cbse/sub/sample-paper/subject/mathematics`. Back button must return one level, not dump user home. Breadcrumb: Class 10 › CBSE › Sample Paper › Mathematics.

### PDF / downloads / bookmarks / history

- `PDFViewerActivity`, `PDFBookmarkActivity`, `PDFFileDownloadActivity`, `PDFDownloadActivity`, `AndroidDownloadFileByProgressBarActivity`.
- Menus: `pdf_viewer_menu`, theme1/theme2 variants; icons for bookmark, index, print, share, screenshot, font, fullscreen, day/night.
- Strings: PDF Books, Downloaded Books, Bookmark Page, Index, Full Screen, Font customize, Change Mode, Basic/Advanced PDF Viewer, pages/views/bookmarked tags, saved in Document Folder.
- History/bookmarks: `HistoryActivity`, `item_history`, bookmark lists for PDF/MCQ/articles/questions, profile menu downloaded books/PDF bookmarks/question bookmarks.

NextStep: PDF viewer fullscreen, close, page indicator if possible, bookmark, progress/resume, watermark with student email, no download/print/share buttons for Md-uploaded PDFs. External direct NCERT PDFs may still be downloadable by browser if opened directly; to enforce read-only, proxy/host through Supabase signed URLs + viewer. Screenshot blocking only in native Android wrapper.

### MCQ / mock tests / leaderboard

- Activities: `MCQActivity`, `NcertMcqActivity`, `MCQSubjectActivity`, `MCQTestListActivity`, select category/intermediate/play options/speed test, instruction, test, result, performance, leaderboard, bookmarks, rough editor, bug report.
- Paid mock module: exam selection/detail, package, paid home/MCQ/result/section result, solution, help/support, language setting, leaderboard, profile.
- Layouts/menus for question pager, options, timer, pause/resume, marked for review, attempted/unattempted, score/rank/accuracy, explanation dialog, share.
- Strings: attempts, pause/submit confirmations, average/highest/lowest percentage, reform effect, top tests, performance summary.

NextStep: Daily Practice is only 5 static questions today. Roadmap: class/subject/chapter MCQ sets from DB, one question at a time, timer optional, instant explanation, score, attempts history, leaderboard per class, weekly test notification/banner. Keep answers server-side or at least not trivially in page source for serious tests.

### Videos / updates / notifications

- YouTube playlist/channel/single/sliding/webview activities; video list fragment; bookmark/favourite/like icons; `ayp_youtube_player.html`.
- Updates/news/quotes/daily update detail; notification list; Firebase messaging + OneSignal strings; notification permission dialog.
- Bottom nav first item is Updates, suggesting updates are a primary retention surface.

NextStep: Updates tab = teacher notices/banner, new content, weekly MCQ, fee reminder, exam countdown. Videos later via YouTube embeds per class/subject/chapter; do not scrape/rehost.

### Premium / payment / ads

- `GetPremiumActivity`, `GetPremium2Activity`, subscription/start payment/premium list, payment cards/plans/status/expiry, prime users/dialogs, crown/boost icons.
- Ads: AdMob + Audience Network, native/banner/interstitial/app-open, rewarded video for mock test strings.
- Rank predictor: exam list/form/JEE result.

NextStep: skip ads/premium/payment/rank predictor unless Md asks. Fees are institute fees, not app subscription; keep teacher-only fee dashboard + student reminder.

### Settings / support / misc

- Settings, language setting, day/night mode, font customize, bug report, help/support, share/rate/update app, privacy policy, delete account, rough editor.
- Board result screens and state/board result login flow are a separate product surface; not needed for NextStep except maybe “Results” update links.

---

## 5. Navigation model

### Bottom navigation

Decoded `res/menu/app_navigation.xml`:

1. Updates (`title_updates`, `ic_update`)
2. Home (`title_home`, `ic_home`)
3. Test Series (literal, `ic_test_series`)
4. Result (`title_user`, hidden in this variant)
5. Profile (literal, `ic_profile`)

Hindi variant: Updates, Home, MCQ, Test Series.

Drawer menu and profile menu include bookmarks, downloaded books, notifications, settings, share, rate, updates, help, premium, language, day/night, etc. by layout/drawable evidence.

### Recommended NextStep navigation

Mobile bottom nav (5 max):

1. **Home** — banner, class tiles, categories, updates preview
2. **Books** — selected class content/categories (or class picker if none selected)
3. **Tests** — Daily/weekly MCQ, mock, leaderboard
4. **Progress** — chapter ticks, streak, attempts, bookmarks/downloads
5. **Profile** — student profile, fees reminder, settings, sign out; teacher sees Dashboard entry

Teacher: replace Progress or add top-right Dashboard button; teacher dashboard must include publish content, banner/notices, students, fees, content management. Md previously asked Home/Progress/Fees/Dashboard; if he insists, use Home / Books / Progress / Fees / Dashboard and put Tests inside Home/Books. Do not use non-clickable labels; every nav item must route.

Desktop: left sidebar with logo, Home, Books, Categories, Tests, Progress, Fees, Dashboard/Profile; top bar search + class selector + profile. Content max-width about 1120-1200px; category grid 4 columns, class tiles 4-7 columns depending width.

---

## 6. Design tokens extracted

### APK native theme

- Font: Roboto Regular bundled; system Roboto likely for other weights. NextStep should keep Fraunces + Inter per Md, not Roboto, except maybe PDF/content body.
- Primary: `colorPrimary #585AD3` (indigo/violet), `colorPrimaryDark #494BB0`.
- Accent: `colorAccent #FF4081` pink; self-study accent `#584DFF`.
- Toolbar/status variants: primary status `#2A3A8A`, middle `#2D6CA1`, dark status `#31A4BB` in some modules; MCQ GK primary `#172A88`, dark `#0E1E6E`, accent cyan `#01C5DD`.
- Backgrounds: app window `#E6E8E8`, home grey `#EFF0F2`, card white `#FFFFFF`, search bar `#F9F9F9`, article header `#F7F9FC`.
- Text: dark `#292929`, grey `#686767`, lite `#AAAAAA`, bottom nav inactive `#9AA0AE`.
- Category pastel backgrounds `color1`-`color7`: `#FBF3FF`, `#EDFDFF`, `#FFF2F6`, `#FFFDED`, `#FFF0F0`, `#E7EFFF`, `#F5FFE8`.
- Category text colors: `#A573FF`, `#0FB5D5`, `#FF558B`, `#E8B400`, `#D04D4D`, `#515FCA`, `#80B63A`.
- Success/correct: `#00BA90` / `#08BD80`; wrong/red: `#EB5757` / `#E95B5B`; warning/yellow: `#FFAD3B`; info blue: `#2D81F7`.
- PDF background: `#E1DBCB`, dark PDF background `#B1A485`; bookmark theme tints mint/pink/cyan.
- MCQ dark background: `#242B3E` in one module; leaderboard/result surfaces light blue/grey.
- Card radius: app/PDF/MCQ cards `8dp` in dimens, but decoded home/category cards use `2dp`; dialog radius `12dp`. Elevation: home/category `2dp`, MCQ/PDF `8dp`, app card elevation `0dp` in one token.
- Spacing: home margin `5dp`, normal padding `10dp`, activity horizontal/vertical margin `16dp`, MCQ margin `10dp`, top fragment margin `8dp`.
- Icon sizes: home icon `50dp`, home item icon `60dp`, article item icon `60dp`, result small icon `25dp`.
- Slider: `280×120dp`.
- Text: tab text `10sp`, navigation active `14sp`, inactive `12sp`, button `18sp`, content title `17sp` bold, content action `20sp` bold, category label `18dp` (should be sp), view count `13sp`.
- Span count home: `3` columns. This matches decoded 3-column home cells.
- Animations: standard fade/slide, bottom sheet, snackbar; Lottie success/waiting/message/progress/winner. Motion is functional, not editorial.

### NextStep token translation

Keep Md's current scheme; borrow APK classification, not light grey look.

```css
:root{
  --bg:#0d0a1f; --surface:#1b1638; --surface-2:#262040; --surface-3:#342a63;
  --text:#f7ecd7; --muted:#c9bfe8; --faint:#9aa0ae;
  --primary:#7b4dff; --primary-2:#585ad3; --primary-dark:#2b1a8f;
  --accent:#ff558b; --success:#08bd80; --warning:#ffad3b; --danger:#eb5757; --info:#2d81f7;
  --radius-card:18px; --radius-tile:20px; --radius-chip:999px;
  --space-1:4px; --space-2:8px; --space-3:12px; --space-4:16px; --space-5:24px; --space-6:32px;
  --shadow:0 18px 40px rgba(0,0,0,.28);
}
```

Class tile colors already in NextStep: 6 `#ff6b5e`, 7 `#ffa51f`, 8 `#00b8a9`, 9 `#4f7cff`, 10 `#9b5de5`, 11 `#f15bb5`, 12 `#2b2a8f`. Keep them; they match the prototype Md liked. Category tiles should be dark surface with colored icon chip using APK category text colors, not pastel full cards, to stay in dark theme.

Typography: Fraunces for H1/H2/editorial italic accent; Inter for UI/body/buttons. Minimum body 15-16px, tile label 16-18px semibold, meta 13px, nav label 11-12px. Tap targets minimum 44px; APK category tile is large and should stay large.

Layout rules:

- Mobile: page padding 16px; class grid 2 columns under 640px (NextStep current) or 3 compact columns if tiles shrink; category grid 2 columns; subject accordion full width; bottom nav fixed with safe-area padding.
- Tablet: class grid 4, category grid 3.
- Desktop: sidebar 260px; class grid 4-7; category grid 4; content list two-column cards or table-like rows; PDF viewer modal/fullscreen.
- One clean stylesheet. Remove stacked patch `<style>` blocks and `!important` wars identified in QA/UI reports.

---

## 7. Content/data model mapping

### APK model inferred

```text
HomeCategory(rank,title,have_more_button)
  -> SubCategory(id,title,imageResource,imageUrl,host,type,isSubCat,seeAnswer,isTabsDisplay)
    -> server list by id/host/type
      -> tabs (class/subject/board/exam)
        -> items (book/chapter/paper/test/video/article)
          -> detail/actions (PDF/download/bookmark/share/attempt/watch)
```

IDs are server catalogue IDs. `imageResource` maps to bundled drawable by name; `imageUrl` allows remote override. This is a good pattern: local icon fallback + remote image.

### NextStep current model

Current Supabase `resources`: `id, class, subject, chapter, type, title, url, created_at`; types `book, notes, extra_notes, test, extra_paper, previous_test, video`. Profiles: name/email/class/role (+ school added live but schema drift noted in QA). Progress/fees/notices exist.

Gap: no `category`, `subcategory`, `board/exam`, `icon`, `sort_order`, `is_direct_pdf`, `storage_path`, `visibility`, `session/year`, `language`, `pages`, `views`, `bookmark` table, `attempts` table. Current UI groups only by subject accordion after class click; categories/subcats are hard-coded and not wired to resources.

### Recommended schema additions

Add columns/tables without breaking existing 1,011 rows:

```sql
alter table public.resources add column if not exists category text;
alter table public.resources add column if not exists subcategory text;
alter table public.resources add column if not exists board text; -- CBSE/ICSE/JEE/NEET/CUET/UPSC/Olympiad
alter table public.resources add column if not exists exam text;
alter table public.resources add column if not exists icon text;
alter table public.resources add column if not exists sort_order int default 0;
alter table public.resources add column if not exists session text;
alter table public.resources add column if not exists language text default 'English';
alter table public.resources add column if not exists storage_path text;
alter table public.resources add column if not exists is_direct_pdf boolean default false;
alter table public.resources add column if not exists is_published boolean default true;
alter table public.resources add column if not exists pages int;
alter table public.resources add view_count bigint default 0;
```

Expand type check to include: `book, notes, handwritten, extra_notes, solution, test, extra_paper, previous_test, syllabus, concept, revision, hots, case_study, video, mock, important_info`.

New tables:

- `categories(id slug pk, title, icon, sort_order, is_active)`
- `subcategories(id slug pk, category_id fk, title, icon, sort_order, content_type, is_active)`
- `bookmarks(student_id, resource_id, created_at, pk(student_id,resource_id))`
- `resource_progress(student_id, resource_id, last_page, completed, updated_at)` or extend existing progress.
- `mcq_sets(id, class, subject, chapter, category, title, duration_sec, is_published)`
- `mcq_questions(id, set_id, question, options jsonb, correct_index, explanation, sort_order)` with RLS hiding correct answers until submit if serious.
- `mcq_attempts(id, student_id, set_id, score, total, answers jsonb, started_at, submitted_at)`
- `downloads` only if Md allows download; otherwise omit.
- `updates/notices` already exists; add `audience_class`, `category`, `cta_url`, `is_pinned`.

RLS: authenticated read published resources/categories; teacher write; students own bookmarks/progress/attempts; teacher reads attempts/progress/fees; fees teacher-only or student-own if student fee view is added with student_id.

Storage: private bucket `nextstep-pdfs`; teacher upload; students get short-lived signed URLs only through viewer flow. Public bucket would make PDFs directly downloadable/shareable. For external NCERT direct PDFs, store URL and mark `is_direct_pdf=true`.

### Seeding/migration plan

1. Seed categories/subcategories from HomeList + CUET/UPSC/Handwritten, with NextStep slugs and sort order.
2. Backfill existing resources:
   - NCERT direct chapter PDFs → category `ncert`, subcategory `ncert-new-books`, type `book`, board `CBSE`.
   - Collegedunia notes → category `ncert` or `cbse`, subcategory `notes`, type `notes`; handwritten → type `handwritten`, subcategory `handwritten-notes`.
   - Sample papers → category `cbse`, subcategory `sample-paper`, type `extra_paper`.
   - Previous year → subcategory `previous-year`, type `previous_test`.
   - Solutions → category `books-solutions`, subcategory by book name, type `solution`.
3. Dedupe by `(class, category, subcategory, subject, title, url)`; remove `http://` dead links or upgrade to https only if verified.
4. Spot-check direct PDF chapter counts; rationalisation can renumber chapters. Do not bulk-trust generated PDF URLs without sampling each book code.
5. When Md uploads his PDFs, create new resource rows with `storage_path`, publish, verify in viewer, then unpublish/delete external rows for same class/subject/chapter. Keep a rollback export.

---

## 8. Implementation plan for NextStep web app

Current app is one `index.html` on Cloudflare Pages + Supabase. It already has login, profile, class tiles, categories hard-coded, subject accordion, teacher publish, MCQ static, PDF viewer iframe, bottom nav. The rebuild should be incremental releases, each verified live before claiming done.

### Phase 0 — Clean foundation (v0.4.x)

- Replace stacked style patches with one token stylesheet; remove duplicate `installApp`; fix signed-out chrome flash properly with auth state class, no `setInterval` hack.
- Router state: `view`, `selectedClass`, `selectedCategory`, `selectedSubcategory`, `selectedSubject`; sync to URL hash; back button works.
- Bottom nav routes actually switch views; desktop sidebar.
- Remove “move to next class” card from home; keep promotion in Profile/Teacher.
- Teacher/no-class: teacher can preview any class; student with profile class sees that tile highlighted but still taps to open content.
- Fix schema drift: add `school` to schema.sql and grants; add category/subcategory columns/tables.
- Verification: signed-out screenshot, student login, teacher login, mobile 390px, desktop 1280px, scroll, nav clicks, class tile click, PDF open/close, sign out.

### Phase 1 — APK-classified browsing (v0.5.0)

- Home: banner/notice, Choose your class tiles, Categories grid with icon chips + More, Updates preview, Continue/Bookmarks, Daily MCQ card.
- Class hub: header “Class 10”, category sections filtered to class; each category shows sub-category tiles horizontally/grid with counts.
- Category screen: sub-category tiles; tabs for class/subject where useful, mirroring APK `isTabsDisplay`.
- Sub-category screen: subject accordion; resource rows with type chip, chapter, direct PDF icon, bookmark, progress tick.
- Search: global search by title/subject/chapter/category; recent searches; empty state.
- Content counts from Supabase; hide empty subcategories for a class or show “Coming soon” only if Md wants.
- CUET/UPSC/JEE/NEET/Olympiad visible as categories; for Classes 6-10 show foundation/olympiad first, JEE/NEET/CUET/UPSC still accessible but labelled “Future/Competitive” if needed. Md said do not skip; do not hide.

### Phase 2 — PDF viewer + Md uploads (v0.5.x)

- Private Supabase Storage bucket; teacher upload UI with class/category/subcategory/subject/chapter/title; progress bar; publish toggle.
- Viewer: fullscreen, close, title, bookmark, mark complete, resume page, watermark student email, no download/print/share controls, right-click deterrent only.
- Signed URL expiry short; refresh on reopen. External direct PDFs open in viewer when CORS/embedding allows; otherwise open direct PDF in new tab and label external.
- Replace external links batch by batch after Md PDFs verified; keep release notes listing replaced sections.

### Phase 3 — Tests/progress/updates (v0.6.0)

- MCQ sets by class/subject/chapter/category; one-question flow, explanation, score, attempts, leaderboard, weekly test.
- Progress: chapter completion, streak, bookmarks, recent, continue reading.
- Updates: notices by class/category, new content feed, fee reminders, exam countdown.
- Fees: teacher dashboard Adil/Samar/Asif etc. only with amounts Md provides; student sees own reminder if linked.
- Notifications: PWA push later; banner/updates first.

### Phase 4 — Polish/release discipline

- Accessibility: labels, focus states, 44px targets, aria-live for login/MCQ, reduced motion, contrast check.
- Performance: remove base64 logo weight if possible, lazy-load category icons, cache static shell in service worker, paginate resources (do not fetch 1,011 rows at once for a class if avoidable; query by class/category/subcategory).
- Security headers on Cloudflare (`_headers` CSP/HSTS etc.), pin Supabase JS version, RLS test with student/teacher accounts.
- Every release: changelog entry, GitHub release, old releases kept, live verification evidence in chat.

### Acceptance checklist

- Signed-out shows only login/intro, no header/banner/nav/content.
- After login, no content dump; class tiles + categories only.
- Tap Class 10 → only Class 10 categories/subcats/subjects/resources.
- Tap CBSE → Sample/PYQ/Syllabus/Revision/HOTS etc.; tap NCERT → Books/Solutions/Notes/Exemplar/Handwritten.
- JEE/NEET/CUET/UPSC/Olympiad categories visible and classified.
- Direct PDF row click opens PDF/viewer directly; title is human-readable, not raw URL.
- Bottom nav/sidebar every item clickable and routed; Profile/Dashboard/sign-out reachable.
- Teacher can publish banner/content and see it as student; student cannot see teacher dashboard or other students' fees/progress.
- Mobile and desktop screenshots verified before reporting done.

---

## 9. What not to copy

- Do not reuse APK package name, app name, launcher icon, splash, category PNG icons, Lottie/GIF assets, strings, backend hosts/IDs, ad IDs, Firebase config, payment links, or content catalogue IDs unless ownership/licence is proven.
- Do not call `gk_main_host`/`translater_host` backends or scrape their content. NextStep content must be Md-approved: official NCERT/CBSE direct PDFs, lawful notes/solutions links, and Md-uploaded PDFs.
- Do not copy ads, premium/payment, rank predictor, board-result login, or legacy storage permissions.
- Do not claim screenshot blocking on web. Only native Android `FLAG_SECURE` can block screenshots/recents preview, and even then a second phone camera cannot be stopped.

## 10. Bottom line for parent agent

Tell Md: APK analyzed; it is a category/sub-category/class/subject/PDF-MCQ-video shell with 8 home categories and 91 sub-categories, bottom nav Updates/Home/Test Series/Profile, drawer/search/bookmarks/downloads/PDF viewer/MCQ/leaderboard/notifications. NextStep will implement that classified flow in Md's dark Fraunces/Inter theme: login only signed-out → class tiles → categories incl. JEE/NEET/CUET/UPSC/Olympiad → sub-categories → subject accordion → direct PDF viewer. Content remains Md-approved/Supabase, not APK backend/assets.
