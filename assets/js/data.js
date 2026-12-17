/* ============================================================
   All website content lives here. Edit text, then commit.
   ============================================================ */

/* UN Sustainable Development Goals (official colours) */
window.SDGS = [
  [1, "No Poverty", "#E5243B"], [2, "Zero Hunger", "#DDA63A"], [3, "Good Health and Well-being", "#4C9F38"],
  [4, "Quality Education", "#C5192D"], [5, "Gender Equality", "#FF3A21"], [6, "Clean Water and Sanitation", "#26BDE2"],
  [7, "Affordable and Clean Energy", "#FCC30B"], [8, "Decent Work and Economic Growth", "#A21942"],
  [9, "Industry, Innovation and Infrastructure", "#FD6925"], [10, "Reduced Inequalities", "#DD1367"],
  [11, "Sustainable Cities and Communities", "#FD9D24"], [12, "Responsible Consumption and Production", "#BF8B2E"],
  [13, "Climate Action", "#3F7E44"], [14, "Life Below Water", "#0A97D9"], [15, "Life on Land", "#56C02B"],
  [16, "Peace, Justice and Strong Institutions", "#00689D"], [17, "Partnerships for the Goals", "#19486A"]
];

/* ---------- EDUCATION (from CV) ---------- */
window.EDU = [
  {
    when: "Sep 2027 – Sep 2028",
    title: "Copernicus Master in Digital Earth: Geovisualisation and Geocommunication",
    org: "Palacký University Olomouc", place: "Olomouc, Czech Republic",
    logo: "upol.png", url: "https://www.geoinformatics.upol.cz/erasmus-mundus-joint-master-degree/",
    courses: ["Systematic Geovisualisation", "Advanced Methods of Geovisualisation", "Design in Geovisualisation", "Cognitive Cartography", "Web Cartography", "Cartographic Project"]
  },
  {
    when: "Sep 2026 – Sep 2027",
    title: "Copernicus Master in Digital Earth: Geoinformatics and Earth Observation",
    org: "Paris Lodron University Salzburg", place: "Salzburg, Austria",
    logo: "plus-salzburg.png", url: "https://www.plus.ac.at/geoinformatik/",
    courses: ["Spatial Thinking and Modelling", "Systems Thinking in Spatial Representations", "GeoHumanitarian Action", "Software Development", "Advanced Remote Sensing", "Digital Earth: Big Earth Data Concepts", "Object-Based Image Analysis", "Analysis and Modelling (Remote Sensing)", "Theory and Concepts of GIScience", "Open GIS Standards"]
  },
  {
    when: "Oct 2020 – Nov 2024",
    title: "Bachelor of Technology in Geoinformation Technology",
    org: "The Technical University of Kenya", place: "Nairobi, Kenya",
    logo: "tuk-emblem.png", url: "https://tukenya.ac.ke/",
    courses: ["Web Mapping", "Geographic Information Systems A & B", "Geospatial Statistics", "Programming for GIS Applications", "Remote Sensing and Photogrammetry", "Computer Graphics"]
  }
];

