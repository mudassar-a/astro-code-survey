<!-- markdownlint-disable -->
<h1 align="center">
    🔭 Astro Code Survey
    <br>
    <sub>The Open-Source Computational Astrophysics Toolkit Directory</sub>
</h1>

<p align="center">
    <strong>59 hand-picked, ranked open-source codes powering modern astronomy & astrophysics research — from CMB solvers and N-body integrators to gravitational-wave pipelines and exoplanet transit fitters.</strong>
</p>

<p align="center">
    <a href="https://mudassar-a.github.io/astro-code-survey" target="_blank"><img src="https://img.shields.io/badge/%F0%9F%8C%8C-Live_Site-7c8aff?style=flat-square" alt="Live Site"></a>
    <a href="#contents"><img src="https://img.shields.io/badge/Projects-59-56d1e0?style=flat-square" alt="Projects"></a>
    <a href="#contents"><img src="https://img.shields.io/badge/Categories-13-a78bfa?style=flat-square" alt="Categories"></a>
    <a href="https://creativecommons.org/licenses/by-sa/4.0/"><img src="https://img.shields.io/badge/License-CC_BY--SA_4.0-lightgrey?style=flat-square" alt="License"></a>
</p>

<p align="center">
    <em>From stellar evolution codes to gravitational-wave pipelines —<br>
    the most comprehensive open survey of computational astrophysics software on GitHub.</em>
</p>

---

## Why This List?

Computational tools are the backbone of modern astrophysics, yet discovering the right code for a specific problem often means digging through scattered documentation, old ADS references, and word-of-mouth recommendations. **Astro Code Survey** solves that by providing:

- **🗂️ Organized by sub-field** — 13 categories reflecting how astronomers actually think about their work (cosmology, exoplanets, gravitational waves, etc.)
- **⭐ Ranked by community adoption** — projects sorted by GitHub stars within each category so you can quickly identify the most battle-tested tools
- **📝 One-paragraph descriptions** — concise, expert-written summaries explaining what each code does, who uses it, and where it fits in the research pipeline
- **🌐 Interactive website** — a searchable, filterable companion site at [**astro-code-survey**](https://mudassar-a.github.io/astro-code-survey) for easy browsing
- **🔓 Fully open-source** — everything is CC BY-SA 4.0 and contributions are welcome via pull request

Whether you're a PhD student setting up your first simulation, a postdoc evaluating pipeline alternatives, or a data scientist exploring astro-informatics — this list is for you.

---

## Contents

- [Core Frameworks & Libraries](#core-frameworks--libraries) _(5)_
- [Cosmological Simulations & Analysis](#cosmological-simulations--analysis) _(7)_
- [N-Body & Gravitational Dynamics](#n-body--gravitational-dynamics) _(5)_
- [Stellar Evolution & Supernovae](#stellar-evolution--supernovae) _(4)_
- [Spectral Analysis & Photometry](#spectral-analysis--photometry) _(5)_
- [Gravitational Waves](#gravitational-waves) _(5)_
- [Gravitational Lensing & Cosmology](#gravitational-lensing--cosmology) _(4)_
- [Exoplanets](#exoplanets) _(5)_
- [Radio Astronomy](#radio-astronomy) _(4)_
- [High Energy Astrophysics](#high-energy-astrophysics) _(4)_
- [Visualization & Data Exploration](#visualization--data-exploration) _(4)_
- [Telescope Pipelines & Data](#telescope-pipelines--data) _(3)_
- [Bayesian & Statistical Tools](#bayesian--statistical-tools) _(4)_

---

## Core Frameworks & Libraries

🧱 _Foundational packages that underpin the entire Python astronomy ecosystem._

<table>
    <tr>
        <td width="180"><b><a href="https://github.com/astropy/astropy">Astropy</a></b></td>
        <td>The cornerstone of Python astronomy. Provides core functionality for coordinate systems, unit conversions, FITS I/O, WCS transformations, cosmological calculations, and time handling. Nearly every Python astronomy project depends on it. <b>⭐ 5k+</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/sunpy/sunpy">SunPy</a></b></td>
        <td>Community-developed solar data analysis framework. Handles solar coordinates, instrument-specific data (SDO, SOHO, STEREO), solar maps, and timeseries from multiple space missions. <b>⭐ 1k</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/astropy/astroquery">Astroquery</a></b></td>
        <td>Programmatic access to online astronomical databases — SIMBAD, VizieR, NED, IRSA, MAST, ESO, and 40+ services. Essential for any data-driven astronomy workflow. <b>⭐ 770</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/PlasmaPy/PlasmaPy">PlasmaPy</a></b></td>
        <td>Open-source plasma physics package providing plasma parameter calculations, particle tracking, dispersion relations, and diagnostics tools for research and education. <b>⭐ 655</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/asdf-format/asdf">ASDF</a></b></td>
        <td>Advanced Scientific Data Format — next-generation data interchange format designed to replace FITS for complex, hierarchical scientific datasets. Used by JWST. <b>⭐ 549</b> · Python</td>
    </tr>
</table>

<br>

## Cosmological Simulations & Analysis

🌌 _Codes for simulating the large-scale structure of the Universe, CMB analysis, and cosmological modeling._

<table>
    <tr>
        <td width="180"><b><a href="https://github.com/cmbant/CAMB">CAMB</a></b></td>
        <td>Code for Anisotropies in the Microwave Background — the standard Boltzmann solver for computing CMB power spectra, matter transfer functions, lensing, and 21cm observables. Used in Planck and ACT analyses. <b>⭐ 238</b> · Fortran/Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/AMReX-Astro/Nyx">Nyx</a></b></td>
        <td>Adaptive mesh refinement cosmological hydrodynamics code built on AMReX. Couples N-body dark matter with Eulerian gas dynamics for simulating the Lyman-alpha forest and cosmic web. <b>⭐ 102</b> · C++</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/franciscovillaescusa/Quijote-simulations">Quijote Simulations</a></b></td>
        <td>Suite of 44,100+ N-body simulations designed for Fisher matrix forecasts, covariance matrix estimation, and training machine learning models on cosmological data. <b>⭐ 97</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/bccp/nbodykit">nbodykit</a></b></td>
        <td>Massively parallel toolkit for analyzing large-scale structure datasets — power spectra, correlation functions, halo catalogs, and mock generation via MPI. <b>⭐ 119</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/skypyproject/skypy">SkyPy</a></b></td>
        <td>Forward-modelling framework for generating synthetic astronomical survey data — galaxy populations, luminosity functions, clustering, and photometric redshifts. <b>⭐ 128</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/SWIFTSIM/SWIFT">SWIFT</a></b></td>
        <td>SPH With Inter-dependent Fine-grained Tasking — next-generation cosmological hydrodynamics code with task-based parallelism. Successor to GADGET for large-volume simulations. <b>⭐ 100+</b> · C</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/NarcisCalin/Galaxy-Engine">Galaxy Engine</a></b></td>
        <td>Real-time interactive 2D gravity simulator using Barnes-Hut algorithm — visualize galaxy mergers, tidal interactions, and N-body dynamics interactively. <b>⭐ 293</b> · C++</td>
    </tr>
</table>

<br>

## N-Body & Gravitational Dynamics

🪐 _Orbit integrators, galactic dynamics libraries, and planetary system simulators._

<table>
    <tr>
        <td width="180"><b><a href="https://github.com/hannorein/rebound">REBOUND</a></b></td>
        <td>Multi-purpose N-body code with symplectic (WHFast), high-accuracy (IAS15), and hybrid integrators. The standard tool for planetary dynamics, asteroid studies, and exoplanet system modeling. <b>⭐ 800+</b> · C/Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/jobovy/galpy">galpy</a></b></td>
        <td>Galactic dynamics library — orbit integration in arbitrary potentials, action-angle coordinates, distribution functions, and stream modeling for Milky Way dynamics. <b>⭐ 262</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/adrn/gala">gala</a></b></td>
        <td>Gravitational dynamics library focused on Milky Way science — orbit integration, gravitational potentials, tidal stream generation, and coordinate transformations. <b>⭐ 150+</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/nbody6ppgpu/Nbody6PPGPU-beijing">Nbody6++GPU</a></b></td>
        <td>Direct N-body code with GPU acceleration for simulating dense stellar systems — globular clusters, nuclear star clusters, and galactic centers with regularization. <b>⭐ 50+</b> · Fortran</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/VirtualPlanetaryLaboratory/vplanet">VPLANET</a></b></td>
        <td>Coupled framework for simulating planetary system evolution — tidal interactions, atmospheric escape, orbital dynamics, magnetic fields, and habitability over Gyr timescales. <b>⭐ 80+</b> · C</td>
    </tr>
</table>

<br>

## Stellar Evolution & Supernovae

⭐ _Codes for modeling stellar interiors, nucleosynthesis, and supernova explosions._

<table>
    <tr>
        <td width="180"><b><a href="https://github.com/MESAHub/mesa">MESA</a></b></td>
        <td>Modules for Experiments in Stellar Astrophysics — the gold standard 1D stellar evolution code. Handles hydrogen burning through core collapse, binary evolution, asteroseismology, and nucleosynthesis networks. <b>⭐ 300+</b> · Fortran</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/tardis-sn/tardis">TARDIS</a></b></td>
        <td>Monte Carlo radiative transfer code for modeling supernova spectra — rapid spectral synthesis for Type Ia and core-collapse supernovae. Widely used for spectral fitting and abundance tomography. <b>⭐ 229</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/radis/radis">RADIS</a></b></td>
        <td>High-resolution infrared molecular spectra analysis — fast line-by-line calculations for CO₂, H₂O, and other molecules relevant to atmospheres and combustion. Supports HITRAN/HITEMP databases. <b>⭐ 200+</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/Yu-Yang-Li/StarWhisper">StarWhisper</a></b></td>
        <td>Large Language Model fine-tuned for astronomy — capable of answering research questions, analyzing astronomical data descriptions, and assisting with literature review in astrophysics. <b>⭐ 312</b> · Python</td>
    </tr>
</table>

<br>

## Spectral Analysis & Photometry

🌈 _Tools for analyzing light curves, spectra, and photometric data from telescopes._

<table>
    <tr>
        <td width="180"><b><a href="https://github.com/astropy/photutils">Photutils</a></b></td>
        <td>Astropy-affiliated package for source detection, aperture/PSF photometry, background estimation, and image segmentation — essential for any imaging pipeline. <b>⭐ 290</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/astropy/specutils">specutils</a></b></td>
        <td>Core package for astronomical spectral data — spectral manipulation, line finding, equivalent width measurements, and cross-correlation with template spectra. <b>⭐ 150+</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/lightkurve/lightkurve">Lightkurve</a></b></td>
        <td>Kepler, K2, and TESS time series analysis — light curve extraction from pixel data, detrending (CBV, PLD, SFF), periodograms, and transit search. Critical for exoplanet and variable star research. <b>⭐ 493</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/pyspeckit/pyspeckit">PySpecKit</a></b></td>
        <td>Interactive toolkit for spectroscopic analysis — Gaussian/Voigt line fitting, velocity maps, spectral cube analysis, and radio/mm molecular line modeling. <b>⭐ 100+</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/StingraySoftware/stingray">Stingray</a></b></td>
        <td>X-ray spectral timing — power spectra, cross-spectra, time lags, and Fourier-resolved spectroscopy for pulsars, black hole binaries, and neutron stars. <b>⭐ 211</b> · Python</td>
    </tr>
</table>

<br>

## Gravitational Waves

〰️ _Data analysis, parameter estimation, and signal processing for gravitational-wave astronomy._

<table>
    <tr>
        <td width="180"><b><a href="https://github.com/gwastro/pycbc">PyCBC</a></b></td>
        <td>Core gravitational-wave data analysis library — matched filtering, template bank generation, and detection pipelines. Used in the first direct detection of gravitational waves (GW150914). <b>⭐ 370</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/gwpy/gwpy">GWpy</a></b></td>
        <td>Python package for GW astrophysics — data access from LIGO/Virgo/KAGRA, spectrograms, time-frequency analysis, and detector characterization tools. <b>⭐ 400+</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/lscsoft/bilby">Bilby</a></b></td>
        <td>Bayesian inference library for GW source parameter estimation — flexible sampler interface (dynesty, nestle, cpnest) for compact binary coalescence analysis. <b>⭐ 200+</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/PyFstat/PyFstat">PyFstat</a></b></td>
        <td>Continuous gravitational-wave searches using F-statistic methods — targeted, directed, and all-sky searches for persistent GW signals from rotating neutron stars. <b>⭐ 50+</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/TeamLEGWORK/LEGWORK">LEGWORK</a></b></td>
        <td>LISA Evolved Gravitational Wave Observations — computes signal-to-noise ratios and detection prospects for stellar-origin compact binaries in the LISA frequency band. <b>⭐ 50+</b> · Python</td>
    </tr>
</table>

<br>

## Gravitational Lensing & Cosmology

🔍 _Lens modeling, image simulation, and large-scale correlation functions._

<table>
    <tr>
        <td width="180"><b><a href="https://github.com/lenstronomy/lenstronomy">lenstronomy</a></b></td>
        <td>Multi-purpose gravitational lens modeling — strong/weak lensing, image simulation, mass reconstruction, and time-delay cosmography for measuring H₀. <b>⭐ 212</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/Jammy2211/PyAutoLens">PyAutoLens</a></b></td>
        <td>Automated strong gravitational lensing — source reconstruction, mass modeling with pixelized sources, and Bayesian model comparison for galaxy-scale lenses. <b>⭐ 181</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/GalSim-developers/GalSim">GalSim</a></b></td>
        <td>Modular galaxy image simulation toolkit — PSF convolution, shear application, and realistic noise models. Used by LSST, Euclid, DES, and HSC survey pipelines. <b>⭐ 262</b> · Python/C++</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/manodeep/Corrfunc">Corrfunc</a></b></td>
        <td>Blazing fast 2-point correlation function calculations — auto/cross pair counts on simulation and survey data. Optimized with AVX/SSE intrinsics. <b>⭐ 170+</b> · C/Python</td>
    </tr>
</table>

<br>

## Exoplanets

🪐 _Transit modeling, planet detection, and exoplanetary system characterization._

<table>
    <tr>
        <td width="180"><b><a href="https://github.com/exoplanet-dev/exoplanet">exoplanet</a></b></td>
        <td>Fast & scalable probabilistic modeling for exoplanet research — transit, radial velocity, and astrometric models with gradient-based MCMC (PyMC/JAX). <b>⭐ 232</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/lkreidberg/batman">batman</a></b></td>
        <td>Bad-Ass Transit Model cAlculatioN — produces fast, accurate transit light curves for arbitrary limb-darkening laws. The go-to transit model in exoplanet fitting. <b>⭐ 100+</b> · Python/C</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/hpparvi/PyTransit">PyTransit</a></b></td>
        <td>Fast exoplanet transit modelling with multiple parameterizations — supports multi-planet systems, transmission spectroscopy, and GPU-accelerated light curve evaluation. <b>⭐ 80+</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/hippke/wotan">wotan</a></b></td>
        <td>Flexible detrending of stellar variability for transit searches — sliding median, biweight, Gaussian process, spline, and cosine filter methods with simple API. <b>⭐ 100+</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/hippke/tls">TLS</a></b></td>
        <td>Transit Least Squares — a statistically optimal transit detection algorithm that supersedes BLS by using stellar limb-darkening and transit shape models. <b>⭐ 80+</b> · Python</td>
    </tr>
</table>

<br>

## Radio Astronomy

📡 _Spectrometers, interferometry data handling, and radio telescope pipelines._

<table>
    <tr>
        <td width="180"><b><a href="https://github.com/0xCoto/Virgo">Virgo</a></b></td>
        <td>Versatile spectrometer for radio astronomy — SDR-based data acquisition, RFI mitigation, baseline calibration, and hydrogen 21cm line observation support. <b>⭐ 183</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/RadioAstronomySoftwareGroup/pyuvdata">pyuvdata</a></b></td>
        <td>Unified Python interface for radio interferometry data formats — UVH5, UVFITS, Measurement Sets, and MIRIAD. Interoperability layer for HERA, MWA, and SKA. <b>⭐ 80+</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/MWATelescope/mwa_hyperdrive">mwa_hyperdrive</a></b></td>
        <td>High-performance MWA telescope calibration — direction-dependent calibration and imaging written in Rust for maximum throughput. <b>⭐ 60+</b> · Rust</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/lwa-project/bifrost">bifrost</a></b></td>
        <td>High-throughput streaming data processing pipeline — ring-buffer architecture for real-time radio data, GPU-accelerated DSP with Python control layer. <b>⭐ 50+</b> · C++/Python</td>
    </tr>
</table>

<br>

## High Energy Astrophysics

⚡ _Gamma-ray, X-ray, and multi-messenger analysis tools._

<table>
    <tr>
        <td width="180"><b><a href="https://github.com/gammapy/gammapy">Gammapy</a></b></td>
        <td>Python package for gamma-ray astronomy — spectral, spatial, and temporal analysis of Cherenkov telescope data (CTA, H.E.S.S., MAGIC, VERITAS). Astropy-affiliated. <b>⭐ 273</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/threeML/threeML">3ML</a></b></td>
        <td>Multi-Mission Maximum Likelihood framework — joint spectral fitting across Fermi, Swift, NuSTAR, Chandra, and custom instruments with Bayesian or frequentist methods. <b>⭐ 80+</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/sherpa/sherpa">Sherpa</a></b></td>
        <td>General-purpose modeling and fitting application for X-ray and gamma-ray data — the default fitting engine for Chandra X-ray Observatory (CIAO). <b>⭐ 100+</b> · Python/C++</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/AstroAccelerateOrg/astro-accelerate">AstroAccelerate</a></b></td>
        <td>GPU-accelerated astrophysical signal processing — dedispersion, single pulse detection, and periodicity searches for pulsar and FRB surveys on NVIDIA GPUs. <b>⭐ 50+</b> · C++/CUDA</td>
    </tr>
</table>

<br>

## Visualization & Data Exploration

📊 _Interactive viewers, volume renderers, and data exploration frameworks._

<table>
    <tr>
        <td width="180"><b><a href="https://github.com/yt-project/yt">yt</a></b></td>
        <td>Analysis and visualization for volumetric astrophysical data — AMR, SPH, and unstructured meshes. Supports FLASH, Enzo, AREPO, GADGET, and many simulation output formats. <b>⭐ 540</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/cosmonium/cosmonium">Cosmonium</a></b></td>
        <td>3D astronomy and space exploration — procedural universe rendering, planetary surfaces, star fields, and real astronomical catalogs in an interactive viewer. <b>⭐ 246</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/cds-astro/ipyaladin">ipyaladin</a></b></td>
        <td>Jupyter widget wrapping CDS Aladin Lite — interactive sky atlas with HiPS survey data and MOC coverage maps directly in notebooks. <b>⭐ 100+</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/trehn/termtrack">termtrack</a></b></td>
        <td>Track satellites in your terminal — real-time positions of ISS, Starlink, and arbitrary TLE-tracked objects rendered on an ASCII world map. <b>⭐ 537</b> · Python</td>
    </tr>
</table>

<br>

## Telescope Pipelines & Data

🔭 _Official instrument pipelines and data I/O libraries._

<table>
    <tr>
        <td width="180"><b><a href="https://github.com/spacetelescope/jwst">JWST Pipeline</a></b></td>
        <td>Official science calibration pipeline for the James Webb Space Telescope — detector-level corrections, spectral extraction, imaging mosaicking, and coronagraphic processing. <b>⭐ 635</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/aaronwmorris/indi-allsky">indi-allsky</a></b></td>
        <td>All-sky camera management — automated exposure, timelapse generation, cloud detection, aurora alerts, and Keogram creation with INDI driver integration. <b>⭐ 379</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/esheldon/fitsio">fitsio</a></b></td>
        <td>Fast Python FITS file reader/writer — thin, efficient wrapper around the C cfitsio library. Significantly faster than astropy.io.fits for large-file operations. <b>⭐ 150+</b> · Python/C</td>
    </tr>
</table>

<br>

## Bayesian & Statistical Tools

📐 _MCMC samplers, deep learning frameworks, and statistical resources for astrophysics._

<table>
    <tr>
        <td width="180"><b><a href="https://github.com/dfm/emcee">emcee</a></b></td>
        <td>The Python ensemble sampling toolkit for affine-invariant MCMC — over 3,800 citations. De facto standard for Bayesian parameter estimation across astronomy and physics. <b>⭐ 1.4k+</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/minaskar/pocomc">pocoMC</a></b></td>
        <td>Preconditioned Monte Carlo — accelerated Bayesian computation using normalizing flows to precondition posterior geometry. Handles high-dimensional, multi-modal targets. <b>⭐ 118</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/henrysky/astroNN">astroNN</a></b></td>
        <td>Deep Learning for astronomers built on Keras — neural network models for stellar parameter and abundance estimation from APOGEE spectra, with uncertainty quantification. <b>⭐ 205</b> · Python</td>
    </tr>
    <tr>
        <td><b><a href="https://github.com/georgestein/ml-in-cosmology">ML in Cosmology</a></b></td>
        <td>A comprehensive, community-maintained list of published machine learning applications to cosmology — organized by topic (LSS, CMB, lensing, SN, simulations). Living document. <b>⭐ 430</b> · Markdown</td>
    </tr>
</table>

---

## Contributing

Contributions welcome! To add or update a project:

1. Fork this repository
2. Edit `data.js` (for the website) with the new project entry
3. Add the project description to this `README.md` in the appropriate category
4. Submit a pull request

**Criteria for inclusion:**
- Must be open-source with an active GitHub repository
- Should have scientific utility for astronomy/astrophysics research
- Preference for actively maintained projects with community adoption

## License

This project is licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

## Author

**Mudassar Ahmed**  
[Homepage](https://mudassar.tech) · [Google Scholar](https://scholar.google.com/citations?user=rRmlgUwAAAAJ&hl=en) · [LinkedIn](https://www.linkedin.com/in/mudassar-ahmed-5a573a298/) · [ResearchGate](https://www.researchgate.net/profile/Mudassar-Ahmed-4) · [Kaggle](https://www.kaggle.com/mudassar854)
