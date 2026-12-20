window.styleAtlasData = [
  {
    id: 'japan-karesansui', region: 'ASIA · JAPAN', category: 'asia',
    title: 'Karesansui · dry landscape', art: 'style-art-japan',
    reference: 'Quiet rock groups, raked-field rhythms, framed views, and deliberate empty space.',
    translation: 'Build two or three clear relief masses and let the calm field around them do as much work as the carving. Use restrained surface grain and intentional asymmetry.',
    palette: ['#d8d0bd', '#a9a391', '#575b54', '#777c68'],
    exercise: 'Make a 12 × 16 in sample with three different rock silhouettes. Leave broad, quiet ground between them; compare soft light with one low graze.',
    avoid: 'Avoid treating “Asian” or “Zen” as a single look. Study a named garden and its composition; do not add decorative symbols just to signal a culture.',
    source: 'https://kyoto-museums.city.kyoto.lg.jp/en/feature-column/gardens/', sourceTitle: 'Kyoto Museums Association · Garden culture', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Dry-Garden-Ryoanji-3355.jpg?width=1200', imageAlt: 'Raked gravel and carefully arranged stones in the garden at Ryōan-ji, Kyoto.', imageCredit: 'Photo Fg2 · public domain', imageSource: 'https://commons.wikimedia.org/wiki/File:Dry-Garden-Ryoanji-3355.jpg'
  },
  {
    id: 'china-scholars-rock', region: 'ASIA · CHINA', category: 'asia',
    title: 'Scholar’s rock · garden specimen', art: 'style-art-china',
    reference: 'Tall, porous, twisting stone silhouettes admired as miniature landscapes in Chinese literati garden culture.',
    translation: 'Carve a single vertical focal form with undercuts, openings, and changing edge thickness. Keep its silhouette readable from across the room; use small grain only after the large shape works.',
    palette: ['#d2c8ae', '#8f8a79', '#55574e', '#455747'],
    exercise: 'Model one perforated rock profile in clay or foam first. Transfer its three largest openings and one main twist to a shallow test panel.',
    avoid: 'Do not make every stone porous or copy a specific museum object as a mold. The expressive silhouette and negative spaces are the study; invent an original form.',
    source: 'https://static.artmuseum.princeton.edu/asian-art/china/gardens/', sourceTitle: 'Princeton University Art Museum · Chinese gardens', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Scholar_stone,_Boston_MFA_-_IMG_3394.JPG?width=1100', imageAlt: 'Porous upright Chinese scholar stone displayed outdoors at the Museum of Fine Arts, Boston.', imageCredit: 'Photo via Wikimedia Commons · public domain', imageSource: 'https://commons.wikimedia.org/wiki/File:Scholar_stone,_Boston_MFA_-_IMG_3394.JPG'
  },
  {
    id: 'american-parkitecture', region: 'NORTH AMERICA · PARK RUSTIC', category: 'american',
    title: 'American park rustic · hand-built lodge', art: 'style-art-park',
    reference: 'National Park Service rustic architecture uses local stone and wood, visible handwork, and forms that respond to their landscape.',
    translation: 'Combine rough-hewn stone planes with timber-like bands, chunky corner blocks, and a quiet local palette. Keep the materials believable at architectural scale rather than adding tiny random marks everywhere.',
    palette: ['#857663', '#554c3f', '#a99c82', '#4d5948'],
    exercise: 'Build a corner sample: one large block rhythm, one timber lintel, and a single transition. Photograph it beside a local stone or bark reference.',
    avoid: '“American” covers many places and histories. Name the region or building reference you are studying; do not combine unrelated regional details into a generic frontier theme.',
    source: 'https://www.nps.gov/subjects/architecture/parkitecture.htm', sourceTitle: 'U.S. National Park Service · Parkitecture', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Old_Faithful_Inn_main_facade.jpg?width=1200', imageAlt: 'Old Faithful Inn lodge exterior showing rough stone and timber work within a forest setting.', imageCredit: 'Photo Jim Peaco / NPS · public domain', imageSource: 'https://commons.wikimedia.org/wiki/File:Old_Faithful_Inn_main_facade.jpg'
  },
  {
    id: 'american-southwest-strata', region: 'NORTH AMERICA · SOUTHWEST', category: 'american',
    title: 'Southwest sandstone · sunlit strata', art: 'style-art-southwest',
    reference: 'A geology-led direction built from warm sedimentary bands, erosion pockets, and broad light-to-shadow shifts.',
    translation: 'Carve long bedding lines that bend, taper, and break around larger fractures. Layer ochre, rust, pale sand, and cool crevice color on a cured sample instead of painting every stripe as an outline.',
    palette: ['#c49b68', '#aa6846', '#d7bd8d', '#65564a'],
    exercise: 'Draw three bedding layers across a small panel, interrupt one with a diagonal fracture, then test a transparent dark wash and a restrained dry-brush highlight.',
    avoid: 'Use regional geology and landform references for the surface. Do not borrow Indigenous motifs, sacred imagery, or community-specific designs as generic decoration.',
    source: 'https://library.usgs.gov/photo/', sourceTitle: 'U.S. Geological Survey · Photo collections', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Navajo_Sandstone_Cliff.JPG?width=1200', imageAlt: 'Layered Navajo sandstone cliff in Zion National Park, Utah.', imageCredit: 'Photo Brian MacIntosh · CC BY-SA 3.0', imageSource: 'https://commons.wikimedia.org/wiki/File:Navajo_Sandstone_Cliff.JPG'
  },
  {
    id: 'norse-interlace', region: 'NORTHERN EUROPE · NORSE', category: 'norse',
    title: 'Norse interlace · carved story band', art: 'style-art-norse',
    reference: 'Historic Norse craft includes interlaced animal forms and ornament on wood, metal, and carved stones.',
    translation: 'Use a bounded relief band with broad, continuous raised strands over a darker recessed field. Design the line path on paper first, then simplify it until the crossings remain legible at real viewing distance.',
    palette: ['#4c4b43', '#777263', '#95856b', '#3d4b46'],
    exercise: 'Create one original 8 × 12 in knotwork panel: mark the over-under path, transfer it to foam or clay, then test a single dark wash and edge highlight.',
    avoid: 'Do not invent runic words or present decorative marks as a translation. If using an inscription, verify the characters and meaning with a reliable specialist source.',
    source: 'https://www.metmuseum.org/ja/essays/the-vikings-780-1100', sourceTitle: 'The Metropolitan Museum of Art · The Vikings', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/G_208.jpg?width=1100', imageAlt: 'Viking Age runestone from Stenkumla, Gotland, with carved interlace and inscription.', imageCredit: 'Photo Bauer.corp · CC0', imageSource: 'https://commons.wikimedia.org/wiki/File:G_208.jpg'
  }
];


document.addEventListener('error',event=>{const img=event.target;if(img instanceof HTMLImageElement&&img.matches('[data-style-photo]')){img.hidden=true;const fallback=img.nextElementSibling;if(fallback)fallback.hidden=false}},true);