/* ---------- EXPERIENCE (from CV, shortened) ---------- */
window.EXP = [
  {
    when: "Mar 2026 – Jul 2026", title: "Geographic Information Systems Consultant", org: "Esri Eastern Africa", place: "Addis Ababa, Ethiopia",
    logo: "esriea.png", url: "https://www.esriea.com/",
    pts: ["Managed Enterprise GIS databases for power infrastructure using ArcGIS Pro, ArcGIS Enterprise, and SQL Server.",
          "Developed geodatabases, GIS services, dashboards, and web applications for infrastructure monitoring and decision support.",
          "Integrated and validated field, remote sensing, and spatial data while implementing multi-user editing and GIS governance workflows.",
          "Provided GIS training, documentation, and technical support to Ethiopian Electric Power staff."]
  },
  {
    when: "Jan 2026 – Feb 2026", title: "Geographic Information Systems Analyst", org: "Nova Technologies", place: "Mogadishu, Somalia",
    logo: "nova.png", url: "https://nova-website-d3t.pages.dev/",
    pts: ["Acquired, processed, digitized, and georeferenced geospatial data and imagery using GIS and remote sensing workflows.",
          "Developed and managed PostgreSQL/PostGIS and SQL Server spatial databases.",
          "Performed spatial analysis, terrain modelling, network analysis, spatial statistics, and suitability modelling.",
          "Conducted LULC analysis and change detection using remote sensing data.",
          "Produced thematic maps, dashboards, cartographic outputs, and 3D visualizations.",
          "Developed Python, R, and ModelBuilder workflows for GIS process automation.",
          "Performed spatial data QA/QC, ensuring accuracy, integrity, standardization, and metadata compliance.",
          "Processed GPS/GNSS, UAV/drone, and remote sensing imagery for mapping and analysis.",
          "Provided GIS technical support, troubleshooting, and user assistance."]
  },
  {
    when: "June 2025 – Oct 2025", title: "Geographic Information Systems Consultant", org: "Highland Surveyors", place: "Nairobi, Kenya",
    mono: "H",
    pts: ["Processed UAV/drone imagery using Pix4D for photogrammetric mapping.",
          "Generated orthomosaics, DSMs, and DTMs from aerial imagery.",
          "Developed and managed ArcGIS Pro geodatabases for spatial data management and analysis.",
          "Performed feature extraction and digitization of buildings, roads, parcels, and cadastral features.",
          "Conducted topographic and cadastral mapping using high-resolution UAV data.",
          "Applied GCPs and georeferencing to improve positional accuracy.",
          "Integrated UAV-derived products with existing GIS datasets for land-use planning.",
          "Prepared land mutation plans and survey drawings using AutoCAD Civil 3D.",
          "Produced topographic maps, spatial datasets, and technical survey deliverables."]
  },
  {
    when: "Jan 2025 – Apr 2025", title: "Geographic Information Systems Consultant", org: "Esri Eastern Africa", place: "Addis Ababa, Ethiopia",
    logo: "esriea.png", url: "https://www.esriea.com/",
    pts: ["Supported ArcGIS Enterprise deployment and configuration (Server, Portal, Data Store, Web Adaptor).",
          "Managed enterprise GIS services, geodatabases, web maps, applications, and workflows.",
          "Developed Python and geoprocessing workflows for GIS automation.",
          "Conducted GIS research, QA/QC, testing, troubleshooting, and technical documentation.",
          "Produced maps, technical reports, and geospatial deliverables."]
  },
  {
    when: "Oct 2024 – Mar 2025", title: "Geographic Information Systems Intern", org: "United Nations Secretariat", place: "New York, United States",
    logo: "un.png", url: "https://www.un.org/",
    pts: ["Produced fact packs, reference maps, political and crime awareness maps, crisis maps, and situational awareness products for UN operations and crisis response.",
          "Developed GIS dashboards, GeoApps, and operational maps using ArcGIS Pro, ArcGIS Online, and QGIS.",
          "Integrated Sentinel-2, Landsat, and MODIS for conflict, damage, flood/drought, and climate risk analysis.",
          "Developed geodatabases and spatial workflows for conflict incidents, displacement, refugees, health facilities, and critical infrastructure.",
          "Automated geospatial processing using Python, ArcPy, Pandas, and ModelBuilder.",
          "Published feature services, web maps, and interactive applications supporting the UN Operations and Crisis Centre (UNOCC) and peacekeeping operations.",
          "Supported political, security, and crisis monitoring through geospatial analysis and rapid mapping for operational decision-making."]
  },
  {
    when: "Jul 2024 – Aug 2024", title: "GIS Data Operator Trainee Intern", org: "Digireg Kenya", place: "Nairobi, Kenya",
    logo: "digireg.png",
    pts: ["Updated and managed Kenyan County geodatabases using ArcGIS and Google Earth imagery.",
          "Performed spatial analysis for urban planning, transport, land use, and infrastructure projects.",
          "Produced thematic maps and geospatial analyses for planning and decision-making.",
          "Maintained geodatabase quality, consistency, and accessibility."]
  },
  {
    when: "Oct 2023 – Dec 2023", title: "Geographic Information Systems Intern", org: "Esri Eastern Africa", place: "Nairobi, Kenya",
    logo: "esriea.png", url: "https://www.esriea.com/",
    pts: ["Led mine stockpile reporting using GIS, imagery, 3D mapping, and volumetric analysis.",
          "Developed spatial models, 3D visualizations, and site suitability analyses for mining operations.",
          "Built ArcGIS Dashboards, Experience Builder apps, and StoryMaps for decision support.",
          "Integrated BIM and GIS using GeoBIM for mining infrastructure visualization.",
          "Applied ArcGIS Pro, Online, Business Analyst, and Survey123 across multiple sectors."]
  }
];

