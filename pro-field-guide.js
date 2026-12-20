window.proFieldGuide = {
  checked: '2026-12-04',
  cards: [
    {
      id:'substrate', icon:'01', title:'Start with the assembly, not the texture', tag:'Substrate & adhesion',
      why:'Pros identify what is actually carrying the finish: sound concrete or masonry, framed sheathing, a proprietary foam/cladding system, or a freestanding scenic armature. Those are different assemblies with different attachment and moisture rules.',
      workflow:['Photograph and name every layer you can verify; mark unknown layers as unknown.','Check for movement, hollow or delaminated areas, coatings, dust, water beading, contamination, and existing joints.','Choose preparation, primer, lath/reinforcement, and coat sequence from one compatible system’s current documents.','For critical bonded repairs, create a representative mockup; consider a documented pull-off test when the designer/specifier requires measurable adhesion.'],
      avoid:'Do not treat primer as a substitute for failed substrate, use lath as structural reinforcement, or combine products from different systems without written compatibility.',
      sources:[['Walttools: Tru-Pac vertical mix FAQ','https://walttools.com/faq/tru-pac-vertical-mixes/'],['ICRI: In-situ pull-off test guide','https://store.icri.org/item/2103r2022-guide-insitu-tensile-pulloff-tests-evaluate-concrete-surface-repairs-bonded-overlays-342493'],['ICRI: surface preparation and mockup discussion','https://www.icri.org/wp-content/uploads/2023/12/CRB-May-Jun-2022.pdf#page=22']]
    },
    {
      id:'water', icon:'02', title:'Make exterior water leave the wall', tag:'Drainage & movement',
      why:'A textured finish can hide water paths and joints. Exterior framed stucco assemblies use a water-resistive barrier, flashed openings, correct terminations, and drainage details. Decorative overlays also need existing movement joints respected.',
      workflow:['Decide whether this is a decorative overlay on a sound wall or a complete exterior cladding assembly.','On framed walls, coordinate the approved water-resistive barrier, window/door flashing, penetrations, base termination, and weep/drainage details before lath and finish conceal them.','Map control, expansion, and construction joints; carry them through or detail them as the selected system requires.','Mock up drip edges and terminations; confirm where runoff exits and cannot enter behind the work.'],
      avoid:'Never bury a moving joint under a rigid relief, block a weep path, bridge flashing, or assume a coating itself is a waterproofing system. Water features and submerged installations need a separately specified waterproofing and electrical design.',
      sources:[['QUIKRETE: Stucco guide specification','https://www.quikrete.com/pdfs/spec_guide-stucco.pdf'],['QUIKRETE: exterior stucco sequencing video','https://www.quikrete.com/athome/video-building-a-stucco-wall.asp'],['Walttools: existing joints in overlays','https://walttools.com/resources/how-to-use-overeze-stampable-overlayment/']]
    },
    {
      id:'relief', icon:'03', title:'Separate structure from sculpted skin', tag:'Relief & reinforcement',
      why:'A carving mix or foam core may shape the look without being designed to carry people, fixtures, wind, or building loads. Professional systems state where reinforcement, scratch/key coats, and thicknesses belong.',
      workflow:['Sketch a section through the build: support, attachment, backing, reinforcement, base/key coat, carving coat, color, and protective finish.','Estimate and record dry and wet assembly weight from product data or a measured sample; include mesh, water uptake, trim, and fixtures.','Select the exact system’s scratch-coat and carving-coat approach; verify maximum lift/thickness, sag limits, and working window in its current technical documents.','For large, cantilevered, freestanding, overhead, or occupied public work, obtain project-specific structural review before fabrication.'],
      avoid:'Do not assume “lightweight mix,” foam, mesh, or adhesive makes a heavy assembly structurally safe. Do not copy a thickness limit from another product.',
      sources:[['Walttools: Tru-Pac vertical mix FAQ','https://walttools.com/faq/tru-pac-vertical-mixes/'],['Walttools: Structure Coat product information','https://walttools.com/product/structure-coat/'],['QUIKRETE: foam plastic/code guide context','https://www.quikrete.com/pdfs/iapmo-er-0455-expiration.pdf']]
    },
    {
      id:'foam', icon:'04', title:'Treat foam as a code-sensitive material', tag:'Foam & fire',
      why:'EPS/XPS and other foam plastics can be combustible. Whether a sculpted feature is decor, trim, cladding, or part of a building assembly changes the applicable requirements. Code editions and local amendments vary.',
      workflow:['Record foam type, thickness, density, coatings, adhesives, location, and whether the element is removable or part of the wall assembly.','Check the locally adopted building/fire code and the tested/listed assembly or evaluation report for that exact end use.','Use only foam-compatible adhesives and coatings listed by their makers; solvent compatibility and fire performance are separate checks.','Keep product labels, assembly details, and approval records with the project notes; consult the authority having jurisdiction where classification is unclear.'],
      avoid:'Do not assume a cement-like coating automatically creates an approved thermal barrier, or that a small decorative feature is exempt from all fire rules.',
      sources:[['2024 International Building Code, Chapter 26 (model code reference)','https://codes.iccsafe.org/content/IBC2024V2.0/chapter-26-plastic'],['2021 International Fire Code, interior finish and foam provisions','https://codes.iccsafe.org/content/IFC2021P2/chapter-8-interior-finish-decorative-materials-and-furnishings'],['QUIKRETE: foam plastic evaluation report','https://www.quikrete.com/pdfs/iapmo-er-0455-expiration.pdf']]
    },
    {
      id:'sample', icon:'05', title:'Build a first-article sample before the full wall', tag:'Color & quality control',
      why:'A professional mockup is a decision tool: it tests the actual substrate, relief scale, color sequence, seal, and final grazing light before these choices become expensive to change. This is a craft workflow recommendation, not a product-specific code rule.',
      workflow:['Make a labeled sample with the same substrate, primers, reinforcement, layers, and finish products planned for the work.','Record product name, document revision, lot, measured batch, dilution units, ambient conditions, application order, and actual elapsed times.','Photograph it under diffuse light and at the planned fixture position; note wet color and after-dry appearance.','Approve one reference panel and use it to guide the rest of the work; keep a small repair sample and recipe record.'],
      avoid:'Do not tune color from a phone photo alone. Camera white balance, light spectrum, surface moisture, sealer sheen, and viewing angle change what the image suggests.',
      sources:[['ICRI: pull-off testing and mockups','https://www.icri.org/wp-content/uploads/2023/12/CRB-May-Jun-2022.pdf#page=22'],['Kemiko: product-specific color test guidance example','https://www.kemiko.com/resources/faqs/acid-stain/'],['DOE: LED color quality and color rendering','https://www.energy.gov/cmei/ssl/led-basics']]
    },
    {
      id:'light', icon:'06', title:'Design the light and the service access together', tag:'LED integration',
      why:'A fixture that looks right on a mockup can still fail if the strip, driver, connection, environment rating, dimmer, or heat management do not match. Concealed lighting still needs a way to inspect and replace components.',
      workflow:['Choose the effect first: grazing reveals relief; washing softens texture; backlighting needs controlled light leakage. Test at the real viewing distance.','For exterior or damp work, specify luminaires, power supply, cable, connectors, and enclosures for the actual wet/damp location and use matched/listed compatible components.','Check fixture/driver ratings, dimmer compatibility, load limits, cable voltage drop, heat dissipation, and manufacturer-required clearances before concealment.','Keep drivers, junctions, and replaceable strips accessible; leave a labeled wiring/fixture map and photograph concealed routes before closing the build.','Compare actual CCT and color rendering on the approved stone sample. DOE notes CCT alone does not describe color fidelity; CRI/TM-30 and a mockup matter.'],
      avoid:'Do not bury a driver or connection permanently in foam/cement, encase an LED strip without following its thermal instructions, mix incompatible power supplies, or put ordinary landscape fixtures in pools/fountains.',
      sources:[['UL Solutions: outdoor and low-voltage lighting','https://www.ul.com/services/landscape-and-outdoor-lighting'],['DOE: LED basics, CCT and color fidelity','https://www.energy.gov/cmei/ssl/led-basics'],['DOE: enclosed fixture heat and dimmer compatibility','https://www.energy.gov/cmei/femp/purchasing-energy-efficient-light-bulbs'],['DOE: LED thermal management','https://www.energy.gov/eere/ssl/articles/led-luminaire-lifetime-recommendations-testing-and-reporting']]
    },
    {
      id:'safety', icon:'07', title:'Control dust and wet-cement contact at the source', tag:'Health & safety',
      why:'Cutting, grinding, drilling, and carving cured masonry can create respirable crystalline silica. Wet Portland-cement products are caustic and prolonged skin contact can cause serious burns.',
      workflow:['Identify the task and material before mixing or cutting; read the current SDS and applicable OSHA requirements.','Use the task-appropriate wet method or shroud/HEPA dust collection and work practices; keep dust from spreading into occupied spaces.','Wear work clothing, eye protection, and gloves suited to the SDS; keep wet cement out of boots and remove contaminated clothing promptly.','Plan cleanup, wash water, eyewash/first aid access, and disposal before the work starts; avoid dry sweeping silica dust.'],
      avoid:'A respirator alone is not a substitute for required engineering/work-practice controls. Never use a tool control method contrary to the tool maker’s instructions.',
      sources:[['OSHA: silica standard for construction','https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1153'],['OSHA: silica background and exposure controls','https://www.osha.gov/silica-crystalline/background-info'],['NIOSH: wet concrete toolbox talk','https://stacks.cdc.gov/view/cdc/157126'],['NIOSH: Portland cement hazards','https://www.cdc.gov/niosh/npg/npgd0521.html']]
    },
    {
      id:'handoff', icon:'08', title:'Close out for repair, not just the reveal photo', tag:'Inspection & maintenance',
      why:'Durable work includes records for the next repair: system documents, approved sample, hidden wiring/routes, color batches, joints, sealers, and a simple inspection plan.',
      workflow:['Walk the wall in diffuse and raking light; note cracks, loose edges, hollow areas, pinholes, runs, color mismatch, glare, and sharp trip/catch points.','Verify drainage exits, sealant joints, fixture operation, controller behavior, and access to service parts.','Save product TDS/SDS revisions, batch/lot records, drawings, photos before concealment, and repair color notes.','Set inspection intervals from the system maker and exposure; record what changed after freeze, water exposure, or fixture replacement.'],
      avoid:'Do not seal over uncured or damp work, assume a sealer prevents water-entry defects, or promise an assembly lifespan without product/system evidence.',
      sources:[['QUIKRETE: stucco system coordination and termination details','https://www.quikrete.com/pdfs/frs-guidespecification.pdf'],['Walttools: product data sheet library','https://walttools.com/resources/mixes-data-sheets/'],['UL Solutions: lighting systems and location ratings','https://www.ul.com/services/landscape-and-outdoor-lighting']]
    }
  ],
  gates: [
    ['scope','I know whether this is an adhered finish, a cladding assembly, a scenic structure, or a water feature.'],
    ['substrate','The supporting substrate, movement joints, coatings, moisture path, and attachment are documented.'],
    ['system','Each layer and accessory belongs to a compatible, documented system; current TDS/SDS are saved.'],
    ['sample','A representative, labeled sample is approved in the actual viewing light.'],
    ['safety','Silica controls, wet-cement PPE, access, cleanup, and waste handling are planned.'],
    ['foam','Foam use, coating, fire/code classification, and local approval path are checked.'],
    ['lighting','Fixture, driver, cable, controls, environment rating, heat, and service access are coordinated.'],
    ['closeout','Hidden work is photographed; joints, drainage, finish, controls, and repair notes are checked.']
  ]
};
