# StoneCraft Studio

A private, local-first learning field guide for faux stone, foam fabrication, carved cement finishes, texture tools and molds, and LED-integrated features.

## Open the app

Quickest: double-click `Open-StoneCraft.cmd`. It starts a localhost-only static server and opens the app in your browser; leave its server window open while using the app and close it to stop the server. You can also open `index.html` from File Explorer. No build step or package installation is required. `HUMAN-REVIEW.md` contains a walkthrough and expert-review checklist.

## Included in this MVP

- Teaching-first dashboard and responsive navigation
- Searchable texture and technique cards with sample-panel exercises
- Style atlas with named Japanese, Chinese, American regional, and Norse/Viking inspiration cards; real-world credited reference photos, palette/relief exercises, reference links, local saves, and handoff to image breakdown
- Wall photo sandbox with four-corner perspective mapping, two-point scale calibration, polygon cutouts, texture scale/blend, LED graze simulation, before/after split, and concept export disclaimer
- Materials and tools reference grouped by foam, cement/detail, color, and light
- Relief design studio includes a composition-board tool sampler for pool/finishing, margin, pointing, and notched trowels; stone, bark/grain, and slate rollers; and ledgestone, ashlar, fieldstone, and fractured-rock mold prints. Choose mark scale, draw the characteristic pattern, then undo, save, or export with the study.
- Assembly weight calculator for user-entered documented/measured dry and wet weights, with a reviewer-set trigger flag
- Color lab with local recipe, layer order, wet/dry appearance, product, and batch logging
- Dated mold/texture inspiration board with source links and saved experiments
- PBR texture atlas linking Poly Haven, ambientCG, and Quixel Megascans on Fab, with map-purpose and license notes
- Geology and weathering reference links for Macrostrat, USGS photo collections, Wikimedia Commons, and iNaturalist, with item-level license reminders
- 20-lesson beginner-to-advanced learning path with process steps, tool lists, sample-panel exercises, common traps, self-check prompts, source links, and original diagrams for key concepts
- Source-linked artist study cards for Nathan Giffin, Mike Vernelson, Troy Lemon, and Earl Senchuk, with direct YouTube links and thumbnails, process observations, historical product context, and sample exercises
- A visual, searchable artist gallery with real project inspiration photos from Vertical Artisans, Walttools, Concrete Decor, and ArtSmileyDecor; image credits, observation prompts, and links to the original collections
- Project field notebooks with phase checklists, structured job records (conditions, product/lot/document, measured batch, timing, learning, and sample/photo reference), and browser-local persistence
- Learning path practice evidence with graduated self-assessment (tried once, repeatable on samples, explainable unaided), private sample/project references, and local saves
- Technical source register records source class, claim scope, displayed revision, user-entered review state, and recorded date in both the on-device list and Markdown export; no automatic verification is implied
- Design briefs save conditional foam/fire, structural, wet-location, heat, and electrical review triggers, resolution checkbox, reviewer/document note, and unresolved-item count
- Ratio scaling helper that calculates a batch from two quantities copied from a selected manufacturer's current instructions (it does not invent or recommend a mix formula)
- Direct YouTube thumbnail cards, a seven-stage process watch trail, and personal video bookmarks; each clip opens at its creator and the page offers a related-video search link
- Project creation, search, stage filters, and saved project notes
- Secondary cost estimator and editable product/supplier price book
- Source library for safety, surface preparation, foam code references, lighting, geology, and Indiana business requirements
- Professional lighting guide for grazing, washing, cove, accent, backlight, fixture/driver coordination, mockup workflow, common mistakes, and a downloadable lighting sample record
- Elite learning workflow: evidence-based lesson rubric (attempted once → repeatable → explainable), source authority/scope/review-state metadata and export, and saved project triggers for foam/fire, structural, water, heat, and electrical review
- Professional field standards hub with an eight-item preflight checklist plus source-linked guidance on substrate/adhesion, exterior drainage and movement joints, structure versus sculpted skin, foam fire/code review, first-article color/light mockups, serviceable LED systems, silica and wet-cement hazards, and project closeout/maintenance
- Browser-local persistence with JSON export and import

