export type TabId = 'home' | 'portfolio' | 'resume' | 'research';

export interface PlateMeta {
  plateLabel: string;
  place: string;
  lat: string;
  lon: string;
  datum: string;
  rightNote: string;
}

export const PLATE_META: Record<TabId, PlateMeta> = {
  home: {
    plateLabel: 'Plate 01',
    place: 'Sabarmati Basin, Gujarat',
    lat: '23.06° N',
    lon: '72.59° E',
    datum: 'EPSG:4326 · UTM 43Q',
    rightNote: 'Hydrology · Remote Sensing · GIS',
  },
  portfolio: {
    plateLabel: 'Plate 02',
    place: 'Narmada & Tapi Basins, Gujarat',
    lat: '21.83° N',
    lon: '73.75° E',
    datum: 'Sentinel-1/2 · HEC-RAS 2D',
    rightNote: '9 Verified Projects & Tools',
  },
  resume: {
    plateLabel: 'Plate 03',
    place: 'Ahmedabad & Rajkot, Gujarat',
    lat: '23.02° N',
    lon: '72.57° E',
    datum: 'LDCE · IITGN · GEC Bhavnagar',
    rightNote: 'Education & Fieldwork',
  },
  research: {
    plateLabel: 'Plate 04',
    place: 'Zenodo & OpenAIRE Archive',
    lat: 'ORCID',
    lon: '0009-0009-1556-0899',
    datum: '2 PyPI Packages · 4 Live Apps',
    rightNote: '7 Citable Zenodo DOIs · MIT Open Source',
  },
};

export const PERSON = {
  name: 'Apurv Bharadiya',
  email: 'apurvbharadiya44@gmail.com',
  location: 'Ahmedabad & Rajkot, Gujarat, India',
  shortRole: 'Water Resources Engineering · Remote Sensing & GIS',
  heroBio:
    'Water resources engineer in Gujarat. I model floods, analyze satellite earth observation data, run subsurface GPR surveys, and build open-source Python and web tools that make hydraulic workflows faster and reproducible.',
  resumeSummary:
    'M.E. student in Water Resources Engineering at L.D. College of Engineering, Ahmedabad (Visiting Student at IIT Gandhinagar; B.E. Civil Engineering, GEC Bhavnagar). I work on flood modeling, satellite remote sensing, GPR field surveys, and open-source Python tools.',
  cvPdfPath: '/Apurv_Bharadiya_CV.pdf',
  links: {
    github: 'https://github.com/Apurv-Bharadiya',
    linkedin: 'https://www.linkedin.com/in/apurv-bharadiya',
    orcid: 'https://orcid.org/0009-0009-1556-0899',
    scholar: 'https://scholar.google.com/citations?hl=en&user=_5eaeHAAAAAJ',
    researchgate: 'https://www.researchgate.net/profile/Apurv-Bharadiya?ev=hdr_xprf',
    pypi: 'https://pypi.org/project/hydroras-kit/',
    pypiIdf: 'https://pypi.org/project/hydroidf-extreme/',
  },
};

export interface DomainCard {
  id: string;
  code: string;
  title: string;
  accent: 'cyan' | 'emerald' | 'indigo' | 'amber';
  description: string;
  metrics: string;
  stack: string[];
}

