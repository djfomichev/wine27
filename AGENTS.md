# Wine27: publication rules

This repository is the live public GitHub Pages site for Белый мыс2027. Publish edits to main after checking them. Do not delete events, descriptions, partners, or dates without an explicit user decision. Conference is transferred to2028 and must not return to2027.

Preserve stable event IDs and the local scenario storage key. Design uses ALS Hauss Next fonts and the brand palette. The default year view shows12months, large events and regular programs in plain language. Do not bring back the rejected matrix of conditional program lines or a fabricated overall workload score. Keep the staffing calculator collapsed by default.

Before every published content or design change run:

    python3 scripts/build-public.py
    python3 scripts/stamp-version.py
    node --check app.js
    node --check load.js
    node --check expert.js
    node --check expert-data.js
    node --check plan.js
    node --check planning-data.js
    node --check auto-update.js
    node --check program-guide.js
    node --check public-view.js
    node scripts/check-calendar.cjs
    node scripts/check-editions.cjs

Commit index.html and site-version.json from this run together with changed assets. The stamp is derived from asset contents; rerunning without changes preserves the release ID. Pages deploys main automatically. Verify the public site-version.json matches the release ID before reporting a version live.

Open pages poll every15seconds, wait for matching published HTML, retain view/month/filter/scroll, and preserve local calculations. Do not reload while a field is being edited. On local storage failure, ask the viewer to export the scenario rather than automatically reload and lose it. The first upgrade from a version without auto-update requires1manual refresh.

The working planning layer is private-work/planning-data.js. Preserve source dates in private-work/data.js; new proposed days, recurring rhythms, shared preparation and conditional projects must keep their statuses. The calendar includes embedded programs and dated residency slots, but the staffing model must not add a second shared production for them. Unknown opening dates stay unknown; readiness deadlines are separate.

Screen copy must use one heading per section. Do not repeat a navigation title in a large banner above the same heading. Descriptions should name the program, participants, location and material dependencies; omit generic benefits and introductory instructions. Put production details and source notes in disclosures. Preserve partners, dates and conditions when shortening copy.

Event scale is explicit in data.js. Big city weekends, festivals, major exhibitions and annual city celebrations must stay visible on the year map and in the dated calendar. In particular, craft is the large «Город мастеров» weekend, and exhibition titles are «Выставка современного искусства». Audit all months when changing scale. A large program nested in a season can be visually prominent without adding another shared production; keep displayTier separate from loadEventType for that case.

Month themes are the unifying context of the program. Keep them prominent above events in both year densities and the phone layout; make the existing detailed theme accessible from the banner. Do not hide themes in compact mode or duplicate them lower on the same month page. «Город мастеров» is positioned as a large weekend for men, with existing dates and scope preserved.

Use HURMA in every language and grammatical position. The change log is internal and has no site button or modal. Current working proposals redistribute «Резонанс» to 24–25 July and Голицынские дни to 2–3 October; previous dates are retained as provenance. There is exactly 1 large Central Bar party with Moscow artists in July and 1 in August (proposed 17 July / 14 August). «Винный Оскар» is a visually prominent grand finale inside Wine Week, not an additional shared production.

Calendar decisions from the latest user review: no special program on 9–10 January; keep the 20 February opening and May 1–10; remove partner-feb; May 9 is a separate quiet city celebration within May; retain June 14 daytime programming; Night of the Black Sea is October 30; November exhibition and Cinematica may run in parallel; the next New Year cycle ends January 8, 2028. Remaining professional questions are labelled «На согласовании». Preserve legal holiday dates separately from event choices.

Jazz residency scheduling: July and August use days free of major events, prioritising weekends with extra Tuesday–Friday evenings. No Mondays. Preserve club participation inside Resonance separately from standalone residencies. Weekday jazz must not displace Rotonda dance evenings; proposed dates do not confirm club bookings.

Published copy is a clean management document: describe the current program, dates, participants and material conditions only. Do not show editorial history (moved, retained from v10, removed, previous version, or references to chat decisions). Keep provenance in metadata and preserve genuine approval/booking statuses.

## Two editions and private access