## Current limits

- Project and business data stay in the current browser profile using local storage. There is no login, encryption, cloud sync, or automatic backup.
- Prices are entered by the user. There is no live supplier search, stock check, or market-price feed.
- The estimator is a planning aid, not a quote engine tied to product coverage or labor history.
- The wall sandbox is a 2D concept mockup, not a photorealistic renderer or construction drawing. It uses an uploaded color map or generated line textures; it does not apply normal/height/AO maps as real displacement or calculate structural/electrical performance.
- Wall and texture images stay in the active browser session and are not attached to project records. Concept PNG export downloads to the browser’s normal download location; it does not write directly into a project folder.
- Weight output is multiplication of user-entered values only. It does not verify assembly density, framing capacity, wind load, frost movement, attachment, drainage design, or code compliance.
- The course is a substantial personal field guide, not a credential, engineering manual, or complete substitute for hands-on instruction. Product-specific ratios, application limits, set/carving/cure times, compatibility, and safety controls are deliberately left to current manufacturer TDS/SDS documents; the app does not claim universal formulas.
- The ratio helper performs arithmetic only. The user must copy the ratio, units, and mixing method from the exact current product document; the calculator does not convert units or validate the recipe.
- Lesson diagrams are original concept illustrations, not measured details or construction drawings. Video/bookmark sources remain external and must be reviewed in their original context.
- Video cards link directly to YouTube or the original reference page and show a thumbnail when the source permits it. Availability is controlled by the source platform; unavailable videos should be replaced with a related-source search.
- The app is a static local-first site with an opt-in direct AI panel in Image Breakdown. OpenAI, Gemini, and Claude receive the selected image and prompt only after you enter a key, check consent, and click Analyze. Perplexity direct mode sends written observations only. Keys remain in page memory, are not persisted or backed up, and should be cleared when finished. Browser keys are exposed to the browser session, so use this only for personal local use; a hosted app needs a private server-side proxy. Provider charges, account permissions, data terms, model availability, and browser CORS policies apply. Manual prompt handoff remains available. No always-on AI tutor or automatic source monitoring is included.
- The app does not approve structural design, electrical work, fire assemblies, or code compliance.

## Data

The initial example projects, learning modules, videos, and product placeholders are in `app.js`; authored lesson content is in `lesson-guides.js`; artist research cards are in `artist-studies.js`; gallery image/source metadata is in `artist-gallery.js`; the process watch trail is in `process-trail.js`. User changes are stored in browser local storage under `stonecraft-studio-v1`. Image Breakdown photo shelf items are separately stored in browser IndexedDB and are not part of the Settings JSON backup. Export a backup from Settings before clearing browser data or changing devices, and keep original photos separately.

- Image breakdown workbench with browser-local upload and preview, aspect-preserving palette extraction, click-to-sample colors, structured material/tool/process notes, direct optional image-analysis calls to OpenAI, Gemini, and Claude, Perplexity text research, provider links, a five-part source-conscious prompt, paste-back AI findings, local saving, and Markdown export. Every direct call requires a deliberate consent checkbox and action; generated answers remain unsaved until the user saves the study.
- Relief Design Studio with a sketchpad, raised/mid/recess value map, adjustable two-style blend, editable four-step color story, directional light-graze mockup, gentle composition critique prompts, a small sample-board exercise planner, local saved studies, and PNG export. The mockup is an art-planning aid, not measured relief or lighting documentation.

- Learning path includes a rotating daily creative exercise with direct links to the studio tools, plus a clear explanation of what mastery involves and why hands-on repetition, feedback, and current product training are still needed.

## Mastery practice and budget builds