export const DOMAIN_CARDS: DomainCard[] = [
  {
    id: 'hydraulics',
    code: '01 · HYDRAULICS & CATCHMENTS',
    title: 'Flood Hydraulics & Hydrologic Modeling',
    accent: 'cyan',
    description:
      '1D/2D unsteady flood inundation modeling, rating curve generation, NRCS TR-55 rainfall-runoff sensitivity, and open-channel energy dissipation analysis.',
    metrics: 'HEC-RAS 2D HDF5 · TR-55 · 3D Flume',
    stack: ['HEC-RAS 2D', 'NRCS TR-55', 'h5py', 'Rating Curves', 'Open-Channel Flow'],
  },
  {
    id: 'remote-sensing',
    code: '02 · EARTH OBSERVATION',
    title: 'Satellite Remote Sensing & Cloud GIS',
    accent: 'emerald',
    description:
      'Cloud-native monsoon flood mapping through cloud cover using Sentinel-1 C-band SAR backscatter change detection paired with Sentinel-2 NDWI and SRTM terrain masking.',
    metrics: 'Sentinel-1 SAR · Sentinel-2 · GEE',
    stack: ['Google Earth Engine', 'Sentinel-1 SAR', 'Sentinel-2 NDWI', 'QGIS', 'SRTM 30m'],
  },
  {
    id: 'geoai',
    code: '03 · SPATIAL DATA SCIENCE',
    title: 'Spatially Validated GeoAI & Python Tools',
    accent: 'indigo',
    description:
      'Leakage-free flood susceptibility modeling with 2 km spatial block cross-validation, VIF feature pruning, and installable Python engineering packages.',
    metrics: '2 PyPI Packages · 7 Zenodo DOIs · 0.92 AUC',
    stack: ['Python', 'Spatial Block CV', 'Scikit-Learn', 'PyPI Packaging', 'MkDocs'],
  },
  {
    id: 'fieldwork',
    code: '04 · FIELD & SUBSURFACE',
    title: 'GPR Subsurface Surveys & Site Execution',
    accent: 'amber',
    description:
      'Hands-on Ground Penetrating Radar acquisition, processing, and client reporting across India, plus high-rise structural execution, BBS verification, and M50 concrete QC.',
    metrics: '>5,000 sq. m. GPR · 85–90% Accuracy',
    stack: ['GPR Surveying', 'Subsurface Mapping', 'BBS Excel', 'M50 Concrete QC', 'IS Codes'],
  },
];

export interface FieldNote {
  id: string;
  tag: string;
  accent: 'amber' | 'cyan' | 'emerald';
  title: string;
  org: string;
  location: string;
  period: string;
  highlight: string;
  summary: string;
  deliverables: string[];
}

export const FIELD_NOTES: FieldNote[] = [
  {
    id: 'geocarte-note',
    tag: 'SUBSURFACE GPR',
    accent: 'amber',
    title: 'Multi-Site Ground Penetrating Radar Surveys',
    org: 'GeoCarte Radar Technology Pvt. Ltd.',
    location: 'IIT Gandhinagar · 5+ Sites Across India',
    period: 'Apr – Aug 2025',
    highlight: '>5,000 sq. m. surveyed · 85–90% interpretation accuracy',
    summary:
      'Planned field grid layouts, acquired radargrams, processed subsurface reflections, and delivered 10+ end-to-end technical client reports for utility and foundation mapping.',
    deliverables: ['Grid Layout & Acquisition', 'Radargram Processing', 'Client Survey Reports'],
  },
  {
    id: 'psp-note',
    tag: 'STRUCTURAL QA / QC',
    accent: 'cyan',
    title: 'GIFT City Commercial High-Rise Execution (G+15 + 3B)',
    org: 'PSP Projects Limited',
    location: 'GIFT City, Gandhinagar',
    period: 'Jan – Apr 2025',
    highlight: '2.33 lakh sq. ft. · M50 concrete & PT/SP beams',
    summary:
      'Supervised reinforcement and formwork alignment for post-tensioned beams and shear walls, verified Bar Bending Schedules in MS Excel, and coordinated slump and cube testing.',
    deliverables: ['PT / SP Beam Supervision', 'BBS Verification', 'M50 Concrete QC'],
  },
  {
    id: 'iitgn-shc-note',
    tag: 'ACADEMIC & TOWER FIELDWORK',
    accent: 'emerald',
    title: 'IIT Gandhinagar Exchange & Titanium World Tower (G+42)',
    org: 'IIT Gandhinagar & SHC Projects Pvt. Ltd.',
    location: 'Gandhinagar & Ahmedabad',
    period: 'Jan – Jul 2024',
    highlight: '6th Sem Visiting Student · 42-floor tower site training',
    summary:
      'Completed a competitive visiting semester in Civil Engineering at IIT Gandhinagar followed by summer site training on planning, resources, and safety at Titanium World Tower.',
    deliverables: ['IITGN Civil Exchange', 'High-Rise Planning', 'Site Safety Compliance'],
  },
];