The root site is an event calendar for the internal team: all events, residences, recurring formats and city rituals are included as the full planning scenario. Unfixed dates are labelled preliminary. Do not show the project catalogue, expert portfolio, operational questions, creation processes, source history or staffing calculations. Preserve every program item in the source; visibility rules do not mean cancellation.

/work/ is encrypted with a random 256-bit owner access key. Publish only work/index.html, work/lock.js, work/lock.css, work/payload.json and work/site-version.json there. Never publish plaintext working data, the key, private-work/ or a personal access URL. The public GitHub history predates this protection and is not made confidential retroactively.

Canonical sources are locally in private-work/data.js, private-work/expert-data.js, private-work/planning-data.js and private-work/index.html. They are persisted inside the encrypted payload. If missing, restore with scripts/unlock-work.py --key-file PATH. The key is held privately by the owner; it must never be printed in logs or committed. Do not overwrite or discard an existing key.

Build sequence: scripts/build-public.py, scripts/stamp-version.py, scripts/protect-work.py --key-file PATH, syntax checks, scripts/check-calendar.cjs, scripts/check-editions.cjs and scripts/check-protection.cjs PATH. Root data files are generated from private sources; update clean editorial overrides when program facts change.

Stamp and publish both pages and version files, encrypted payload and shared UI assets together. After deployment verify both editions and confirm work/data.js, work/planning-data.js and work/expert-data.js return 404. The presentation auto-update must never write the working staffing scenario.

Presentation weather copy: do not render seasonal operating instructions, indoor/outdoor fallback descriptions, weather thresholds or start-time rationale on the main team calendar. Keep weather planning in the encrypted working edition. Preserve concrete event venues, times and public holiday dates.

Team calendar header: omit the entire utility topbar, including the logo row, print/fullscreen/info buttons and visible auto-update status. The «Пульс города 2027» heading links to the initial year map, clears navigation filters/search and scrolls to the top. Automatic updates must continue without the status element. Keep working-edition controls and the existing private access intact.

Separate project conversations: the user requires a visible new chat that they can open and continue. An internal sub-agent does not create that chat; never describe it as a completed new-chat request. State a missing chat-creation capability plainly.

Team navigation has exactly 2 modes: «Год» (load) and «Месяц» (month). Year-map month headings and month selectors open the daily calendar directly. Resolve old public #year links to the year map and #load-month-N links to the corresponding daily month, including auto-update state. Preserve all events, dates, regular formats and rituals. Working-edition navigation and staffing details remain separate.

## Continuity before changes

The user requires every continuation to begin with an analysis of the work already completed. Before editing, inspect the latest user decisions, applicable source records, the current published revision and the relevant saved checkpoint. Preserve existing accepted work. Record the source and status of disputed content; a historical proposal or a prior assistant answer is not evidence of approval. Later direct user corrections take precedence. After changes, record what changed, why, where it was saved and what was actually verified live.

## Names page

/names/ is a separate mobile-first naming form, with a full desktop layout. Latest user corrections (5 November 2026): 15 active places and 45 inputs. Remove square-registry (Площадь у ЗАГСа) and lane-cross (Поперечный проход). Restore street-museum by the museum and Парадиз with working name «Улица Льва Голицына»; keep street-gastronomy separately. Add bridge-rooftop by the rooftop and restaurant Flagman, used for parties, and stairs-expo from Парадиз up to Expo near the Central Bar and «Горные ворота». No working names were supplied for the new bridge or stairs: show the naming brief without inventing earlier proposals. Preserve surviving IDs and localStorage key wine27.names.simple.v1. Keep restored museum drafts under their original ID; merge only the former alley, retaining overflow. Preserve already-merged v4/v5 drafts where they are without guessing their origins. Archive removed-place answers under their original IDs/titles and include them in CSV; never remap them to new places. The historical 16-place registry remains unchanged. Do not restore the rejected multi-stage voting prototype.

Every place card follows this order: place/photo, its role for the city, our previous naming proposals and why, then a request for the participant’s 3 variants. The separate «Как мы искали имена» example block was removed. Show each previous name only alongside its matching place. «Парусная» belongs to the enoteca stairs; «Бельведер» belongs to the wine-school stairs and is not an extra place. The latest direct user correction (4 November 2026) restores «Винный спуск» as the working name of the descent to the fountains; this overrides its earlier exclusion. «Ротонда» is the accepted base, with 1 additional word sought; «Белая ротонда» is rejected. Pier names remain proposals; «18 закатов» is not an established local fact.