- A seven-skill self-rating map tracks observation, design, systems knowledge, process control, finish/light, troubleshooting, and safety. Ratings are private practice notes, not certification.
- The learning path now includes 20 lessons, including scaled geology-to-carving layouts, defect diagnosis, custom texture-tool planning, and a low-waste repeatable sample workflow.
- Budget Builds provides three practice plans: a three-face texture sampler, a carved foam relief panel, and a color/LED grazing board. Enter your local prices and mark items you already own; the planner totals expected cash outlay and can save the build into Projects.
- Budget advice favors clean offcuts, small documented product quantities, borrowing/renting tools, and one-variable sample tests. No current supplier prices are assumed.
- Added technical references link to OSHA construction silica guidance, ICRI surface preparation resources, a system-specific Sto EIFS installation guide, and USG guidance on plaster mixing/working time. Those references are examples for study; the selected system documents and project-specific review control.

- Professional vertical system comparison covers Walttools Tru-Pac / Structure Coat / Tru-Tint, Deco-Crete Vertical Mix / Kirtbag, Brickform Vertical Mix, and SureCrete WallSpray. Each entry labels system role, artist/product evidence, source links, and limits; it does not treat products as interchangeable.
- Video library now includes a Tru-Pac X demo, Nathan Giffin’s vertical water-based-stain demonstration, and a foam-core construction interview.
- Added a professional style guide (fractured, stratified, boulder/fieldstone, bark/faux bois) and six repeatable workflow habits linking design, coat roles, color mockups, batch setup, and tool use.
- Added a source-dated snapshot table for product-specific bag sizes, stated coverage/application ranges, and terminology differences. Conflicting working/carving time descriptions are called out for clarification rather than flattened into one “set time.”

- Stucco & patterns atlas distinguishes the main stucco wall-system families from the decorative finish pattern and now uses real manufacturer finish-sample photos, real tool reference photos, visible credits/source links, and image fallbacks. It includes practice sequences, tool lists, sample-panel exercises, and cautions for float/sand, smooth, lace/skip-trowel, dash/roughcast, knockdown, cat-face/Montalvo, comb, swirl, worm/rilled, English/Spanish, scored masonry, and woodgrain/bark patterns, plus primary trade and manufacturer sources.
- Stucco & patterns page includes four linked examples for full wall application, floating/dash, cat-face, and worm finishes, with cues about what to observe.

## Design & Specs desk

- Annotated not-to-scale assembly diagrams compare conventional three-coat stucco, proprietary one-coat, EIFS, and decorative overlays on sound masonry/concrete.
- The finish brief builder records substrate, exposure, finish/color sample, lighting, product document, and open coordination questions; it saves locally and exports Markdown with unresolved checklist items.
- The document register tracks exact product/document title, type, revision, source URL, notes, and date checked. It stores user records locally and links to primary trade, code, safety, and manufacturer sources; it does not automatically fetch revisions or verify product suitability.

- Design & specs desk adds four conceptual assembly section diagrams, a system-specific coordination checklist, a save/download brief workflow, optional project creation with dimensions, and a local technical-document register with manual revision tracking and Markdown export.


## Professional field standards

- The new standards hub is a craft and coordination checklist. It cites primary manufacturer, OSHA/NIOSH, UL, DOE, ICRI, and model-code references; exact product instructions and locally adopted codes control.
- Checklist ticks are saved in browser-local storage. They record review only and do not certify structural capacity, code compliance, electrical safety, or compatibility.
- Added teaching on drainage paths and flashed terminations, honoring movement joints, tested foam assemblies, adhesion mockups, light quality/heat/service access, silica engineering controls, wet-cement skin hazards, and repair-ready closeout records.

- Materials & tools, Relief Design Studio, and the Artist Gallery now include real, credited image references for tools, vertical mixes, stamps/skins, stucco samples, carved projects, and dimensional wall art. Image previews fall back to the credited source link if the publisher blocks hotlinking.
- YouTube cards use real thumbnails and open the clip directly on YouTube, with a related-video search link when a creator clip is unavailable or embedding is blocked.

- Image Breakdown now supports an IndexedDB photo shelf for your own compressed reference images. Photos stay on this browser/device, can be reopened offline, and are intentionally separate from the JSON settings backup.
- Video library includes a seven-stage process trail: foam shaping, surface preparation, application, stamping, positive carving, color, and a reference guide. Each demonstration stays linked to its own creator and system.