/* ---------- CDE ACADEMIC PROJECTS ---------- */
window.CDE = [
  {
    id: "beledweyne", sem: 1, course: "Advanced Remote Sensing", sdg: [11, 13],
    title: "Flood mapping with Sentinel-1 SAR, Beledweyne (Somalia)",
    short: "Mapped the November 2023 Shabelle River flood with pre- and post-event radar imagery.",
    aim: "Detect the flood extent despite cloud cover.",
    method: "ESA SNAP: orbit correction, calibration, speckle filtering, co-registration, backscatter ratio and threshold; final map in QGIS.",
    result: "Large flooded areas north and south of Beledweyne along the Shabelle River. VV polarisation gave the clearest result.",
    tools: ["Sentinel-1", "ESA SNAP", "QGIS"],
    images: [["beledweyne-flood-map.jpg", "Pre/post-event backscatter, ratio and flooded pixels"], ["beledweyne-study-area.jpg", "Study area"]]
  },
  {
    id: "segmentation", sem: 1, course: "Advanced Remote Sensing", sdg: [11],
    title: "Image segmentation: eCognition vs ArcGIS Pro",
    short: "Compared Multiresolution Segmentation (eCognition) with Segment Mean Shift (ArcGIS Pro) on Pléiades imagery.",
    aim: "Compare two segmentation methods on the same 2 m image.",
    method: "eCognition MRS (scale 100) vs ArcGIS Segment Mean Shift (spectral 18, spatial 15).",
    result: "Both separated buildings, water and parcels; ArcGIS Pro gave more meaningful objects here.",
    tools: ["eCognition", "ArcGIS Pro", "Pléiades"],
    images: [["seg-arcgis.jpg", "ArcGIS Pro Segment Mean Shift"], ["seg-ecognition.jpg", "eCognition Multiresolution Segmentation"]]
  },
  {
    id: "kendu", sem: 1, course: "Digital Earth: Big Earth Data Concepts", sdg: [15, 11],
    title: "Bare soil and vegetation, Kendu Bay (Kenya)",
    short: "Applied the Barren Soil Index to Sentinel-2 in the Copernicus Browser.",
    aim: "Separate bare soil, vegetation and water along Lake Victoria.",
    method: "Sentinel-2 L2A (0% cloud) with a custom script using bands B02, B04, B08 and B11.",
    result: "Bare soil concentrates around expanding settlements near the lake; farms line the shore.",
    tools: ["Copernicus Browser", "Sentinel-2", "Custom script"],
    images: [["kendu-bay-bsi.jpg", "Barren Soil Index: red soil, green vegetation, blue water"]],
    link: ["Custom script", "https://github.com/sentinel-hub/custom-scripts/blob/main/sentinel-2/barren_soil/updated_script.js"]
  },
  {
    id: "syria", sem: 1, course: "GeoHumanitarian Action · Hackathon", sdg: [13, 6],
    title: "Climate and Water in Syria: temperature 1981–2025",
    short: "Team hackathon. My part: temperature change across Syria's 14 governorates.",
    aim: "Show how temperature in Syria has changed.",
    method: "ERA5-Land processed in Google Earth Engine; maps and dashboard in ArcGIS.",
    result: "Every part of Syria warmed. Average of the 14 governorates: 17.3 °C (1981) to 19.3 °C (2025). The north-east (Al-Hasakah) warmed most, up to about +1.7 °C.",
    tools: ["Google Earth Engine", "ERA5-Land", "ArcGIS Pro", "ArcGIS Online"],
    cover: "logos/geohum.png",
    images: [["syria-warming.jpg", "Warming 2011–2025 vs 1981–2010"], ["syria-governorates-1981-2025.jpg", "Mean annual temperature by governorate: 1981 vs 2025"], ["syria-mean-1981-2010.jpg", "Mean annual temperature 1981–2010"], ["syria-mean-2011-2025.jpg", "Mean annual temperature 2011–2025"]]
  },
  {
    id: "brazil", sem: 1, course: "GeoHumanitarian Action", sdg: [11, 13],
    title: "Flood detection with Sentinel-2, Jacuí River (Brazil)",
    short: "Detected the October 2026 flood at Eldorado do Sul and compared it with May 2024.",
    aim: "Map flooded areas from optical imagery.",
    method: "Before/after Sentinel-2 composites and an automated water mask.",
    result: "Northern and western areas were most affected in 2026; the 2024 flood was far more extensive.",
    tools: ["Sentinel-2", "Python (marimo)"],
    compare: ["brazil-before.jpg", "brazil-after.jpg", "Before · 8 Sep 2026", "After · 7 Oct 2026"],
    images: [["brazil-floodmask-2026.jpg", "2026 water mask"], ["brazil-floodmask-2024.jpg", "2024 water mask"]]
  },
  {
    id: "sandona", sem: 1, course: "GeoHumanitarian Action", sdg: [3, 11],
    title: "Health-facility access and flood exposure, San Donà di Piave (Italy)",
    short: "Walking access to hospitals, and how a 100-year flood affects it.",
    aim: "Measure access to critical health facilities in normal and flood conditions.",
    method: "OpenStreetMap, openrouteservice isochrones and JRC flood hazard data in Python.",
    result: "78% of buildings are within a 60-minute walk; about 45% of walkable roads are exposed to the modelled flood.",
    tools: ["OpenStreetMap", "openrouteservice", "Python"],
    images: [["sandona-isochrones.jpg", "Walking access zones (15–60 min)"], ["sandona-facilities.jpg", "Health facilities"]]
  },
  {
    id: "piura", sem: 1, course: "GeoHumanitarian Action", sdg: [11],
    title: "Urban growth from building footprints, Piura (Peru)",
    short: "Compared building growth with population estimates, 2020–2025.",
    aim: "Find where and how fast the city is growing.",
    method: "Google Open Buildings 2.5D Temporal, Microsoft footprints and WorldPop in Earth Engine.",
    result: "Building signal grew ~8.6%/yr vs population ~1%/yr; growth concentrates on the southern outskirts.",
    tools: ["Google Earth Engine", "Python", "WorldPop"],
    images: [["piura-building-change.jpg", "Change in building signal, 2020–2023"], ["piura-height-change.jpg", "Building height change"]],
    link: ["Notebook", "https://molab.marimo.io/notebooks/nb_mTY8vu18YvrBAD42jBFCK4"]
  },
  {
    id: "aibuildings", sem: 1, course: "GeoHumanitarian Action", sdg: [11],
    title: "AI building-footprint extraction test (Nepal)",
    short: "With Ajibola Alade, tested an AI segmentation plugin for humanitarian mapping.",
    aim: "Evaluate AI building detection on very-high-resolution imagery.",
    method: "TerraLab AI Segmentation in QGIS on 0.35 m Vantor imagery, checked against OSM.",
    result: "2,041 buildings detected; overlaps still need manual quality control.",
    tools: ["QGIS", "GeoAI", "OSM"],
    images: [["ai-buildings-detect.jpg", "Detected buildings"], ["ai-buildings-qgis.jpg", "Set-up in QGIS"]]
  },
  {
    id: "infoneeds", sem: 1, course: "GeoHumanitarian Action", sdg: [3, 11],
    title: "Humanitarian information needs, flood scenario (Myanmar)",
    short: "Defined which maps decision-makers need in a flood response.",
    aim: "Link users, information needs and map products.",
    method: "Three map products (impact, health risk, assistance) and a data check with MapAction's CUSTARD framework.",
    result: "Clear data gaps identified (water contamination, disease cases) for field collection with KoboToolbox or Survey123.",
    tools: ["MapAction CUSTARD", "OSM", "WorldPop"],
    cover: "logos/geohum.png", images: []
  }
];

