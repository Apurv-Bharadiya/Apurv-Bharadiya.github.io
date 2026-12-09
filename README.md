# Apurv Bharadiya - Water Resources Engineering, Remote Sensing & GIS Portfolio

<p>
  <a href="https://apurv-bharadiya.github.io/"><img src="https://img.shields.io/badge/Live%20Site-apurv--bharadiya.github.io-06B6D4?style=flat&logo=googlechrome&logoColor=white" alt="Live Site" /></a>
  <a href="https://pypi.org/project/hydroras-kit/"><img src="https://img.shields.io/badge/PyPI-hydroras--kit%20v1.0.1-10B981?style=flat&logo=pypi&logoColor=white" alt="PyPI" /></a>
  <a href="https://orcid.org/0009-0009-1556-0899"><img src="https://img.shields.io/badge/ORCID-0009--0009--1556--0899-A6CE39?style=flat&logo=orcid&logoColor=white" alt="ORCID" /></a>
  <a href="https://www.linkedin.com/in/apurv-bharadiya"><img src="https://img.shields.io/badge/LinkedIn-apurv--bharadiya-0A66C2?style=flat" alt="LinkedIn" /></a>
  <a href="https://github.com/Apurv-Bharadiya/Apurv-Bharadiya.github.io/actions"><img src="https://img.shields.io/badge/Deploy-GitHub%20Actions-2088FF?style=flat&logo=githubactions&logoColor=white" alt="GitHub Actions" /></a>
</p>

**Live Website:** [https://apurv-bharadiya.github.io/](https://apurv-bharadiya.github.io/)

Personal engineering and research portfolio for **Apurv Bharadiya** - M.E. Water Resources Engineering student at **L.D. College of Engineering (LDCE), Ahmedabad** (Visiting Student alum, **IIT Gandhinagar**; B.E. Civil Engineering, **GEC Bhavnagar**).

---

## Key Features

- **Hydro-Spatial Cartographic Theme:** Pure **AMOLED Black (`#000000`)** default with a persisted **Light Paper (`#F7F7F5`)** toggle, full-bleed organic elevation contours, watershed river streamlines, Sentinel-1/2 orbital swath tracks, and desktop coordinate margin rulers.
- **Interactive Hydro-Spatial Method Bench:** Live hero instrument switching across **Sentinel-1 C-Band SAR Flood**, **HEC-RAS 2D Shallow Water**, **NRCS TR-55** (with a real-time Curve Number runoff slider), and **400 MHz GPR Subsurface Radar**.
- **Before & After SAR Flood Slider:** Interactive comparison visual for **HydroEarth-Explorer** illustrating dry-season baseline vs. monsoon flood extent.
- **Interactive Gujarat Basin & Fieldwork Map:** Built with **Leaflet** and Esri Dark/Light/Satellite tiles covering Ahmedabad (LDCE), IIT Gandhinagar (GeoCarte), GIFT City (PSP Projects), Bhavnagar (GEC), and Rajkot (GP).
- **Case-Study Project Drawer & BibTeX Citations:** Click any project to inspect **Problem → My Role & Method → Verified Outcome**, plus 1-click **BibTeX** citations for all 4 Zenodo DOIs.
- **Print-Ready Résumé & Split Contact Composer:** Ink-friendly `@media print` stylesheet for saving the Résumé tab as PDF, plus a static-friendly contact form with topic chips and 1-click email/message copy.

---

## Featured Open-Source Work & DOIs

| Project | Domain | Live / Archive Link |
| :--- | :--- | :--- |
| **HydroEarth-Explorer** | Google Earth Engine · Sentinel-1/2 SAR | [Launch GEE App](https://apurv44-wre.projects.earthengine.app/view/hydroearth-explorer) |
| **HydroRAS-Kit (`v1.0.1`)** | Python CLI & API · HEC-RAS 2D HDF5 | [PyPI](https://pypi.org/project/hydroras-kit/) · [DOI: 10.5281/zenodo.25002180](https://doi.org/10.5281/zenodo.25002180) |
| **Urban Flood Susceptibility GeoAI** | Spatial Block CV · VIF · Technical Note | [Colab](https://colab.research.google.com/github/Apurv-Bharadiya/urban-flood-susceptibility-geoai/blob/main/notebooks/demo_geoai_pipeline.ipynb) · [DOI: 10.5281/zenodo.25004670](https://doi.org/10.5281/zenodo.25004670) |
| **HydroRunoff-Lab** | NRCS TR-55 Interactive Runoff Simulator | [Launch Web App](https://apurv-bharadiya.github.io/HydroRunoff-Lab/) |
| **HydraLab-3D** | Three.js 3D Hydraulic Jump Simulator | [Launch 3D Lab](https://apurv-bharadiya.github.io/HydraLab-3D-Hydraulic-Jump-Simulator/) · [DOI: 10.5281/zenodo.24976221](https://doi.org/10.5281/zenodo.24976221) |
| **Hydro-Resource-Hub** | Open Hydrology & GIS Reference Directory | [GitHub](https://github.com/Apurv-Bharadiya/Hydro-Resource-Hub) · [DOI: 10.5281/zenodo.19315068](https://doi.org/10.5281/zenodo.19315068) |

---

## Tech Stack

- **Frontend:** React 19, TypeScript 5, Vite 6
- **Styling:** Tailwind CSS v4 (`Inter` + `JetBrains Mono`)
- **Mapping & Icons:** Leaflet.js, Lucide React
- **Deployment:** Automated CI/CD via GitHub Actions (`.github/workflows/deploy.yml`) to GitHub Pages

---

## Project Structure

```text
├── .github/workflows/deploy.yml   # Automated GitHub Pages build & deploy
├── public/favicon.svg             # Custom contour & wave SVG favicon
├── src/
│   ├── components/
│   │   ├── ContactSection.tsx     # Split availability + interactive mail composer
│   │   ├── FloodCompareVisual.tsx # Interactive SAR before/after flood slider
│   │   ├── GujaratResumeMap.tsx   # Leaflet basemap/satellite fieldwork map
│   │   ├── HydroMethodBench.tsx   # Interactive SAR, HEC-RAS, TR-55 & GPR bench
│   │   ├── ItemIcon.tsx           # Color-coded domain icons
│   │   ├── ProjectDrawer.tsx      # Slide-over engineering case-study drawer
│   │   └── TopographicBg.tsx      # Full-bleed contours, streamlines & margin rulers
│   ├── data/content.ts            # Projects, experience, education, DOIs & BibTeX
│   ├── App.tsx                    # Main 4-tab layout, hash routing & footer banner
│   └── index.css                  # Tailwind v4, GIS grid & print stylesheet
├── index.html
└── vite.config.ts
