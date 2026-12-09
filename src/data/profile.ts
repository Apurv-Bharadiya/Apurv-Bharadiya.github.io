export interface StudySite {
  id: string;
  shortLabel: string;
  coords: [number, number];
  color: string;
  badge: string;
  title: string;
  basin: string;
  summary: string;
  sensors: string;
  method: string;
  findings: string;
  tools: string[];
  links: { label: string; url: string; primary?: boolean }[];
}

export interface CaseStudy {
  id: string;
  category: ('hydrology' | 'remote-sensing' | 'geoai-python')[];
  domainLine: string;
  year: string;
  title: string;
  summary: string;
  geospatialOrData: { label: string; text: string };
  modelingOrMethod: { label: string; text: string };
  outcome: string;
  tools: string[];
  links: { label: string; url: string; primary?: boolean }[];
  citeKey?: 'hydroras' | 'geoai' | 'hydralab' | 'hub';
  hasBeforeAfter?: boolean;
  visualType: 'slider' | 'terminal' | 'metrics' | 'hydrograph';
}

export interface TimelineItem {
  period: string;
  category: string;
  title: string;
  institution: string;
  description: string;
  doiUrl?: string;
  doiLabel?: string;
}

/**
 * CENTRALIZED PROFILE CONFIGURATION
 * Update your email, B.E. Civil details, internships, certifications,
 * and drop your PDF into public/Apurv_Bharadiya_CV.pdf to customize instantly.
 */
export const PROFILE = {
  name: 'Apurv Bharadiya',
  role: 'Water Resources Engineer · Remote Sensing & GIS',
  location: 'Ahmedabad, Gujarat, India',
  headlineIntro: 'Water resources engineer in Ahmedabad.',
  headlineStatement:
    'I model flood hydraulics and satellite hydrology, and turn the slow, manual parts of that work into tested Python and GeoAI tools.',
  // Optional: set your direct email here (e.g. 'yourname@gmail.com')
  email: '',
  // Drop your resume PDF at public/Apurv_Bharadiya_CV.pdf to enable direct PDF download
  cvPdfPath: '/Apurv_Bharadiya_CV.pdf',
  links: {
    github: 'https://github.com/Apurv-Bharadiya',
    linkedin: 'https://www.linkedin.com/in/apurv-bharadiya',
    orcid: 'https://orcid.org/0009-0009-1556-0899',
    scholar: 'https://scholar.google.com/citations?hl=en&user=_5eaeHAAAAAJ',
    researchgate: 'https://www.researchgate.net/profile/Apurv-Bharadiya?ev=hdr_xprf',
    pypi: 'https://pypi.org/project/hydroras-kit/',
    hydrorasDocs: 'https://apurv-bharadiya.github.io/HydroRAS-Kit/',
  },
};

export const QUICK_STATS = [
  { value: '6+', label: 'Open-Source Tools', sub: 'MIT licensed · reproducible code' },
  { value: '03', label: 'Live Browser & GEE Apps', sub: 'Earth Engine · React · Three.js' },
  { value: '04', label: 'Citable Zenodo DOIs', sub: 'OpenAIRE & ORCID synchronized' },
  { value: 'v1.0.1', label: 'PyPI Package Live', sub: 'pip install hydroras-kit' },
];

