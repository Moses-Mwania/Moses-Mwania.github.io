/* Project data for the portfolio.
   To add a project: copy one block, change the text, put images in assets/img/. */
window.PROJECTS = [
  {
    id: "beledweyne",
    title: "Flood extent mapping with Sentinel-1 SAR: Beledweyne, Somalia",
    course: "Advanced Remote Sensing · B3",
    cat: ["rs", "hum"],
    tag: "Radar / SAR",
    date: "Dec 2026",
    summary: "Mapped the November 2023 Shabelle River flood using pre- and post-event Sentinel-1 radar, which sees through the rain clouds that blind optical satellites.",
    tools: ["ESA SNAP", "QGIS", "Sentinel-1 GRD", "Copernicus Data Space"],
    images: [
      ["beledweyne-flood-map.jpg", "Final map: pre-event (27 Sep 2023) vs post-event (14 Nov 2023) VV backscatter, backscatter ratio and candidate flooded pixels."],
      ["beledweyne-study-area.jpg", "Study area: Beledweyne, Hiraan region, central Somalia."],
      ["beledweyne-snap-stack.jpg", "Co-registered image stack in ESA SNAP (VV and VH, both dates)."]
    ],
    facts: [["Study area", "Beledweyne, Hiraan, Somalia"], ["Data", "Sentinel-1 IW GRD, VV + VH"], ["Dates", "27 Sep 2023 → 14 Nov 2023"], ["Output", "10 m flood mask, UTM WGS84"]],
    body: `
      <h4>Why this matters</h4>
      <p>Between October and November 2023, Beledweyne experienced some of the worst floods on record. Floods happen in the rainy season, when clouds hide the ground from optical satellites. Radar (Sentinel-1) sends its own microwave signal and sees through clouds, so it is the go-to sensor for flood emergencies.</p>
      <h4>Workflow (ESA SNAP → QGIS)</h4>
      <ul>
        <li>Searched the Copernicus Data Space Ecosystem (Sentinel-1, C-SAR, Level-1 GRD, VV/VH) and picked two scenes from the same relative orbit (track 35).</li>
        <li>Applied precise orbit files, subset the scenes and masked them to the study-area shapefile.</li>
        <li>Radiometric calibration to σ⁰ (sigma nought) and a Lee Sigma speckle filter (7×7 window).</li>
        <li>DEM-assisted co-registration, so every pixel lines up on both dates.</li>
        <li>Change detection with a post/pre backscatter ratio. Water is a smooth, mirror-like surface, so backscatter drops sharply where land becomes flooded. Then a histogram-based threshold produced binary flood masks.</li>
        <li>Range-Doppler terrain correction (10 m, UTM), exported to GeoTIFF and finished the map in QGIS.</li>
      </ul>
      <h4>Result</h4>
      <p>Large flooded areas appear north and south of Beledweyne along the Shabelle River. VV polarisation gave a clearer, less noisy flood signal than VH, so VV was used for the final product.</p>`,
    reflect: "This was my first full SAR processing chain from raw data to a finished map. The most useful lesson was the limits: in the town itself, buildings hide water from the radar, so urban flooding is underestimated. Next time I would validate against UNOSAT or cloud-free Sentinel-2, add more dates to follow the flood over time, and combine the extent with population data to estimate who was affected."
  },
  {
    id: "syria",
    title: "How has Syria's climate changed? Temperature 1981–2025",
    course: "GeoHumanitarian Action · Hackathon",
    cat: ["hum", "rs", "code"],
    tag: "Climate · Interactive",
    live: true,
    date: "Dec 2026",
    summary: "My part of the team hackathon 'Climate and Water in Syria'. Processed 45 years of ERA5-Land temperature in Google Earth Engine and built maps and a dashboard in ArcGIS. Explore it live above.",
    tools: ["Google Earth Engine", "ERA5-Land", "ArcGIS Pro", "ArcGIS Online", "Dashboards"],
    images: [],
    facts: [["Data", "ERA5-Land monthly 2 m temperature (~9 km)"], ["Period", "1981–2010 vs 2011–2025"], ["Units", "14 governorates (FAO GAUL)"], ["Team", "Climate group (5 students)"]],
    body: `
      <h4>Research question</h4>
      <p>How has the climate in Syria evolved, and how will it evolve in the coming decades? The Climate team split the work: temperature (me), precipitation, extreme events and seasonal changes.</p>
      <h4>What I did</h4>
      <ul>
        <li>Wrote a Google Earth Engine script that aggregates ERA5-Land monthly temperature into yearly means per governorate (1981–2025), plus "before" (1981–2010) and "now" (2011–2025) climate maps and a warming map (now minus before).</li>
        <li>Brought the outputs into ArcGIS Pro, published them as hosted layers, and built an ArcGIS Dashboard with a governorate selector, trend chart and a warming ranking.</li>
      </ul>
      <h4>Key findings</h4>
      <ul>
        <li>Every governorate warmed. The national average rose by about <b>+1.1 °C</b> between the two periods, a trend of roughly <b>+0.5 °C per decade</b>.</li>
        <li>The north-east warmed most (Hassakeh +1.4 °C; Aleppo, Raqqa and Idleb about +1.25 °C). The coast warmed least (Tartous, Lattakia about +1.0 °C).</li>
      </ul>
      <h4>Honest caveats</h4>
      <ul>
        <li>The periods are unequal (a 30-year normal vs 15 years), so the "now" period carries more year-to-year noise.</li>
        <li>2011 is a humanitarian reference point (the start of the conflict), not a climate breakpoint.</li>
        <li>Few weather stations reported after 2011, which is why I used reanalysis data. Simple averages of governorates, not area-weighted.</li>
      </ul>`,
    reflect: "I learned to move between tools: Earth Engine for heavy processing, ArcGIS for publishing and communication. The hardest part was not the code but making sure the message was honest, for example not implying that climate caused the conflict. Whether the 2006–2010 drought contributed to it is debated in the literature."
  },
  {
    id: "brazil",
    title: "Flood detection with Sentinel-2: Jacuí River, Brazil (2026 vs 2024)",
    course: "GeoHumanitarian Action · Assignment 5",
    cat: ["rs", "hum"],
    tag: "Optical / Sentinel-2",
    date: "Nov 2026",
    summary: "Detected the October 2026 flood at Eldorado do Sul with Sentinel-2, then compared it with the catastrophic May 2024 flood in the same place.",
    tools: ["Sentinel-2 L2A", "Python (marimo)", "Automated water masking", "True/false colour"],
    compare: ["brazil-before.jpg", "brazil-after.jpg", "Before · 8 Sep 2026", "After · 7 Oct 2026"],
    images: [
      ["brazil-floodmask-2026.jpg", "2026: RGB and automated water/land/cloud mask."],
      ["brazil-floodmask-2024.jpg", "2024: same area during the May 2024 disaster: far more extensive flooding."]
    ],
    facts: [["Area", "Eldorado do Sul, Rio Grande do Sul"], ["Event", "Jacuí River flood, Oct 2026"], ["Cloud cover", "9% on the post-event image"], ["Bonus", "Comparison with May 2024"]],
    body: `
      <h4>Approach</h4>
      <p>Selected cloud-free Sentinel-2 Level-2A scenes before and after the flood, produced true-colour and false-colour composites and an automated water mask (land / water / cloud).</p>
      <h4>What I found</h4>
      <ul>
        <li>About one week passed between flood onset (late September) and the first suitable image (7 October).</li>
        <li>The northern and western parts of the area and their settlements were most affected in 2026.</li>
        <li>Comparing with May 2024 shows how much worse that event was: almost the whole area was under water.</li>
      </ul>
      <h4>Sentinel-2 for floods</h4>
      <p>10 m resolution separates river channels from flooded fields, and the 5-day revisit is good for before/after comparison. But clouds are the main problem. Better-documented recent floods (for example in Haiti) were unusable because of cloud cover.</p>`,
    reflect: "This assignment showed me directly why radar matters, and it is part of why I chose to go deeper into SAR (see the Beledweyne project). My recommendation: fuse Sentinel-2 with Sentinel-1 and a DEM to find low-lying areas at risk."
  },
  {
    id: "westbank",
    title: "Hackathon: settlements and population in the West Bank",
    course: "GeoHumanitarian Action · Hackathon",
    cat: ["hum"],
    tag: "Team poster · A0",
    date: "Nov 2026",
    summary: "Context-group contribution to a class hackathon: an A0 poster and a spatiotemporal analysis of population distribution in Hebron Governorate, 2020–2026.",
    tools: ["ArcGIS Pro", "WorldPop Global2 (R2025A)", "Cartography", "PowerPoint"],
    images: [
      ["westbank-poster.jpg", "Team A0 poster (Context group)."],
      ["hebron-population.jpg", "Spatiotemporal population distribution in Hebron Governorate, 2020–2026 (WorldPop, ~100 m)."]
    ],
    facts: [["Area", "West Bank, Palestine"], ["Data", "WorldPop Global2, admin boundaries"], ["Format", "A0 poster + presentation"], ["Team", "T. Rodovitis, Z. Zeid, C. Henarath, M. Mwania"]],
    body: `
      <h4>The task</h4>
      <p>In a one-day hackathon, groups analysed different aspects of settlements in the West Bank. Our Context group set the geographic and demographic background for the other teams.</p>
      <h4>My contribution</h4>
      <ul>
        <li>Produced the Hebron population series: seven yearly maps (2020–2026) on the same colour scale, so growth hotspots can be compared across years.</li>
        <li>Contributed to the team poster and the final presentation.</li>
      </ul>`,
    reflect: "Working fast in a team under time pressure, with a sensitive topic, taught me to agree on a shared style early and to keep maps neutral and well sourced."
  },
  {
    id: "sandona",
    title: "Health-facility access and 100-year flood exposure: San Donà di Piave, Italy",
    course: "GeoHumanitarian Action · Assignment 3",
    cat: ["hum", "code"],
    tag: "OSM · Accessibility",
    date: "Oct 2026",
    summary: "How many people can walk to a hospital within an hour, and how does a 100-year flood change that? OpenStreetMap, openrouteservice isochrones and JRC flood hazard data.",
    tools: ["OpenStreetMap", "openrouteservice (HeiGIT)", "Python (marimo)", "GeoPandas", "JRC / CEMS flood data"],
    images: [
      ["sandona-isochrones.jpg", "Walking access zones (15–60 min) around the three critical health facilities."],
      ["sandona-facilities.jpg", "Health facilities and built environment from OpenStreetMap."]
    ],
    facts: [["Buildings", "15,155 (OSM)"], ["Within 60 min walk", "78.2%"], ["Exposed to flood", "~45% of walkable road segments"], ["Critical facilities", "3 (hospital & clinics)"]],
    body: `
      <h4>Questions</h4>
      <ol style="padding-left:20px">
        <li>How accessible are the critical health facilities for the city's inhabitants?</li>
        <li>How does this change if a 100-year flood happens as modelled?</li>
      </ol>
      <h4>Results</h4>
      <ul>
        <li>11,855 of 15,155 buildings (78.2%) are within a 60-minute walk of a critical facility; 32% are within 15 minutes.</li>
        <li>In the flood scenario, 5,949 buildings touch flood-category pixels only, and 43.8% of buildings inside the 60-minute zone are potentially exposed.</li>
        <li>1,935 of 4,266 walkable road segments (45.4%) intersect the flood hazard: a real risk for reaching care.</li>
      </ul>
      <h4>Being careful with interpretation</h4>
      <p>These numbers show potential exposure, not confirmed inundation or loss of access. One raster class (category 0) could not be confirmed from the documentation, so I reported it separately instead of assuming it meant "safe".</p>`,
    reflect: "The analysis itself was quick, but writing it up made me think about uncertainty: what the data can and cannot claim. Next step: flood-aware routing for pharmacies, which I left as an open question."
  },
  {
    id: "piura",
    title: "Urban growth from building footprints: Piura, Peru",
    course: "GeoHumanitarian Action · Assignment 2",
    cat: ["hum", "code", "rs"],
    tag: "Buildings · Population",
    date: "Oct 2026",
    summary: "Compared building growth from Google Open Buildings 2.5D Temporal with WorldPop population estimates to see where and how fast Piura is growing.",
    tools: ["Google Earth Engine", "Python (marimo)", "Google Open Buildings 2.5D", "Microsoft Building Footprints", "WorldPop"],
    images: [
      ["piura-building-change.jpg", "Change in detected building signal, 2020–2023 (purple = increase)."],
      ["piura-height-change.jpg", "Estimated building-height change, 2020–2023 (m)."],
      ["piura-footprints.jpg", "Microsoft Building Footprints in the study area (91,941 buildings)."]
    ],
    facts: [["Buildings", "91,941 footprints"], ["Building signal", "+28% (2020–2023), ~8.6%/yr"], ["Population", "+5.3% (2020–2025), ~1%/yr"], ["Notebook", "marimo (public)"]],
    links: [["Open the marimo notebook", "https://molab.marimo.io/notebooks/nb_mTY8vu18YvrBAD42jBFCK4"]],
    body: `
      <h4>Findings</h4>
      <ul>
        <li>The building signal grew much faster (about 8.6% per year) than population estimates (about 1% per year). They measure different things over different periods, so the comparison is indicative only.</li>
        <li>Growth is concentrated on the outskirts, especially to the south. The city centre is stable.</li>
        <li>Height change hints at vertical development, but height alone does not prove growth in building volume.</li>
      </ul>`,
    reflect: "My first project in marimo notebooks with Earth Engine in Python. It taught me to be precise when comparing datasets that measure different things."
  },
  {
    id: "aibuildings",
    title: "Testing AI building-footprint extraction for humanitarian mapping",
    course: "GeoHumanitarian Action · Assignment 4",
    cat: ["hum", "rs"],
    tag: "GeoAI",
    date: "Nov 2026",
    summary: "With Ajibola Alade, tested the TerraLab AI Segmentation plugin in QGIS on 0.35 m Vantor imagery of Nepal, following a structured test protocol.",
    tools: ["QGIS", "TerraLab AI Segmentation 3.6", "Vantor imagery (0.35 m)", "OSM validation"],
    images: [
      ["ai-buildings-detect.jpg", "AI Segmentation reviewing detections with a confidence threshold."],
      ["ai-buildings-qgis.jpg", "Setting up the detection in QGIS over the area of interest."]
    ],
    facts: [["Detections", "2,041 buildings"], ["Overlaps", "647 overlapping polygons"], ["Rating", "4 / 5 for ease of use"], ["Team", "with Ajibola Alade"]],
    body: `
      <h4>Test protocol</h4>
      <ul>
        <li><b>Accuracy:</b> 2,041 buildings at a 30% confidence threshold, compared against OSM.</li>
        <li><b>Outline quality:</b> polygons follow visible structures well, but 647 overlaps need cleaning.</li>
        <li><b>Licence:</b> free tier, but large areas require the Pro version, and it needs internet (cloud processing).</li>
        <li><b>Trust:</b> results must be validated before use in humanitarian operations.</li>
      </ul>`,
    reflect: "AI speeds up mapping a lot, but it doesn't replace human quality control. In a humanitarian setting, a wrong building count means wrong aid estimates."
  },
  {
    id: "segmentation",
    title: "Image segmentation: eCognition MRS vs ArcGIS Mean Shift",
    course: "Advanced Remote Sensing · B3",
    cat: ["rs"],
    tag: "OBIA",
    date: "Nov 2026",
    summary: "Compared two segmentation approaches on 2 m Pléiades imagery: Multiresolution Segmentation in eCognition and Segment Mean Shift in ArcGIS Pro.",
    tools: ["eCognition", "ArcGIS Pro", "Pléiades 2 m RGB-NIR"],
    images: [
      ["seg-ecognition.jpg", "eCognition Multiresolution Segmentation (scale 100, shape 0.1, compactness 0.5)."],
      ["seg-arcgis.jpg", "ArcGIS Pro Segment Mean Shift (spectral 18, spatial 15, min size 20 px)."]
    ],
    facts: [["Imagery", "Pléiades, 2 m, RGB + NIR"], ["eCognition", "Scale 100 · Shape 0.1 · Comp. 0.5"], ["ArcGIS", "Spectral 18 · Spatial 15 · Min 20 px"], ["Bands", "4-1-2 (NIR-R-G)"]],
    body: `
      <h4>Comparison</h4>
      <p>Both methods separated buildings, water and land parcels, but with different object sizes and shapes. In this test, ArcGIS Pro produced segments closer to meaningful real-world objects.</p>`,
    reflect: "Segmentation parameters change the results a lot, and there is no single right answer. It depends on which objects you want. This is the base for object-based image analysis (OBIA), which I continue in Spatial Image Analysis."
  },
  {
    id: "kendu",
    title: "Bare soil and vegetation with the Barren Soil Index: Kendu Bay, Kenya",
    course: "Digital Earth: Big Earth Data · B3",
    cat: ["rs", "code"],
    tag: "Copernicus Browser",
    date: "Nov 2026",
    summary: "Used a Sentinel Hub custom script in the Copernicus Browser to separate bare soil, vegetation and water on Lake Victoria's shore.",
    tools: ["Copernicus Browser", "Sentinel-2 L2A", "Custom script (JavaScript)", "BSI"],
    images: [
      ["kendu-bay-bsi.jpg", "Barren Soil Index: red = bare soil, green = vegetation, blue = water."],
      ["kendu-bay-browser.jpg", "Analysis set-up in the Copernicus Browser."]
    ],
    links: [["The custom script on GitHub", "https://github.com/sentinel-hub/custom-scripts/blob/main/sentinel-2/barren_soil/updated_script.js"]],
    facts: [["Area", "Kendu Bay, Lake Victoria, Kenya"], ["Image", "Sentinel-2 L2A, 28 Aug 2026, 0% cloud"], ["Bands", "B02, B04, B08, B11"], ["Why here", "Fishing town growing toward the lake"]],
    body: `
      <h4>How the script works</h4>
      <p>It combines blue (B02), red (B04), near-infrared (B08) and short-wave infrared (B11). SWIR separates dry soil from moist surfaces and NIR highlights vegetation. Bare soil appears red, vegetation green, water blue.</p>
      <h4>Observations</h4>
      <p>Bare soil concentrates around the lake where settlements are expanding, with farms along the shoreline, which fits a town growing through fishing and tourism.</p>`,
    reflect: "A good example of analysis-ready data: no downloading or preprocessing, straight to insight. Related exercise: I compared how ESA (Sen2Cor) and Theia (MAJA) produce Sentinel-2 Level-2A data."
  },
  {
    id: "malaria",
    title: "Research proposal: Sentinel-1 radar for village-level malaria early warning",
    course: "GeoHumanitarian Action · Paper review",
    cat: ["rs", "hum"],
    tag: "Research design",
    date: "Dec 2026",
    summary: "Building on Evans et al. (2025, Malaria Journal): can cloud-independent radar indicators of rice-field flooding improve 3-month malaria forecasts in Madagascar?",
    tools: ["Sentinel-1", "Sentinel-2", "Google Earth Engine", "R-INLA", "QGIS"],
    images: [],
    facts: [["Area", "Ifanadiana District, Madagascar"], ["Units", "195 communities (fokontany)"], ["Model", "Bayesian spatio-temporal (INLA)"], ["Duration", "~16 weeks"]],
    body: `
      <h4>The gap</h4>
      <p>The SMALLER early warning system uses Sentinel-2 water and vegetation indices, but the rainy season (Nov–Apr) is both the cloudiest period and the malaria peak, so optical data goes missing exactly when it is needed.</p>
      <h4>Research questions</h4>
      <ul>
        <li>Can Sentinel-1 backscatter track rice-field flooding through the rainy season without gaps?</li>
        <li>How well do radar water indicators agree with optical MNDWI in clear-sky months?</li>
        <li>Does radar reduce forecast error, especially in the rainy season?</li>
        <li>How much skill do environmental variables add beyond seasonality alone?</li>
      </ul>
      <h4>Design</h4>
      <p>Reproduce the published model first, then swap only the satellite inputs through a model ladder (M1–M5), evaluated with rolling-origin forecasts (MAE, Spearman ρ, CRPS).</p>`,
    reflect: "This connects two things I care about: radar remote sensing and humanitarian impact. Writing a proposal taught me to design a fair test, changing one thing at a time so any improvement can be credited to radar. AI assistance was used for parts of the drafting and is acknowledged in the proposal."
  },
  {
    id: "python",
    title: "Python for GIS: from first scripts to a suitability model",
    course: "Practice Software Development (GIS) · B5",
    cat: ["code"],
    tag: "Python · Try it",
    date: "Oct–Dec 2026",
    summary: "Weekly Python exercises: conditionals, loops, functions and raster-style analysis. Below is my solar-panel suitability script turned into a live calculator.",
    tools: ["Python"],
    images: [],
    facts: [["Topics", "Conditionals, loops, functions"], ["Spatial", "Hemisphere logic, raster loops, GPS tracks"], ["Highlight", "Solar suitability model"], ["Scripts", "9"]],
    body: `
      <h4>Try my suitability model</h4>
      <p>The original script scores slope, sunshine hours and latitude, and adds the scores into a suitability class. Move the sliders:</p>
      <div class="calc">
        <label>Slope (°) <input type="range" id="cSlope" min="0" max="60" value="20"><output id="oSlope">20</output></label>
        <label>Sunshine (h/yr) <input type="range" id="cSun" min="100" max="3500" step="50" value="2000"><output id="oSun">2000</output></label>
        <label>Latitude (°) <input type="range" id="cLat" min="-60" max="60" value="0"><output id="oLat">0</output></label>
      </div>
      <div class="result" id="cRes">–</div>
      <h4>Part of the original code</h4>
<pre class="code">slope_score = 1 if 0 &lt; slope &lt;= 45 else 2

if sunshine &gt; 1500:   sunshine_score = 1
elif sunshine &gt; 500:  sunshine_score = 2
else:                 sunshine_score = 3

if -15 &lt; lat &lt; 15:                  lat_score = 1
elif 15 &lt;= abs(lat) &lt; 30:          lat_score = 2
else:                              lat_score = 3

final_score = lat_score + sunshine_score + slope_score</pre>
      <p class="muted" style="font-size:14px">Other exercises: hemisphere classification from coordinates, averaging elevation over a raster grid with nested loops, and parsing a GPS track of cow positions.</p>`,
    reflect: "I already used Python at work (ArcPy, automation), but this course made me write cleaner, more general code: functions with default arguments, input checks and readable logic. Next step is turning scripts like this into reusable tools."
  },
  {
    id: "infoneeds",
    title: "Humanitarian information needs: flood scenario, Myanmar",
    course: "GeoHumanitarian Action · Assignment 1",
    cat: ["hum"],
    tag: "Information management",
    date: "Oct 2026",
    summary: "Defined who needs which maps in a flood response near Shwedaung, designed three map products, and checked data availability with MapAction's CUSTARD framework.",
    tools: ["MapAction CUSTARD", "Sentinel-2", "OSM", "WorldPop", "KoboToolbox / Survey123"],
    images: [],
    facts: [["Scenario", "Flooding near Shwedaung, Myanmar"], ["Users", "NGO head, health officer, MEAL officer"], ["Products", "Impact, health risk, assistance maps"], ["Framework", "CUSTARD (MapAction)"]],
    body: `
      <h4>From users to maps</h4>
      <ul>
        <li><b>Head of NGO</b> → flood impact map (extent, settlements, population, displacement, roads)</li>
        <li><b>Health officer</b> → health risk map (contaminated water sources, facilities)</li>
        <li><b>MEAL officer</b> → assistance coverage map (households reached, gaps)</li>
      </ul>
      <p>Each information layer was checked for Coordinates, Units, Source, Triangulation, Absent values, Restrictions and Date (CUSTARD). Gaps such as water contamination and disease cases need field collection with KoboToolbox or Survey123.</p>`,
    reflect: "This was very close to my UN work: a map is only useful if it answers a decision-maker's question. Starting from the user, not the data, is the habit I want to keep."
  }
];

/* Earlier professional work (before the master's) */
window.EARLIER = [
  { img: "un-south-sudan.jpg", cap: "South Sudan: communal violence trends (UNOCC)" },
  { img: "un-sahel-conflict.jpg", cap: "Sahel: conflict trends analysis (UNOCC, ACLED)" },
  { img: "un-burkina-faso.jpg", cap: "Burkina Faso: reference map (UNOCC)" },
  { img: "un-azerbaijan.jpg", cap: "Azerbaijan: land cover map (UNOCC)" },
  { img: "un-qatar.jpg", cap: "Qatar: land cover map (UNOCC)" },
  { img: "un-turkiye.jpg", cap: "Türkiye: base map (UNOCC)" },
  { img: "kenya-refugees.jpg", cap: "Kenya: refugee population by camp and urban area" },
  { img: "water-dashboard.jpg", cap: "Digital Earth Africa water bodies dashboard", link: "https://africageoportal.maps.arcgis.com/apps/dashboards/0e83e3d848094e33bc01efb35dd82cfc" }
];