/* ---------- PROFESSIONAL PROJECTS ---------- */
window.PRO = [
  {
    id: "unmaps", org: "United Nations Secretariat (UNOCC)", sdg: [16],
    title: "Situational awareness and crisis maps",
    short: "Reference, land cover and crisis maps for UN fact packs and operations.",
    result: "Maps used in briefings supporting crisis response and peacekeeping.",
    tools: ["ArcGIS Pro", "QGIS", "Sentinel-2", "ACLED"],
    images: [["un-south-sudan.jpg", "South Sudan: communal violence"], ["un-sahel-conflict.jpg", "Sahel: conflict trends"], ["un-burkina-faso.jpg", "Burkina Faso: reference map"], ["un-azerbaijan.jpg", "Azerbaijan: land cover"], ["un-qatar.jpg", "Qatar: land cover"], ["un-turkiye.jpg", "Türkiye: base map"]]
  },
  {
    id: "refugees", org: "Humanitarian mapping", sdg: [10, 16],
    title: "Refugee population, Kenya",
    short: "Thematic map of refugees by camp and urban area.",
    result: "Clear overview of where refugee populations are concentrated.",
    tools: ["ArcGIS Pro", "UNHCR data"],
    images: [["kenya-refugees.jpg", "Refugee population in Kenya"]]
  },
  {
    id: "water", org: "Digital Earth Africa", sdg: [6],
    title: "Water bodies monitoring dashboard, Africa",
    short: "Dashboard of long-term surface-water observations (WOfS, Landsat, 1984–present).",
    result: "Interactive monitoring of water bodies for water resource management.",
    tools: ["ArcGIS Dashboards", "Digital Earth Africa"],
    images: [["water-dashboard.jpg", "Water bodies dashboard"]],
    link: ["Open dashboard", "https://africageoportal.maps.arcgis.com/apps/dashboards/0e83e3d848094e33bc01efb35dd82cfc"]
  },
  {
    id: "eep", org: "Esri Eastern Africa", sdg: [7, 9],
    title: "Enterprise GIS for Ethiopian Electric Power",
    short: "Geodatabases, services and dashboards for national power infrastructure.",
    result: "Multi-user enterprise GIS with governance workflows; staff trained.",
    tools: ["ArcGIS Enterprise", "ArcGIS Pro", "SQL Server"],
    images: [], art: "logos/esriea.png"
  },
  {
    id: "stockpile", org: "Esri Eastern Africa", sdg: [9, 12],
    title: "Mine stockpile volumetrics with drones and 3D",
    short: "Measured stockpiles from drone imagery and LiDAR DEMs.",
    result: "Dashboards for near-real-time stockpile inventory reporting.",
    tools: ["Drone2Map", "ArcGIS Pro", "Dashboards"],
    images: [], art: "logos/esriea.png",
    link: ["Watch presentation", "https://www.youtube.com/live/zRPBhpfC5aU"]
  }
];

