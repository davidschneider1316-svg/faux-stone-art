# StoneCraft Studio — human review checklist

Use this checklist when you review the app. It is for finding issues and improving the learning material; it is not an approval or certification document.

## Open the app

1. Double-click `Open-StoneCraft.cmd` in this folder.
2. A local server window should open and Chrome should visit `http://127.0.0.1:8765`.
3. Keep the server window open while using the app. Close it to stop the local server.
4. If Python is not installed or port 8765 is occupied, open `index.html` directly from File Explorer or start a local static server on another port.

The server binds to `127.0.0.1`, so it is intended to be reachable from this computer only. Project data remains in the browser's local storage. Export a backup before clearing browser data or moving to another browser profile.

## Quick app walkthrough

- Visit all 20 sidebar pages at desktop width and a narrow/mobile width. Check that navigation, filters, dialogs, buttons, and text fit and remain usable.
- In Learning Path, open a lesson, save practice evidence, leave the page, return, and confirm the rubric, note, and sample reference persist.
- In Projects, open a project, check a phase, save a structured field record, reload the page, and confirm both persist.
- In Design & Specs, create a brief with at least two elevated review triggers. Record a reviewer or document note, resolve one item, save and download the brief, then load it and confirm its state and unresolved count.
- In the technical document register, add a manufacturer TDS and an artist demonstration. Check that source class, revision, review state, claim scope, and date appear in the list and Markdown export. Confirm the app does not describe a manually checked link as automatically verified.
- In Color Lab, copy a coloring-guide prompt. Confirm it asks for exact-product TDS/SDS support, avoids invented mix ratios, and distinguishes photographed colors from verified recipes.
- In Image Breakdown, use a reference image. Check that the AI prompt separates observed, likely, and unknown details; treats artist videos as demonstrations; and does not claim to identify exact products or proprietary methods from appearance alone.
- In Image Breakdown, save a photo to My local photo shelf, refresh or leave and reopen the page, then study it again. Confirm the compressed photo persists in this browser, its optional source link opens, and Remove deletes it after confirmation. Check that photo shelf images are not part of Settings JSON backup; retain originals separately.
- In Videos to study, follow all seven process stages from foam shaping through color and reference reading. Confirm video cards open the source on YouTube, reference links open separately, and unavailable thumbnails show a fallback. Use Find similar for a missing or unavailable clip; treat every demonstration as one artist/project example.
- In Relief Design Studio, draw composition and depth marks, adjust the style blend and palette, change light direction/tone, generate critique and sample-board notes, save/reopen a study, undo/clear, and export a PNG. Review on touch/mobile; confirm the mockup is clearly labeled as conceptual.
- If you have an API key, test one direct image-analysis request with the sharing checkbox enabled; confirm the answer fills the editor, remains unsaved until Save study, and that Clear key empties the field. Confirm Perplexity sends text only. Check provider CORS behavior and error messaging without putting a key into screenshots or backups.
- In Wall Photo Sandbox, test image load, calibration, corner pins, cutouts, texture controls, LED graze, split view, and concept export disclaimer.
- In Settings, export a JSON backup, import it into a disposable browser profile, and confirm projects, lessons, logs, sources, and settings restore. Avoid testing replacement on your only copy of saved data.

## Who should review technical sections

- **Vertical-concrete craftsperson or experienced mason:** substrate preparation, reinforcement, scratch/key coats, carving windows, texturing, color sequencing, and common failure diagnosis. Require product-specific instructions for numbers and timing.
- **Manufacturer technical representative:** compatibility, primers, coat limits, coverage, mix method, working/set/cure times, surface moisture, staining, sealers, and repair procedure for the exact selected system.
- **Structural engineer or qualified building professional:** heavy, tall, freestanding, cantilevered, overhead, exterior, or public-contact assemblies; attachment and load path; framing and movement.
- **Qualified electrician / lighting designer:** permanent wiring, power supplies and drivers, fixture ratings, wet/damp/submerged locations, dimming compatibility, heat, service access, and local requirements.
- **Building official / fire official, as applicable:** locally adopted code, foam/plastic use, fire-performance evidence, permits, and the classification of a decorative feature versus a building assembly.
- **Independent editor / educator:** beginner clarity, whether each lesson has a visible learning objective and practical exercise, respectful artist attribution, and the distinction between verified specifications and creative observation.

## Content review rules

- Require a primary source for product claims: current manufacturer TDS/SDS, system manual, evaluation report, regulator, or adopted code reference. Record title, exact revision/date, URL, scope, and date reviewed.
- Keep standards links and summaries within their licensing terms. Link to the standard; do not reproduce paywalled text or imply the app is the authoritative copy.
- Treat creator videos as demonstrations of what appears in that project. Do not infer exact ratios, safety controls, code compliance, or proprietary formulas from the footage.
- For uncertain product or image identification, retain `Observed / Likely / Unknown` labels and say what evidence would resolve the uncertainty.
- Test each chemistry recipe on the exact cured sample system and follow that product's current TDS/SDS. Reject universal cure, dilution, neutralization, and PPE claims unless the exact source supports them.
- Mark any technical issue that could affect structure, fire safety, water intrusion, or electrical safety as a review gate, not a chatbot decision.

## Known product limits to keep visible

- Direct AI calls are opt-in and use the API key entered in the current browser page. Keys are not persisted, but are exposed to the browser session; do not use this client-side key flow in a publicly hosted app. OpenAI, Gemini, and Claude receive the selected image and prompt after explicit consent; Perplexity receives text only. Provider CORS, access, cost, data terms, and model availability apply. A generated answer is not verified and the app does not automatically fetch supporting sources.
- Source review states are user-entered notes. The app does not confirm that a document is current, compatible, or applicable to the job.
- The wall sandbox is a concept image, not a photorealistic displacement model, construction detail, or performance calculator.
- The estimator uses user-entered assumptions and prices; it is not a live market-price feed or a professional quote.
- Local storage is not cloud backup. Use the JSON export and test restore before relying on it for long-term records.