Keep collection disabled until an authorized, working intake exists. Do not simulate server receipt. Only the CSV download remains available. The user explicitly removed ALL game mechanics: no levels, rewards, badges, completion counters/progress bars, participant cards, favorite-name selector, celebratory notifications, bonuses or stickers. Participation is optional. Retain the plain form, draft persistence and safe version updates. Preserve existing image captions that distinguish project visualizations and uncertain location matches. For names-only edits, preserve the main calendar release and publish names/index.html with its matching names/version.json atomically. Verify mobile and desktop rendering, retained drafts, and the deployed names version.

The user removed the hero paragraph «16 мест. По 3 идеи. Начните с любого.». Do not restore it or add replacement introductory copy unless requested.

Team calendar filters: «ВСЕ» is the first, larger control. Filters are independent additive selections: clicking adds/removes only that filter; combining categories and «Фестивали» shows their union without duplicate events. «ВСЕ» clears the selection; selecting none also shows all. Preserve selections across year/month navigation and automatic updates, including migration from the former single category. The public year map omits the color legend and the entire undated-events strip («События без точной даты» / «Конкурс названий города»); preserve source projects and the separate /names/ page.

The internal project name is «Пульс города 2027», including the site title, calendar masthead and working edition. The public masthead is compact: one title, update date, two compact navigation controls and search. Keep filters in their own stable row with room for reset, and avoid a separate release-date band. Regular programs follow the events in each month; do not push them to the bottom with an automatic spacer. Preserve the current branding, multi-select behavior and all program sources.

Names-page wording (4 November 2026): use «Рабочее название» wherever a sourced working name exists. Omit «Мы предлагали» and «Название пока не утверждено». Place headings are «Вход со стороны парковки», «Площадь с амфитеатром», «Левый пирс» and «Правый пирс у ЗАГСа». Keep the bell as a future idea in the left-pier explanation. The Rotonda is the round empty stage among the fountains: use the original photo without the proposed art object.

Calendar usability (4 November 2026): public desktop filters are large outlined multi-select buttons (18–20px, 54–58px targets); ВСЕ is first and larger. Selected categories share a black fill and checkmark. The public year heading «Карта года» is omitted; density is labelled «Подробно / Компактно» in the controls row. On phones, «Направления» explicitly expands all filters; selected filters remain visible when collapsed. Search exposes matching event and format titles directly, covers all recurring categories and embedded/dated slots, and shows one honest empty state. Preserve the default 12-month map. Month search uses direct results; clearing it returns the daily calendar. Seasonal formats without sessions show their source period, not fabricated dates. Keep dialog titles labelled/focused, return focus to month navigation, and postpone automatic updates while a dialog is open.

Latest direct correction (4 November 2026): omit event/regular-format counters and instructional filler beneath the public filters, including «Можно выбрать несколько направлений» and the repeated footer filter notice. Keep the functional reset/density controls and genuine empty-search message. Do not replace the removed text with another explanatory sentence.

Latest direct correction (4 November 2026): remove public «Подробно / Компактно» entirely. Use one full-width filter panel with ALL first, additive categories and an inline reset button, without a separate controls/status row or divider. The public year always uses the readable detail layout, including when restoring older compact state. Preserve the private working edition and public mobile filter expansion.

Month-jump selector wording (4 November 2026): its placeholder is «Месяц», not «Все 12 месяцев». This is a label change only; preserve the complete year and all 12 month options.

Mobile controls redesign (4 November 2026): compact phone masthead with title/year and search, no update date. One primary row: ВСЕ, Фильтры, Месяц. Keep the month selector in the same place in year and month modes; omit the old mobile month-jump and duplicate month toolbar. Native filter dialog opens as a bottom sheet with independent multi-select choices, close and Готово; apply immediately, preserve search when selecting ALL, retain selection on close/Escape. Selected chips remain visible and can be removed individually. Hide the redundant global reset on phones; keep search clear and desktop reset. Restore focus after removing a chip, keep the sheet scrollable with header/footer visible, postpone auto-update while either dialog is open. Preserve desktop filter panel, bottom Год/Месяц navigation, the complete 12-month year and all program data.