export interface PortfolioItem {
  id: string;
  kind: 'project' | 'tool';
  categories: ('water' | 'gis' | 'field')[];
  accent: 'cyan' | 'emerald' | 'indigo' | 'amber';
  title: string;
  locationDate: string;
  summary: string;
  problem: string;
  myRole: string;
  outcome: string;
  tools: string;
  linkLabel: string;
  linkUrl: string;
  secondaryLabel?: string;
  secondaryUrl?: string;
  citeKey?: 'hydroidf' | 'hydroras' | 'geoai' | 'hydroearth' | 'hydrorunoff' | 'hydralab' | 'hub';
  iconType: 'sar' | 'ras' | 'geoai' | 'runoff' | 'jump' | 'gpr' | 'structure' | 'hub';
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'hydroearth',
    kind: 'tool',
    categories: ['water', 'gis'],
    accent: 'emerald',
    title: 'HydroEarth-Explorer',
    locationDate: 'Earth Engine · 2026',
    summary:
      'Maps monsoon floods and surface water right in the browser using Sentinel-1 radar and Sentinel-2 imagery.',
    problem:
      'Heavy monsoon clouds block optical satellites during peak floods, delaying rapid inundation mapping across river basins.',
    myRole:
      'Built the full Google Earth Engine JavaScript pipeline combining Sentinel-1 C-band SAR backscatter change detection (Δσ⁰ VV), Sentinel-2 NDWI, and SRTM 30 m slope masking.',
    outcome:
      'Live browser app on Google Earth Engine servers—generates basin flood extents in seconds with zero GIS software install.',
    tools: 'Google Earth Engine · Sentinel-1 SAR · Sentinel-2 · SRTM DEM',
    linkLabel: 'Launch app',
    linkUrl: 'https://apurv44-wre.projects.earthengine.app/view/hydroearth-explorer',
    secondaryLabel: 'GitHub',
    secondaryUrl: 'https://github.com/Apurv-Bharadiya/HydroEarth-Explorer',
    iconType: 'sar',
    citeKey: 'hydroearth',
  },
  {
    id: 'hydroidf-extreme',
    kind: 'tool',
    categories: ['water', 'gis'],
    accent: 'cyan',
    title: 'HydroIDF-Extreme',
    locationDate: 'Web App + PyPI v1.0.0 · 2026',
    summary:
      'Storm-Radar flood frequency workbench (Gumbel, LP3, GEV L-Moments) with 95% CI bands, climate-adjusted IDF/DDF curves, Alternating Block hyetographs, and Mann-Kendall trend tests.',
    problem:
      'Hydrologists often juggle separate spreadsheets for extreme-value fitting, climate-change IDF scaling, Mann-Kendall trend testing, and HEC-HMS/SWMM storm hyetographs.',
    myRole:
      'Engineered both the interactive React/TypeScript browser workbench (with Smart CSV Column Mapper & SVG/PDF reports) and the companion PyPI Python library & CLI (pip install hydroidf-extreme).',
    outcome:
      'Live web workbench on GitHub Pages, published on PyPI (v1.0.0), and archived with Zenodo DOI 10.5281/zenodo.25045926.',
    tools: 'Python · PyPI · React · GEV L-Moments · IDF/DDF · Hyetograph',
    linkLabel: 'Launch workbench',
    linkUrl: 'https://apurv-bharadiya.github.io/HydroIDF-Extreme/',
    secondaryLabel: 'PyPI v1.0.0',
    secondaryUrl: 'https://pypi.org/project/hydroidf-extreme/',
    citeKey: 'hydroidf',
    iconType: 'runoff',
  },
  {
    id: 'hydroras-kit',
    kind: 'tool',
    categories: ['water', 'gis'],
    accent: 'cyan',
    title: 'HydroRAS-Kit',
    locationDate: 'PyPI v1.0.1 · 2026',
    summary:
      'Python package that reads HEC-RAS 2D HDF5 files to create flood hazard maps and rating curves automatically.',
    problem:
      'Post-processing multiple USACE HEC-RAS 2D storm runs manually inside RAS Mapper is repetitive and slow.',
    myRole:
      'Designed, coded, tested, and published the open-source Python CLI and API using h5py, NumPy, SciPy, and Pandas, with automated MkDocs Material documentation.',
    outcome:
      'Published live on PyPI (pip install hydroras-kit v1.0.1) with Zenodo archival DOI 10.5281/zenodo.25002180.',
    tools: 'Python · HEC-RAS 2D · h5py · SciPy · MkDocs',
    linkLabel: 'View on PyPI',
    linkUrl: 'https://pypi.org/project/hydroras-kit/',
    secondaryLabel: 'Docs',
    secondaryUrl: 'https://apurv-bharadiya.github.io/HydroRAS-Kit/',
    citeKey: 'hydroras',
    iconType: 'ras',
  },
  {
    id: 'geoai-flood',
    kind: 'project',
    categories: ['water', 'gis'],
    accent: 'indigo',
    title: 'Urban Flood Susceptibility GeoAI',
    locationDate: 'Zenodo Note · 2026',
    summary:
      'Open flood-risk ML benchmark using spatial block validation (0.92 ROC-AUC) with a 3-page technical note and Colab notebook.',
    problem:
      'Standard random train/test splits leak nearby pixels in flood mapping, making ML accuracy look artificially high.',
    myRole:
      'Created a 100% reproducible synthetic urban catchment benchmark (N = 2,000, 12 predictors), ran iterative VIF pruning (< 5.0), and compared 5-fold 2 km Spatial Block CV vs. Random CV.',
    outcome:
      '0.9218 (LogReg) / 0.9201 (RF) Spatial CV ROC-AUC · Published as a 3-page IEEE-style Technical Note (Zenodo DOI 10.5281/zenodo.25004670).',
    tools: 'Python · Spatial Block CV · VIF · Google Colab · LaTeX',
    linkLabel: 'Open Colab',
    linkUrl:
      'https://colab.research.google.com/github/Apurv-Bharadiya/urban-flood-susceptibility-geoai/blob/main/notebooks/demo_geoai_pipeline.ipynb',
    secondaryLabel: 'Read PDF',
    secondaryUrl: 'https://doi.org/10.5281/zenodo.25004670',
    citeKey: 'geoai',
    iconType: 'geoai',
  },
  {
    id: 'hydrorunoff-lab',
    kind: 'tool',
    categories: ['water'],
    accent: 'cyan',
    title: 'HydroRunoff-Lab',
    locationDate: 'Web App · 2026',
    summary:
      'Interactive rainfall-runoff simulator showing how urbanization changes peak flood flows using NRCS TR-55.',
    problem:
      'Students and engineers often treat Curve Number runoff equations as static spreadsheets rather than interactive physical systems.',
    myRole:
      'Built a browser-based NRCS TR-55 solver in TypeScript & React with live hydrograph charts comparing natural vs. urban catchments.',
    outcome:
      'Live web simulator on GitHub Pages for instant runoff sensitivity and peak-flow exploration.',
    tools: 'NRCS TR-55 · React · TypeScript',
    linkLabel: 'Open simulator',
    linkUrl: 'https://apurv-bharadiya.github.io/HydroRunoff-Lab/',
    secondaryLabel: 'GitHub',
    secondaryUrl: 'https://github.com/Apurv-Bharadiya/HydroRunoff-Lab',
    citeKey: 'hydrorunoff',
    iconType: 'runoff',
  },
  {
    id: 'hydralab-3d',
    kind: 'tool',
    categories: ['water'],
    accent: 'emerald',
    title: 'HydraLab-3D',
    locationDate: '3D WebGL · 2026',
    summary:
      'Real-time 3D open-channel hydraulic jump simulator that calculates sequent depth and energy loss live.',
    problem:
      'Visualizing how Froude number drives supercritical-to-subcritical jump regimes and head loss is hard from 2D textbook sketches alone.',
    myRole:
      'Engineered an interactive Three.js 3D flume solving Belanger sequent depth and specific energy dissipation in real time.',
    outcome:
      'Deployed live on GitHub Pages and archived with Zenodo DOI 10.5281/zenodo.24976221.',
    tools: 'Three.js · Open-Channel Hydraulics · TypeScript',
    linkLabel: 'Launch 3D lab',
    linkUrl: 'https://apurv-bharadiya.github.io/HydraLab-3D-Hydraulic-Jump-Simulator/',
    secondaryLabel: 'GitHub',
    secondaryUrl: 'https://github.com/Apurv-Bharadiya/HydraLab-3D-Hydraulic-Jump-Simulator',
    citeKey: 'hydralab',
    iconType: 'jump',
  },
  {
    id: 'geocarte-gpr',
    kind: 'project',
    categories: ['gis', 'field'],
    accent: 'amber',
    title: 'Multi-Site Subsurface GPR Surveys',
    locationDate: 'IIT Gandhinagar · 2025',
    summary:
      'Ran Ground Penetrating Radar surveys across 5+ sites in India (>5,000 sq. m.) at GeoCarte Radar Technology with 85–90% interpretation accuracy.',
    problem:
      'Infrastructure and geotechnical teams need non-destructive subsurface mapping before excavation or foundation work.',
    myRole:
      'As Graduate Engineer Trainee, managed 10+ end-to-end tasks from field survey grid layout and radar acquisition to data processing and client reports.',
    outcome:
      'Covered 5,000+ sq. m. across 5+ sites with 85–90% preliminary GPR interpretation accuracy.',
    tools: 'GPR Surveying · Subsurface Mapping · Technical Reports',
    linkLabel: 'LinkedIn',
    linkUrl: 'https://www.linkedin.com/in/apurv-bharadiya',
    iconType: 'gpr',
  },
  {
    id: 'gift-city-highrise',
    kind: 'project',
    categories: ['field'],
    accent: 'amber',
    title: 'GIFT City High-Rise Construction (G+15)',
    locationDate: 'GIFT City · 2025',
    summary:
      'Assisted site execution, Bar Bending Schedules, and M50 concrete quality checks on a 2.33 lakh sq. ft. tower at PSP Projects.',
    problem:
      'Complex commercial high-rise structures with Post-Tensioned (PT) and Shear Plate (SP) beams require tight reinforcement and concrete quality control.',
    myRole:
      'Supervised reinforcement & formwork alignment, verified BBS estimations in MS Excel, and coordinated IS-code slump and cube tests up to M50.',
    outcome:
      'Supported daily execution across lift cores and PT slab zones on a 2.33 lakh sq. ft. G+15 + 3-basement project.',
    tools: 'Site Supervision · Bar Bending Schedules · IS Code QC',
    linkLabel: 'LinkedIn',
    linkUrl: 'https://www.linkedin.com/in/apurv-bharadiya',
    iconType: 'structure',
  },
  {
    id: 'hydro-resource-hub',
    kind: 'tool',
    categories: ['water', 'gis'],
    accent: 'indigo',
    title: 'Hydro-Resource-Hub',
    locationDate: 'Zenodo DOI · 2026',
    summary:
      'Curated open directory of hydrology datasets, GIS scripts, and flood modeling references for students and engineers.',
    problem:
      'Water engineering students spend hours hunting across scattered portals for reliable DEMs, rainfall datasets, and hydraulic references.',
    myRole:
      'Curated, organized, and published a structured open-source reference repository for hydrology and geospatial workflows.',
    outcome:
      'Public GitHub knowledge base archived with Zenodo DOI 10.5281/zenodo.19315068.',
    tools: 'Open Data · Hydrology · GIS',
    linkLabel: 'Browse hub',
    linkUrl: 'https://github.com/Apurv-Bharadiya/Hydro-Resource-Hub',
    citeKey: 'hub',
    iconType: 'hub',
  },
];