/* ---------- CERTIFICATES (images in assets/img/certs, links to Google Drive) ---------- */
window.CERTS = [
  ["un_internship", "United Nations Internship Programme (UNOCC, DPPA)", "United Nations, New York", ""],
  ["gis_climate", "GIS for Climate Action", "Esri", "1_kJDyS1oLRahwQjSUnih1w4jNgvsVRDf"],
  ["imagery", "Imagery in Action", "Esri", "14mApA0vvZw5bHIY-KPFebiMnU2E-A-hM"],
  ["sds", "Spatial Data Science", "Esri", "14tG54zfC7MVwo88LhS3TqcrO8IJRmT4K"],
  ["carto", "Cartography", "Esri", "1cDFpFXp-C7aI8xOUHKXrxjA-Qbitv0Sc"],
  ["going_places", "Going Places with Spatial Analysis", "Esri", "1MhZjEb1d3wxXv3NbjzjyWvVGvWPOcq6v"],
  ["aec_bim", "Transform AEC Projects with GIS and BIM", "Esri", "1LNumD19lpIcq41Wv7GbsilEnBbTvbQ3m"],
  ["agol", "Creating and Sharing GIS Content Using ArcGIS Online", "Esri", "1KhukKEqe6gn8EJeqzokY6PIOkak2Aa8i"],
  ["deafrica", "Introduction to the Digital Earth Africa Sandbox", "Digital Earth Africa", "1KiKLs4ze0u4EwJbpFcF_eqgLNrB8XOwf"],
  ["rpat", "Remotely Piloted Aircraft Technology (RPAT)", "Virginia Tech", "1ZKDoZ100EiUADvXp5AFxjhEkd4J0bhAu"],
  ["dvac", "Data Visualization and Cartography (DVAC)", "Furman University", "1p-wGZOoi6HN3ilsjPrw9dFRrrgoMV2kJ"],
  ["fig_vcsp", "FIG Volunteer Community Surveyor Program", "FIG Young Surveyors", "190SCJ_ZzkoPnU5SVtWraDHAJo4heq9KY"],
  ["youthmappers", "Chapter Leadership (GSSA Treasurer)", "Technical University of Kenya", "1qurc04JNxfzDWTLbx6cxlH1DZYODApNP"],
  ["ym_summit", "Speaker, YouthMappers Extended Summit", "YouthMappers", "14UAie9zD0Vn1iRFA8FgJKlfbB7GXwxck"],
  ["wetlands", "Wetlands Vulnerability Analysis Training", "Makerere University / RCMRD", "1xWH0Ccijq7nDj0vjqaAVyflOtg_RM8FL"],
  ["esri_letter", "Internship Recommendation Letter", "Esri Eastern Africa", "10meVoLuPLRrAOrV9agk5xGB9aFghoc7N"]
];

/* ---------- CORE SKILLS (logos in assets/img/icons) ---------- */
window.SKILLS = [
  ["arcgispro.png", "ArcGIS Pro · Online · Enterprise · Dashboards"],
  ["qgis.png", "QGIS"],
  ["python.png", "Python · ArcPy"],
  ["r.png", "R"],
  ["postgresql.png", "PostgreSQL"],
  ["postgis.svg", "PostGIS"],
  ["gee.svg", "Google Earth Engine"],
  ["esa.png", "ESA SNAP"],
  ["copernicus.png", "Copernicus · Sentinel"]
];