## v15 canonical program and presentation (4 November 2026)

The editable program is private-work/program.json, schema1. Preserve IDs,253 ledger records, archived exclusions, accepted concepts and separately unconfirmed dates/bookings. Root and private data.js/planning-data.js/expert-data.js are generated. Do not add copy overrides in build-public.py or JS. Run scripts/build-release.py --key-file PATH to sync calendar/work/deck, verify or render the Mac v15 pipeline, stamp and encrypt. Never commit private-work, a key, a staffing scenario, or the deck build sources. The encrypted payload includes program.json; unlock-work.py restores it. Legacy migration requires the approved registry and checks every baseline ID.

Eight moved events use monthly windows with no exact dates. They appear under Срок уточняется in their month and in search, never repeated across daily cells. Relative preparation uses planning windows and before/after relationships. programType differs from ownership/frequency; HURMA is joint, not sole lead. Resource groups deduplicate shared production; child rows accept only additional work. Preserve all stored user rows and flag changed schedules for review.

/presentation/ packages the approved77-page v15 PDF with measured SHA, original4K previews and a revision manifest. Preserve the PDF and visual composition; bump presentation.version before replacing a packaged PDF. A changed registry rebuilds through the local macOS renderer. Rerendered slides require visual review, not only text-bound checks. Viewer updates preserve slide key and wait for coherent HTML/manifest/assets. /names/ remains independent; do not overwrite it in a calendar release.

## MASTER replacement, 5 November 2026 — current authority

The latest explicit user decision replaces the entire calendar with `Wine27_2027_Master_Program.md`; it overrides historical programme decisions above. Current canonical schema is `wine27-master-2027/v1`: 1,283 dated instances and 59 yearly entries. Never modify MASTER dates/times/venues to accommodate experts. The user explicitly retained the expert programme as a secondary overlay: 15 additional preliminary programmes plus `award` bound to the MASTER event without duplication. Move only experts if an actual conflict is established; simultaneous dates alone are not proof of a conflict.

Both editions remain: root is the clean exhibition edition for the director, `/work/` is the encrypted working edition under the existing owner key. Internal editorial history, source IDs in prose, preparation, booking workflow and technical comments belong only in work. Preserve their full canonical text there; `scripts/director-copy.json` is the checked public copy projection. Keep factual preliminary status, genuine booking limitations and event conditions.

Use `scripts/import-master.py` and `scripts/build-release.py`; see `docs/master-import.md`. Public runtime is `master-app.js`/`master.css`, with immutable hashed assets in `calendar/`. Legacy recurrence engines are no longer loaded. Every MASTER occurrence appears once on its source date; range endpoints remain in its details. Monthly rows show start time/title/venue, cards show complete end time (including “до заката”), every block and every cinema phase. All 365 days and all 59 year events must remain represented. The separate 4 November presentation and `/names/` are preserved.

Never overwrite the existing resource scenario storage. Prior rows stay exportable and are not automatically mapped onto the new calendar; newly entered rows use canonical IDs. Keep the team calculator collapsed. Preserve canonical source, public-copy projection and expert supplement inside the encrypted payload; never publish plaintext private-work or the owner key. Release root/work HTML, versions, generated assets and payload together, preserving unrelated remote changes.

Latest direct navigation correction, 5 November 2026: remove every presentation link from the main calendar. Preserve the separate presentation files; the user will revise them later as an independent section, like /names/. Do not rebuild or promote that deck as part of this calendar replacement.

Names-page spelling (5 November 2026): write «Парадиз» in Russian in every visible heading and description, as directly requested by the user.

Director edition follow-up, 5 November 2026: restore the established colour coding in both year and month cards: festivals yellow, major events wine, regular programme mint, experts dark green. Keep the rejected legend absent. Show complete multi-day periods immediately on cards. Exhibition runs are 5 February–31 March and 12 November–19 December, derived from MASTER special_conditions; distinguish opening date and exhibition period without moving or multiplying canonical event instances.

Names-page mobile priority (5 November 2026): phones are the primary experience. Keep the continuous list and 3 fields per place, readable 16px entry/select text, 48px or larger controls, compact uncropped photos, a native place-jump menu and direct CSV download. Hide fixed actions while typing on phones, keep focused fields visible as the viewport changes, and use Enter for the next variant or Done within each place, never implicit submission. Preserve drafts, source wording, no game mechanics and the full desktop layout. Verify phone widths and keyboard/draft/download behavior before marking a release checked.