export interface ResumePlace {
  id: string;
  name: string;
  coords: [number, number];
  role: string;
  period: string;
  detail: string;
}

export const RESUME_PLACES: ResumePlace[] = [
  {
    id: 'ldce',
    name: 'Ahmedabad',
    coords: [23.0338, 72.5466],
    role: 'M.E. Water Resources · L.D. College of Engineering',
    period: '2025 – 2027',
    detail:
      'Postgraduate research in hydraulics, flood modeling, and RS & GIS; also interned at SHC Projects (Titanium World Tower).',
  },
  {
    id: 'iitgn',
    name: 'IIT Gandhinagar',
    coords: [23.2114, 72.6842],
    role: 'GeoCarte Radar Technology (GET) & Visiting Student',
    period: '2024 – 2025',
    detail:
      'Completed 5,000+ sq. m. GPR subsurface surveys across 5+ sites and 6th-semester visiting study at IIT Gandhinagar.',
  },
  {
    id: 'giftcity',
    name: 'GIFT City',
    coords: [23.162, 72.6836],
    role: 'Student Intern · PSP Projects Limited',
    period: 'Jan – Apr 2025',
    detail:
      'Structural site execution, PT/SP beams, Bar Bending Schedules, and M50 concrete QC on a G+15 commercial tower.',
  },
  {
    id: 'bhavnagar',
    name: 'Bhavnagar',
    coords: [21.7566, 72.1269],
    role: 'B.E. Civil Engineering · GEC Bhavnagar (8.23 CGPA)',
    period: '2022 – 2025',
    detail:
      'Civil engineering degree (GTU), selected for IIT Gandhinagar Visiting Student program, and qualified Gujarat PGCET 2025.',
  },
  {
    id: 'rajkot',
    name: 'Rajkot',
    coords: [22.3039, 70.8022],
    role: 'Diploma in Civil Engineering · GP Rajkot',
    period: '2019 – 2022',
    detail:
      'Home base and diploma alma mater; completed a Water Resource Management pilot project.',
  },
];