export const STUDY_SITES: StudySite[] = [
  {
    id: 'sabarmati-geoai',
    shortLabel: 'Sabarmati · GeoAI',
    coords: [23.06, 72.59],
    color: '#00B4D8',
    badge: 'GeoAI · Spatial Block CV',
    title: 'Urban Flood Susceptibility GeoAI (v1.1.0)',
    basin: 'Subhash Bridge, Sabarmati Basin (30,680 km²) · 23.0600° N, 72.5900° E',
    summary:
      'Reproducible machine learning benchmark proving how 5-fold Spatial Block CV eliminates spatial leakage compared to random splits in urban flood susceptibility mapping.',
    sensors:
      'Synthetic 10 km × 10 km urban catchment benchmark (N = 2,000, 12 hydro-geomorphic predictors: Elevation, TWI, Slope, Impervious %, Drainage Distance).',
    method:
      'Iterative VIF pruning (11 retained factors ≤ 2.74), 2 km Spatial Block CV across Logistic Regression, Random Forest, and Gradient Boosted Trees.',
    findings:
      'Spatial CV ROC-AUC: 0.9218 (LogReg), 0.9201 (RF), 0.9177 (GBDT). Top permutation drivers: Elevation (0.116), TWI (0.057), Impervious % (0.033).',
    tools: ['Python', 'Spatial Block CV', 'VIF Analysis', 'Google Colab', 'Zenodo DOI'],
    links: [
      {
        label: 'Run in Colab',
        url: 'https://colab.research.google.com/github/Apurv-Bharadiya/urban-flood-susceptibility-geoai/blob/main/notebooks/demo_geoai_pipeline.ipynb',
        primary: true,
      },
      { label: 'Technical Note DOI', url: 'https://doi.org/10.5281/zenodo.25004670' },
      { label: 'GitHub', url: 'https://github.com/Apurv-Bharadiya/urban-flood-susceptibility-geoai' },
    ],
  },
  {
    id: 'dharoi-gee',
    shortLabel: 'Dharoi · GEE SAR',
    coords: [24.0, 72.85],
    color: '#2EC4B6',
    badge: 'Remote Sensing · GEE',
    title: 'HydroEarth-Explorer (v1.0.0)',
    basin: 'Dharoi Dam, Upper Sabarmati (CWC Site #5) · 24.0000° N, 72.8500° E',
    summary:
      'Cloud-native Google Earth Engine web application for monsoon surface-water extraction, Sentinel-1 SAR flood change detection, and terrain-masked basin screening.',
    sensors:
      'Sentinel-1 C-band SAR (IW GRD VV/VH), Sentinel-2 MSI (NDWI/MNDWI), and SRTM 30 m Digital Elevation Model.',
    method:
      'Speckle-filtered pre/post-event backscatter change detection (Δσ⁰ VV) with slope masking and on-the-fly inundation area calculation in GEE.',
    findings:
      'Delivers zero-install cloud flood screening in seconds directly inside any browser, overcoming heavy monsoon cloud cover.',
    tools: ['Google Earth Engine', 'Sentinel-1 SAR', 'Sentinel-2 NDWI', 'SRTM DEM'],
    links: [
      {
        label: 'Launch GEE App',
        url: 'https://apurv44-wre.projects.earthengine.app/view/hydroearth-explorer',
        primary: true,
      },
      { label: 'GitHub', url: 'https://github.com/Apurv-Bharadiya/HydroEarth-Explorer' },
    ],
  },
  {
    id: 'narmada-ras',
    shortLabel: 'Narmada · HydroRAS-Kit',
    coords: [21.8303, 73.7472],
    color: '#00B4D8',
    badge: 'HEC-RAS 2D · PyPI v1.0.1',
    title: 'HydroRAS-Kit Python Toolkit',
    basin: 'Sardar Sarovar Reach, Narmada Basin (88,000 km²) · 21.8303° N, 73.7472° E',
    summary:
      'Production Python CLI and library automating USACE HEC-RAS 2D .p01.hdf post-processing, ARR 2019 / DEFRA flood hazard zoning, and stage-discharge rating curves.',
    sensors:
      'USACE HEC-RAS 2D unstructured mesh HDF5 plan files (maximum depth, velocity, water surface elevation, hydrographs).',
    method:
      'Direct HDF5 array extraction via h5py & NumPy, vectorized H1–H6 hazard classification, and SciPy power-law stage-discharge calibration.',
    findings:
      'Published on PyPI (pip install hydroras-kit v1.0.1) with automated MkDocs Material documentation and Zenodo DOI 10.5281/zenodo.25002180.',
    tools: ['Python', 'h5py', 'SciPy', 'HEC-RAS 2D', 'PyPI', 'MkDocs'],
    links: [
      { label: 'PyPI Package', url: 'https://pypi.org/project/hydroras-kit/', primary: true },
      { label: 'Docs', url: 'https://apurv-bharadiya.github.io/HydroRAS-Kit/' },
      { label: 'GitHub', url: 'https://github.com/Apurv-Bharadiya/HydroRAS-Kit' },
    ],
  },
  {
    id: 'tapi-runoff',
    shortLabel: 'Tapi · Runoff & 3D Flow',
    coords: [21.2482, 73.5894],
    color: '#2EC4B6',
    badge: 'TR-55 & Open-Channel 3D',
    title: 'HydroRunoff-Lab & HydraLab-3D',
    basin: 'Ukai Dam Reach, Tapi Basin (62,225 km²) · 21.2482° N, 73.5894° E',
    summary:
      'Interactive browser-based engineering labs for NRCS TR-55 SCS-CN rainfall-runoff hydrographs and 3D WebGL open-channel hydraulic jump energy dissipation.',
    sensors:
      'Parametric catchment Curve Numbers (CN), storm hyetographs, and open-channel Froude number / sequent depth regimes.',
    method:
      'Real-time TypeScript numerical solvers modeling urbanization peak-flow shifts and Belanger sequent depth / specific energy loss.',
    findings:
      'Two live GitHub Pages engineering simulators with real-time parameter sensitivity and archival Zenodo DOI 10.5281/zenodo.24976221.',
    tools: ['NRCS TR-55', 'Three.js 3D', 'TypeScript', 'React', 'Hydraulics'],
    links: [
      {
        label: 'HydroRunoff-Lab',
        url: 'https://apurv-bharadiya.github.io/HydroRunoff-Lab/',
        primary: true,
      },
      {
        label: 'HydraLab-3D',
        url: 'https://apurv-bharadiya.github.io/HydraLab-3D-Hydraulic-Jump-Simulator/',
      },
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'hydroearth',
    category: ['remote-sensing', 'hydrology'],
    domainLine: 'Remote Sensing, Flood Monitoring',
    year: '2026',
    title: 'HydroEarth-Explorer',
    summary:
      'Cloud-native Google Earth Engine web app for rapid monsoon flood extent mapping and surface-water dynamics across cloud-obscured river basins.',
    geospatialOrData: {
      label: 'Geospatial & Sensors',
      text: 'Combines Sentinel-1 C-band SAR (IW GRD VV/VH), Sentinel-2 MSI (NDWI/MNDWI), and SRTM 30 m DEM slope masking.',
    },
    modelingOrMethod: {
      label: 'Workflow',
      text: 'Speckle-filtered pre/post-event backscatter change detection (Δσ⁰ VV < −3.0 dB) with live basin water-area summarization.',
    },
    outcome: 'Live zero-install Earth Engine cloud app for instant flood screening.',
    tools: ['Google Earth Engine', 'Sentinel-1 SAR', 'Sentinel-2', 'SRTM DEM', 'JavaScript'],
    links: [
      {
        label: 'Launch GEE App',
        url: 'https://apurv44-wre.projects.earthengine.app/view/hydroearth-explorer',
        primary: true,
      },
      { label: 'GitHub', url: 'https://github.com/Apurv-Bharadiya/HydroEarth-Explorer' },
    ],
    hasBeforeAfter: true,
    visualType: 'slider',
  },
  {
    id: 'hydroras',
    category: ['hydrology', 'geoai-python'],
    domainLine: 'Hydraulic Modeling, Python Automation',
    year: '2026',
    title: 'HydroRAS-Kit (PyPI v1.0.1)',
    summary:
      'Installable Python CLI and API that turns repetitive USACE HEC-RAS 2D .p01.hdf post-processing into reproducible scripts and publication-ready outputs.',
    geospatialOrData: {
      label: 'Engineering Data',
      text: 'Direct extraction of unstructured 2D mesh max depth, velocity, WSE, and boundary hydrographs from HEC-RAS HDF5 plan files.',
    },
    modelingOrMethod: {
      label: 'Modeling & Automation',
      text: 'Vectorized ARR 2019 / DEFRA H1–H6 flood hazard classification and SciPy power-law stage-discharge rating curves.',
    },
    outcome: 'Published on PyPI (pip install hydroras-kit) with MkDocs Material docs and Zenodo DOI.',
    tools: ['Python', 'HEC-RAS 2D', 'h5py', 'SciPy', 'Pandas', 'MkDocs'],
    links: [
      { label: 'PyPI Package', url: 'https://pypi.org/project/hydroras-kit/', primary: true },
      { label: 'Documentation', url: 'https://apurv-bharadiya.github.io/HydroRAS-Kit/' },
      { label: 'GitHub', url: 'https://github.com/Apurv-Bharadiya/HydroRAS-Kit' },
    ],
    citeKey: 'hydroras',
    visualType: 'terminal',
  },
  {
    id: 'geoai-flood',
    category: ['geoai-python', 'remote-sensing'],
    domainLine: 'GeoAI, Spatial Validation',
    year: '2026',
    title: 'Urban Flood Susceptibility GeoAI',
    summary:
      'End-to-end spatial machine learning benchmark showing how 5-fold Spatial Block CV prevents spatial autocorrelation leakage in urban flood susceptibility mapping.',
    geospatialOrData: {
      label: 'Benchmark Design',
      text: '100% reproducible synthetic 10 km × 10 km urban catchment (N = 2,000, 12 predictors: Elevation, TWI, Slope, Impervious %, Drainage Distance).',
    },
    modelingOrMethod: {
      label: 'Validation Pipeline',
      text: 'Iterative VIF collinearity pruning (all 11 retained factors ≤ 2.74) + 2 km Spatial Block CV comparing LogReg, RF, and GBDT.',
    },
    outcome: '0.9218 LogReg / 0.9201 RF Spatial CV ROC-AUC · 3-page IEEE-style Technical Note on Zenodo & Colab.',
    tools: ['Python', 'Spatial Block CV', 'VIF Analysis', 'Google Colab', 'LaTeX'],
    links: [
      {
        label: 'Run in Colab',
        url: 'https://colab.research.google.com/github/Apurv-Bharadiya/urban-flood-susceptibility-geoai/blob/main/notebooks/demo_geoai_pipeline.ipynb',
        primary: true,
      },
      { label: 'Technical Note', url: 'https://doi.org/10.5281/zenodo.25004670' },
      { label: 'GitHub', url: 'https://github.com/Apurv-Bharadiya/urban-flood-susceptibility-geoai' },
    ],
    citeKey: 'geoai',
    visualType: 'metrics',
  },
  {
    id: 'runoff-hydralab',
    category: ['hydrology'],
    domainLine: 'Hydrology & Open-Channel Hydraulics',
    year: '2025–2026',
    title: 'HydroRunoff-Lab & HydraLab-3D',
    summary:
      'Two interactive browser engineering simulators for NRCS TR-55 rainfall-runoff hydrographs and 3D WebGL open-channel hydraulic jumps.',
    geospatialOrData: {
      label: 'Hydrology',
      text: 'NRCS TR-55 SCS-CN peak discharge and lag-time sensitivity comparing pre-urban vs. post-urban land cover scenarios.',
    },
    modelingOrMethod: {
      label: '3D Hydraulics',
      text: 'Real-time Belanger sequent depth, Froude regime classification, and specific energy dissipation rendered in Three.js.',
    },
    outcome: 'Live interactive labs on GitHub Pages with citable Zenodo DOI (10.5281/zenodo.24976221).',
    tools: ['NRCS TR-55', 'TypeScript', 'React', 'Three.js', 'Open-Channel Flow'],
    links: [
      { label: 'HydroRunoff-Lab', url: 'https://apurv-bharadiya.github.io/HydroRunoff-Lab/', primary: true },
      {
        label: 'HydraLab-3D',
        url: 'https://apurv-bharadiya.github.io/HydraLab-3D-Hydraulic-Jump-Simulator/',
      },
    ],
    citeKey: 'hydralab',
    visualType: 'hydrograph',
  },
];

export const SKILL_PILLARS = [
  {
    title: 'Hydrological & Hydraulic Modeling',
    accent: 'hydro' as const,
    items: [
      'USACE HEC-RAS (1D / 2D & HDF5)',
      'HEC-HMS & NRCS TR-55 (SCS-CN)',
      'SWAT Watershed Modeling',
      'EPANET & Open-Channel Flow',
      'Flood Hazard Zoning (ARR / DEFRA)',
    ],
  },
  {
    title: 'GIS & Remote Sensing Platforms',
    accent: 'ndvi' as const,
    items: [
      'Google Earth Engine (GEE)',
      'QGIS & Hydro-Terrain Analysis',
      'ArcGIS Pro / Spatial Analyst',
      'ESA SNAP (SAR Processing)',
      'DEM / TWI & Catchment Delineation',
    ],
  },
  {
    title: 'Programming & Spatial Data Science',
    accent: 'hydro' as const,
    items: [
      'Python (h5py, SciPy, Pandas, GeoPandas)',
      'Rasterio, Xarray & Spatial Block CV',
      'TypeScript, React, Leaflet & Three.js',
      'SQL / PostGIS & R Analytics',
      'GitHub Actions CI/CD & MkDocs',
    ],
  },
  {
    title: 'Earth Observation Datasets',
    accent: 'ndvi' as const,
    items: [
      'Sentinel-1 C-Band SAR (IW GRD)',
      'Sentinel-2 MSI (NDWI / MNDWI / NDVI)',
      'SRTM 30 m & FABDEM Terrain',
      'Landsat 8 / 9 & MODIS',
      'GPM IMERG & CHIRPS Rainfall',
    ],
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    period: 'Present · Postgraduate',
    category: 'Education',
    title: 'M.E. in Water Resources Engineering',
    institution: 'L.D. College of Engineering (LDCE), Ahmedabad, Gujarat',
    description:
      'Postgraduate specialization in computational hydraulics, flood-risk modeling, remote sensing & GIS terrain analysis, and open-source hydrological software engineering.',
  },
  {
    period: '2026 · Technical Note',
    category: 'Research & Open Science',
    title: 'Urban Flood Susceptibility Mapping with Spatially Validated GeoAI',
    institution: 'Dept. of Water Resources Engineering, LDCE Zenodo Community (OpenAIRE)',
    description:
      'Published 3-page IEEE-style Technical Note and interactive Colab pipeline demonstrating iterative VIF pruning and 5-fold Spatial Block CV on a reproducible urban catchment benchmark.',
    doiUrl: 'https://doi.org/10.5281/zenodo.25004670',
    doiLabel: 'DOI: 10.5281/zenodo.25004670',
  },
  {
    period: '2026 · Software Release',
    category: 'Open-Source Package',
    title: 'Published hydroras-kit v1.0.1 on PyPI',
    institution: 'Python Package Index & MkDocs Material Documentation',
    description:
      'Released an installable Python toolkit and CLI for USACE HEC-RAS 2D HDF5 flood hazard classification and stage-discharge rating curves with automated GitHub Actions publishing.',
    doiUrl: 'https://doi.org/10.5281/zenodo.25002180',
    doiLabel: 'DOI: 10.5281/zenodo.25002180',
  },
  {
    period: 'Undergraduate',
    category: 'Education',
    title: 'B.E. in Civil Engineering',
    institution: 'Gujarat Technological University (Update college & years in src/data/profile.ts)',
    description:
      'Core foundation in fluid mechanics, open-channel hydraulics, hydrology, surveying, and civil infrastructure design.',
  },
];

export const FIELD_NOTES = [
  {
    code: 'NOTE 01',
    tag: 'Spatial Validation',
    title: 'Why Random Splits Overstate Flood Susceptibility Accuracy',
    body: 'Nearby flood samples share near-identical elevation and TWI values. Using 2 km spatial block folds prevents data leakage across adjacent pixels and gives honest out-of-basin metrics.',
  },
  {
    code: 'NOTE 02',
    tag: 'HEC-RAS Automation',
    title: 'Extracting 2D Depth & Velocity Arrays Directly from .p01.hdf',
    body: 'Reading HDF5 datasets programmatically with h5py lets you batch-compute ARR/DEFRA H1–H6 hazard classes across multi-return-period scenarios in seconds.',
  },
  {
    code: 'NOTE 03',
    tag: 'SAR Hydrology',
    title: 'Using Sentinel-1 VV Backscatter Drops Under Monsoon Cloud Cover',
    body: 'Smooth open floodwater acts as a specular reflector to C-band radar, producing clear negative backscatter anomalies even when dense monsoon clouds block optical sensors.',
  },
];

export const BIBTEX_ENTRIES: Record<string, { title: string; bib: string }> = {
  hydroras: {
    title: 'Cite HydroRAS-Kit (v1.0.1)',
    bib: `@software{bharadiya_2026_hydroraskit,
  author    = {Bharadiya, Apurv},
  title     = {{HydroRAS-Kit: Python Toolkit for HEC-RAS 2D HDF5 Post-Processing, Flood Hazard Classification & Rating Curves}},
  version   = {v1.0.1},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.25002180},
  url       = {https://doi.org/10.5281/zenodo.25002180}
}`,
  },
  geoai: {
    title: 'Cite Urban Flood Susceptibility GeoAI Technical Note',
    bib: `@techreport{bharadiya_2026_geoai_flood,
  author      = {Bharadiya, Apurv},
  title       = {{Urban Flood Susceptibility Mapping with Spatially Validated GeoAI: A Reproducible Benchmark Pipeline}},
  institution = {Department of Water Resources Engineering, L.D. College of Engineering, Ahmedabad},
  year        = {2026},
  publisher   = {Zenodo},
  doi         = {10.5281/zenodo.25004670},
  url         = {https://doi.org/10.5281/zenodo.25004670}
}`,
  },
  hydralab: {
    title: 'Cite HydraLab-3D Hydraulic Jump Simulator',
    bib: `@software{bharadiya_2026_hydralab3d,
  author    = {Bharadiya, Apurv},
  title     = {{HydraLab-3D: Interactive 3D Open-Channel Hydraulic Jump Simulator}},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.24976221},
  url       = {https://doi.org/10.5281/zenodo.24976221}
}`,
  },
  hub: {
    title: 'Cite Hydro-Resource-Hub',
    bib: `@software{bharadiya_2026_hydroresourcehub,
  author    = {Bharadiya, Apurv},
  title     = {{Hydro-Resource-Hub: Curated Open-Source Water Resources & GeoAI Directory}},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.19315068},
  url       = {https://doi.org/10.5281/zenodo.19315068}
}`,
  },
};