Latest direct wording correction: on every day from 1 through 10 January, display «Новогодняя программа». On those days do not show «Отдельных событий нет» in the unfiltered calendar. Retain the detailed MASTER occurrences within that period; the daily context label is not an additional dated event or an invented time.

Names intake, 5 November 2026: submissions opened for the team's invitation link (no registration). Validate its capability server-side before access to Sheets. Never put the invitation, OAuth credentials or individual edit keys into public source. Keep anonymous author optional, 15 active places, originals/archived variants, mobile submission and local CSV backup. A success message requires a confirmed atomic Google Sheets write. Public link without an invitation supports local drafts and export.

Calendar palette, 5 November 2026: expert programmes use soft pink (#fbe6ed), musical performances use pale blue (#e2f1fc), including performances inside festivals. The annual festival card remains yellow. Use the same palette for year and day cards, event details and filter controls in both editions.

## Approved calendar changes — 17 November 2026

Branded year cards use gold #c8a24d with dark text. The explicit 20-entry list is in master-app.js, including both New Year periods, Wine Forum, Wine Oscar, Golden Dozen, White Sail, Golitsyn Days and Wild Barin. Gold is a programme status, not approval of a tentative date. Ordinary festivals no longer receive yellow backgrounds. Music retains pale blue and experts pale pink. Daily performances inside a brand event keep their music/expert colours.

Five operating filters: Enoteca; Event Hall (including Expo and wine cabaret); F&B (all restaurants/bars and rooftop); Beach; Wine Museum. The later direct user correction removes City Programme as a business unit; preserve the City category and every existing event. All unit chips use #5b2ccb, white selected text and a checkmark. Units form a union; unit, category, branded status and text search groups intersect. Categories within their group remain a union. All resets filters; preserve selection on navigation and auto-update. Classify participating units from actual venues, never invent lead ownership. Restaurant Paradiz belongs to F&B; the distinct Paradiz sparkling festival is branded.

Remove all four Shum shows and their four artist podcasts. Exact IDs and copy corrections live in scripts/calendar-decisions.json, applied idempotently to public/working projections and to older encrypted content after unlocking. Preserve the archived MASTER and existing saved resource scenarios. Wine cabaret remains, with all 54 dated performances. The subsequently approved replacement is recorded below.

UI-only releases use scripts/build-ui-release.py and node scripts/check-ui.cjs. The owner key is not present in this checkout. Do not replace it or fabricate private canonical files. Keep work/payload.json byte-for-byte; work/lock.js upgrades only shared UI scripts/styles after successful client-side decryption. Public and work versions share the UI release; the encrypted payload retains its own authenticated content release. Full keyed builds remove the UI bridge and embed current scripts normally. The public check does not substitute for a full keyed source audit; browser checks cover the bridge using an encrypted test fixture.

## Artist Closeup programme — approved 17 November 2026

The user approved «Артист крупным планом» as the replacement for Shum, with artist examples in descriptions. Four seasonal dates: 23 January and 27 March at 20:00; 18 July and 13 November at 19:00, Event Hall. Related Music Atelier podcasts use the previous daytime slots in Coworking (16:00 in January/March, 14:00 in July/November). Preserve existing slot endpoints, other programmes and all wine cabaret performances. Four year cards each link the concert and daytime podcast.

Пётр Налич, Найк Борзов, Сергей Сироткин / Сироткин and Антон Беляев / Therr Maitz are illustrative invitation candidates only. No artist is confirmed or assigned to a date. Say this in the descriptions; do not infer bookings or fees. These are music programmes with pale-blue cards, not additional gold brand events. scripts/calendar-decisions.json now includes idempotent addedEvents/addedYearEvents in addition to the eight/four Shum removals. Active counts return to 1,283 dated events and 59 year cards, plus 15 experts; archived MASTER and protected payload remain unchanged.

## Filter layout — 17 November 2026 follow-up

Desktop controls form an aligned grid with ALL first, no orphan expert filter, and five business-unit buttons on one shared strip. The month selector sits beside Year/Month navigation on desktop; phones retain ALL/Filters/Month in one row. Use 10 balanced category cells on wide screens and 5-by-2 on tablets, 2-column choices in the mobile sheet, no Done/footer overlay. Unit City Programme is absent; do not delete City-category events. Preserve additive groups, independent deselection, search, nav/update restoration, and 44px+ touch targets. Gold, blue, pink and violet selection colours remain. The checked implementation refines Superdesign draft f0a2e25c-07b6-4d2e-8ae2-7d179ea330fb v19; final render is saved in artist-closeup-20261117.

## Approved programme and Expo visibility — 27 November 2026

Current decisions in scripts/calendar-decisions.json supersede the older programme counts and palette. Public UI tests: scripts/build-ui-release.py, node scripts/check-ui.cjs, browser QA. Full private audit is scripts/check-master.cjs after the owner unlocks private-work; do not fabricate private sources or replace the owner key. Original protected payload stays byte-for-byte; the authenticated UI bridge applies the same decisions after unlock.

1213 active dated entries, 56 year events and 6 distinct month-level planning windows. All 365 days remain. Expo business windows are March/April/May and September/October/November based on the discussed spring/autumn sales strategy, NOT actual confirmed bookings or a booked full month. Display their preliminary status in year/month/detail, once per month above the daily agenda. Concrete requests, dates, capacity and revenues require the Expo manager's confirmation; no such confirmation was present in the read correspondence. Never invent bookings, event counts or income. Business filter participates in the existing independent category unions. Actual Expo business events (Wine Forum) retain their dates and gold branded year card plus a distinct business badge. Other Expo events are not automatically business events.

Gold means branded programme only; remove the old burgundy major-event tier. Music stays pale blue; nonbrand subjects use quiet semantic tints; business uses pale cobalt #e7edff / #304a9b, unit filters stay violet. Eighteen active gold year cards include Rose; City Reads, Golitsyn Days and Wild Barin are inactive. Separate Solovyov expert overlay remains hidden and preserved.

The selected replacement is «Дизайн со вкусом» (the user's dictated phrase was interpreted from the immediately preceding offered option), preliminary 3–4 April. Cheese with confirmed joint HURMA involvement is preliminarily 9–11 April, avoiding the existing Event Hall jazz residency on 2–3 April. All moved cheese components and descriptions agree. Masters' four hall workshop days move to Expo; the Kerman dinner stays at its restaurant. Two Cinematica shows remain February/November, April/August concert slots use unnamed other ensembles. All personal artist examples are removed, no bookings invented. Cabaret retains only 34 June–September dates; no April premiere. Fifty Rotunda dance slots are hidden; 52 existing chamber-music slots carry classical/neoclassical repertoire. Do not create a replacement concert for every former dance slot. Independent December restaurant music survives hiding Wild Barin. Golitsyn dates are hidden pending a new date. «Серебряная ставрида» replaces the fish festival name, retaining its existing programme dates. June 14 is the closing daytime programme of the holiday weekend, not the date of Russia Day.

Two preliminary one-month modern-art exhibition windows: 18 June–18 July 2027; 17 December 2027–16 January 2028. Dates are proposals, not confirmed curator or rental commitments. Year cards show the complete run including 2028; the 2027 daily agenda covers the 46 days inside the calendar year. Montage/dismantling dates have not been invented. The director's stated reason for summer/winter is preserving spring/autumn Expo sales; an exact two-month duration was not agreed. Separate photo exhibitions have not been assigned without a programme decision.


## Approved annual exhibition cycle — 29 November 2026

The user approved April and November as the two repeating annual exhibition months and authorised publication plus conflict checks and placement of business planning outside exhibition occupancy. This supersedes the June/July and December/January exhibition proposals and the prior text-only hold for this scope. Exact dates and technical durations remain preliminary planning allocations, not curator or venue confirmations.

Spring 2027: 28 March–27 April (31 days), setup 20–27 March and strike 28–30 April so May 1–10 remains clear. Autumn: 1–30 November, setup 25–31 October after the Wine Forum and strike 1–3 December. Preserve stable exhibition year IDs `exhibition-summer` and `exhibition-winter` for saved references despite their historical names. All existing dated exhibition IDs also survive; 15 November entries are added. No summer or December exhibition remains.

Move the preliminary «Дизайн со вкусом» programme from 3–4 April to 13–14 March, preserving its four stable IDs, times, venues, content and links. The main Wine Forum remains 21–23 October; reserve 14–20 October for preparation and October 24 for strike. Masters remains February 20–23, protected by February 17–19 setup and February 24 strike.

Thirteen date-bounded business planning windows cover the remaining available Expo capacity in January, February, March, May, June, July, August, September, October and December. April and November have no business window. Summer availability is for short partner presentations and meetings coordinated with the high-season city programme. Do not present availability as confirmed bookings, daily business events, occupancy, revenue or an organiser commitment. Show exact date ranges, format and preliminary status on cards; never label a partial-month window as a full month. Montage and strike for each business event must fit within its available window.

Technical reservations appear only in the working plan. Working notes preserve the need for Expo-manager confirmation of room layouts, routes, staffing and technical schedule. Official venue pages https://wine.ru/eventhall and https://wine.ru/expocentre describe distinct spaces within one building and explicitly allow parallel events; existing Hall concert dates remain. This is not a staffing or rental confirmation. Retain the same encrypted archive, owner key, resource scenarios and hidden expert programme. No festival-filter reclassification was approved in this release.

Current checks: `node scripts/check-ui.cjs`, `node scripts/check-expo.cjs`, syntax checks, browser QA in Chromium/WebKit and the protected working fixture. All 365 capacity days must be explained by an Expo programme/technical reserve, a business availability window, or the separately blocked New Year/Maevka/city-birthday dates. Full owner-source checks still require the original owner unlock.


Artist-name correction, 29 November 2026: the owner found that the March 8 daily concert still contained Леонид Агутин / Владимир Пресняков in title, description and guest_conditions. Replace all three with the neutral March 8 concert and an unconfirmed guest, preserving date/time/venue/ID. All four «Артист крупным планом» year cards and eight concert/podcast records must have neutral descriptions, empty artist_options and no personal-name guest conditions in both projections, including an old working payload after replay. Test active data and actual event-detail rendering, not only year-card copy. Literary/film credits and historical place names remain factual content, not performer booking suggestions.


Freshness on ordinary refresh — 29 November 2026: both root and working gate must execute calendar-bootstrap.js before loading calendar data or the unlock script. Each opening/refresh fetches the tiny version file with a fresh query and no-store. Cached older HTML is redirected only after matching published HTML is confirmed; stale calendar data must never execute while verification fails. Retry is local browser JavaScript; no AI, model calls, automation or tokens. Preserve hashes, private session and resource scenarios. build-ui-release.py, master_model.py and stamp-version.py retain this entry gate in future builds. Test stale HTML, ordinary reload, blocked version service and recovery in Chromium/WebKit.


Month themes hidden — 30 November 2026: the user rejected the current month-theme copy and explicitly asked to hide it while new themes are discussed. Set calendarDecisions.monthThemesVisible=false for both public and working projections. Omit year-theme buttons and hide/empty the monthly banner with no replacement placeholder or empty reserved space; disable old theme-detail actions. Retain all 12 source themes, detailed logic, event metadata and the original encrypted archive. Do not publish replacement themes without a new user decision. This later instruction supersedes the earlier requirement to keep theme banners prominent. All dates, events, business windows, filters, freshness checks and local scenarios remain unchanged.


Museum participation — 30 November 2026: the user explicitly confirmed the Wine Museum participates in the wine film festival «Терруар. Смотреть и пробовать» and both modern-art exhibitions. Store this as participating_units=['museum'] on the three year programmes, separate from their physical venues. Child records inherit explicit programme participation for business-unit filtering and participant badges, never the parent's whole venue list. Preserve cinema/Expo/restaurant venues, dates, titles, IDs, colour and existing units. Year descriptions say «При участии Музея вина». The museum chip has an explicit participant tooltip. Apply the same decision to the old encrypted projection on unlock.

Month-theme clarification — 30 November 2026: all future themes must explore wine or winemaking for an entire month (styles, grape varieties, terroir, ageing, food pairing, etc.). The non-wine city-slogan draft was rejected. Keep old themes hidden and replacements unpublished until agreed; draft discussion uses wine subjects only.