export const EXPERIENCE = [
  {
    role: 'Graduate Engineer Trainee (GET)',
    org: 'GeoCarte Radar Technology Pvt. Ltd.',
    location: 'IIT Gandhinagar, Gujarat',
    period: 'Apr – Aug 2025',
    bullets: [
      'Ran Ground Penetrating Radar (GPR) surveys at 5+ sites across India covering over 5,000 sq. m.',
      'Managed 10+ tasks from field layout and data processing to client reports, reaching 85–90% interpretation accuracy.',
    ],
  },
  {
    role: 'Student Intern',
    org: 'PSP Projects Limited',
    location: 'GIFT City, Gandhinagar',
    period: 'Jan – Apr 2025',
    bullets: [
      'Assisted site execution on a 2.33 lakh sq. ft. commercial high-rise (G+15 with 3 basements), covering PT/SP beams and shear walls.',
      'Checked Bar Bending Schedules (BBS) in Excel and coordinated M50 concrete slump and cube testing with QC.',
    ],
  },
  {
    role: 'Summer Intern',
    org: 'SHC Projects Private Limited',
    location: 'Ahmedabad, Gujarat',
    period: 'Jun – Jul 2024',
    bullets: [
      'Trained on high-rise construction methods, planning, and site safety at Titanium World Tower (G+42 with 4 basements).',
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'M.E., Water Resources Engineering',
    school: 'L.D. College of Engineering (LDCE), Ahmedabad',
    period: '2025 – 2027',
    note: 'ASCE Student Chapter Member · Hydraulics, Remote Sensing & GIS.',
  },
  {
    degree: 'B.E., Civil Engineering (8.23 CGPA)',
    school: 'Government Engineering College (GEC), Bhavnagar',
    period: '2022 – 2025',
    note: 'Selected as Visiting Student at IIT Gandhinagar · Qualified Gujarat PGCET (2025).',
  },
  {
    degree: 'Visiting Student — Civil Engineering (6th Semester)',
    school: 'Indian Institute of Technology (IIT) Gandhinagar',
    period: 'Jan – May 2024',
    note: 'One-semester academic exchange in Civil Engineering.',
  },
  {
    degree: 'Diploma in Civil Engineering',
    school: 'Government Polytechnic Rajkot',
    period: '2019 – 2022',
    note: 'Completed Water Resource Management pilot project.',
  },
];

export const CERTIFICATIONS = [
  'Student Member, National Society of Professional Engineers (NSPE, since 2023)',
  'Member, ASCE Student Chapter — L.D. College of Engineering',
  'Mastering Structural Basics & Stability — Civilera (Mar 2024, ID: 8401361-jQHWqPvlg)',
  'Google Workspace for Education Fundamentals — Google Skillshop (Mar 2024, ID: 276350270)',
  'Fundamentals of Building Information Modeling (BIM) · AutoCAD · Advanced Excel',
];

export const RESEARCH_PUBLICATIONS = [
  {
    id: 'hydroidf',
    type: 'Web Workbench & PyPI · Zenodo',
    year: '2026',
    title: 'HydroIDF-Extreme (v1.0.0) — Flood Frequency, Climate-Adjusted IDF/DDF & Hyetograph Toolkit',
    venue: 'PyPI (pip install hydroidf-extreme) · GitHub Pages Storm-Radar Workbench',
    doi: '10.5281/zenodo.25045926',
    doiUrl: 'https://doi.org/10.5281/zenodo.25045926',
    extraLabel: 'Live App',
    extraUrl: 'https://apurv-bharadiya.github.io/HydroIDF-Extreme/',
    citeKey: 'hydroidf' as const,
  },
  {
    id: 'geoai',
    type: 'Technical Note · Zenodo & OpenAIRE',
    year: '2026',
    title: 'Urban Flood Susceptibility Mapping with Spatially Validated GeoAI',
    venue: 'Dept. of Water Resources Engineering, LDCE Ahmedabad (Zenodo Community)',
    doi: '10.5281/zenodo.25004670',
    doiUrl: 'https://doi.org/10.5281/zenodo.25004670',
    extraLabel: 'Colab Notebook',
    extraUrl:
      'https://colab.research.google.com/github/Apurv-Bharadiya/urban-flood-susceptibility-geoai/blob/main/notebooks/demo_geoai_pipeline.ipynb',
    citeKey: 'geoai' as const,
  },
  {
    id: 'hydroras',
    type: 'Python Package · PyPI & Zenodo',
    year: '2026',
    title: 'HydroRAS-Kit (v1.0.1) — HEC-RAS 2D HDF5 Post-Processing Toolkit',
    venue: 'PyPI (pip install hydroras-kit) · MkDocs Documentation',
    doi: '10.5281/zenodo.25002180',
    doiUrl: 'https://doi.org/10.5281/zenodo.25002180',
    extraLabel: 'PyPI Package',
    extraUrl: 'https://pypi.org/project/hydroras-kit/',
    citeKey: 'hydroras' as const,
  },
  {
    id: 'hydroearth',
    type: 'Earth Engine App · Zenodo',
    year: '2026',
    title: 'HydroEarth-Explorer — Cloud-Native Sentinel-1 SAR & Sentinel-2 Flood Screening App',
    venue: 'Google Earth Engine & Zenodo Archive',
    doi: '10.5281/zenodo.24988717',
    doiUrl: 'https://doi.org/10.5281/zenodo.24988717',
    extraLabel: 'Live GEE App',
    extraUrl: 'https://apurv44-wre.projects.earthengine.app/view/hydroearth-explorer',
    citeKey: 'hydroearth' as const,
  },
  {
    id: 'hydrorunoff',
    type: 'Hydrology Simulator · Zenodo',
    year: '2026',
    title: 'HydroRunoff-Lab — Interactive NRCS TR-55 Urban Rainfall-Runoff Simulator',
    venue: 'GitHub Pages Web App & Zenodo Archive',
    doi: '10.5281/zenodo.24987479',
    doiUrl: 'https://doi.org/10.5281/zenodo.24987479',
    extraLabel: 'Live App',
    extraUrl: 'https://apurv-bharadiya.github.io/HydroRunoff-Lab/',
    citeKey: 'hydrorunoff' as const,
  },
  {
    id: 'hydralab',
    type: '3D Simulator · Zenodo',
    year: '2026',
    title: 'HydraLab-3D — Interactive Open-Channel Hydraulic Jump Simulator',
    venue: 'GitHub Pages WebGL App & Zenodo Archive',
    doi: '10.5281/zenodo.24976221',
    doiUrl: 'https://doi.org/10.5281/zenodo.24976221',
    extraLabel: 'Live 3D App',
    extraUrl: 'https://apurv-bharadiya.github.io/HydraLab-3D-Hydraulic-Jump-Simulator/',
    citeKey: 'hydralab' as const,
  },
  {
    id: 'hub',
    type: 'Resource Directory · Zenodo',
    year: '2026',
    title: 'Hydro-Resource-Hub — Open Water Resources & GeoAI Directory',
    venue: 'GitHub & Zenodo Archive',
    doi: '10.5281/zenodo.19315068',
    doiUrl: 'https://doi.org/10.5281/zenodo.19315068',
    extraLabel: 'GitHub Repo',
    extraUrl: 'https://github.com/Apurv-Bharadiya/Hydro-Resource-Hub',
    citeKey: 'hub' as const,
  },
];

export const BIBTEX: Record<string, { title: string; code: string }> = {
  hydroidf: {
    title: 'HydroIDF-Extreme (v1.0.0)',
    code: `@software{bharadiya_2026_hydroidf_extreme,
  author    = {Bharadiya, Apurv},
  title     = {{HydroIDF-Extreme: Flood Frequency Analysis, Climate-Adjusted IDF/DDF Curves & Alternating Block Hyetograph Toolkit}},
  version   = {v1.0.0},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.25045926},
  url       = {https://doi.org/10.5281/zenodo.25045926}
}`,
  },
  hydroearth: {
    title: 'HydroEarth-Explorer (GEE)',
    code: `@software{bharadiya_2026_hydroearth,
  author    = {Bharadiya, Apurv},
  title     = {{HydroEarth-Explorer: Cloud-Native Sentinel-1 SAR & Sentinel-2 Surface Water Screening App}},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.24988717},
  url       = {https://doi.org/10.5281/zenodo.24988717}
}`,
  },
  hydrorunoff: {
    title: 'HydroRunoff-Lab (NRCS TR-55)',
    code: `@software{bharadiya_2026_hydrorunoff,
  author    = {Bharadiya, Apurv},
  title     = {{HydroRunoff-Lab: Interactive NRCS TR-55 Rainfall-Runoff Simulator}},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.24987479},
  url       = {https://doi.org/10.5281/zenodo.24987479}
}`,
  },
  geoai: {
    title: 'Urban Flood Susceptibility GeoAI Technical Note',
    code: `@techreport{bharadiya_2026_geoai_flood,
  author      = {Bharadiya, Apurv},
  title       = {{Urban Flood Susceptibility Mapping with Spatially Validated GeoAI: A Reproducible Benchmark Pipeline}},
  institution = {Department of Water Resources Engineering, L.D. College of Engineering, Ahmedabad},
  year        = {2026},
  publisher   = {Zenodo},
  doi         = {10.5281/zenodo.25004670},
  url         = {https://doi.org/10.5281/zenodo.25004670}
}`,
  },
  hydroras: {
    title: 'HydroRAS-Kit (v1.0.1)',
    code: `@software{bharadiya_2026_hydroraskit,
  author    = {Bharadiya, Apurv},
  title     = {{HydroRAS-Kit: Python Toolkit for HEC-RAS 2D HDF5 Post-Processing, Flood Hazard Classification & Rating Curves}},
  version   = {v1.0.1},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.25002180},
  url       = {https://doi.org/10.5281/zenodo.25002180}
}`,
  },
  hydralab: {
    title: 'HydraLab-3D Hydraulic Jump Simulator',
    code: `@software{bharadiya_2026_hydralab3d,
  author    = {Bharadiya, Apurv},
  title     = {{HydraLab-3D: Interactive 3D Open-Channel Hydraulic Jump Simulator}},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.24976221},
  url       = {https://doi.org/10.5281/zenodo.24976221}
}`,
  },
  hub: {
    title: 'Hydro-Resource-Hub',
    code: `@misc{bharadiya_2026_hydroresourcehub,
  author    = {Bharadiya, Apurv},
  title     = {{Hydro-Resource-Hub: Curated Open-Source Water Resources & GeoAI Directory}},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.19315068},
  url       = {https://doi.org/10.5281/zenodo.19315068}
}`,
  },
};
