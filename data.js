// ============================================
// Astro Code Survey — Project Data
// 59 curated codes across 13 categories
// ============================================

const CATEGORIES = {
    core: { name: "Core Frameworks & Libraries", order: 1 },
    cosmo: { name: "Cosmological Simulations & Analysis", order: 2 },
    nbody: { name: "N-Body & Gravitational Dynamics", order: 3 },
    stellar: { name: "Stellar Evolution & Supernovae", order: 4 },
    spectral: { name: "Spectral Analysis & Photometry", order: 5 },
    gw: { name: "Gravitational Waves", order: 6 },
    lensing: { name: "Gravitational Lensing & Cosmology", order: 7 },
    exo: { name: "Exoplanets", order: 8 },
    radio: { name: "Radio Astronomy", order: 9 },
    hea: { name: "High Energy Astrophysics", order: 10 },
    viz: { name: "Visualization & Data Exploration", order: 11 },
    telescope: { name: "Telescope Pipelines & Data", order: 12 },
    stats: { name: "Bayesian & Statistical Tools", order: 13 },
};

const PROJECTS = [
    // === Core Frameworks ===
    { name: "Astropy", github: "astropy/astropy", desc: "Astronomy and astrophysics core library — coordinates, units, FITS, WCS, and more.", stars: "5.0k", lang: "Python", cat: "core" },
    { name: "SunPy", github: "sunpy/sunpy", desc: "Python for solar physics — solar data analysis, visualization, and instrument support.", stars: "1.0k", lang: "Python", cat: "core" },
    { name: "Astroquery", github: "astropy/astroquery", desc: "Programmatic access to online astronomical databases — SIMBAD, VizieR, MAST, and 40+ services.", stars: "770", lang: "Python", cat: "core" },
    { name: "PlasmaPy", github: "PlasmaPy/PlasmaPy", desc: "Open-source Python package for plasma research and education — parameter calculations and diagnostics.", stars: "655", lang: "Python", cat: "core" },
    { name: "ASDF", github: "asdf-format/asdf", desc: "Advanced Scientific Data Format — next-generation interchange format for complex scientific data (used by JWST).", stars: "549", lang: "Python", cat: "core" },

    // === Cosmological Simulations ===
    { name: "Galaxy Engine", github: "NarcisCalin/Galaxy-Engine", desc: "Fully interactive 2D gravity simulator — real-time N-body with Barnes-Hut algorithm.", stars: "293", lang: "C++", cat: "cosmo" },
    { name: "CAMB", github: "cmbant/CAMB", desc: "Code for Anisotropies in the Microwave Background — Boltzmann solver for CMB, lensing, 21cm.", stars: "238", lang: "Fortran", cat: "cosmo" },
    { name: "SkyPy", github: "skypyproject/skypy", desc: "Forward-modelling framework for generating synthetic astronomical survey data.", stars: "128", lang: "Python", cat: "cosmo" },
    { name: "nbodykit", github: "bccp/nbodykit", desc: "Massively parallel toolkit for large-scale structure analysis — MPI-based.", stars: "119", lang: "Python", cat: "cosmo" },
    { name: "Nyx", github: "AMReX-Astro/Nyx", desc: "Adaptive mesh cosmological hydrodynamics code built on AMReX framework.", stars: "102", lang: "C++", cat: "cosmo" },
    { name: "SWIFT", github: "SWIFTSIM/SWIFT", desc: "SPH with inter-dependent fine-grained tasking — next-gen cosmological hydro code.", stars: "100", lang: "C", cat: "cosmo" },
    { name: "Quijote Simulations", github: "franciscovillaescusa/Quijote-simulations", desc: "Suite of 44,100+ N-body simulations for Fisher matrix forecasts and ML training.", stars: "97", lang: "Python", cat: "cosmo" },

    // === N-Body & Dynamics ===
    { name: "REBOUND", github: "hannorein/rebound", desc: "Multi-purpose N-body code — symplectic (WHFast) and high-accuracy (IAS15) integrators for planetary dynamics.", stars: "830", lang: "C", cat: "nbody" },
    { name: "galpy", github: "jobovy/galpy", desc: "Galactic dynamics library — orbit integration, action-angle coordinates, distribution functions.", stars: "262", lang: "Python", cat: "nbody" },
    { name: "gala", github: "adrn/gala", desc: "Galactic and gravitational dynamics — orbit integration and potential models for Milky Way science.", stars: "155", lang: "Python", cat: "nbody" },
    { name: "VPLANET", github: "VirtualPlanetaryLaboratory/vplanet", desc: "Coupled framework for simulating planetary system evolution — tidal, atmospheric, orbital processes.", stars: "85", lang: "C", cat: "nbody" },
    { name: "Nbody6++GPU", github: "nbody6ppgpu/Nbody6PPGPU-beijing", desc: "Direct N-body code with GPU acceleration — globular clusters and dense stellar systems.", stars: "55", lang: "Fortran", cat: "nbody" },

    // === Stellar Evolution & Supernovae ===
    { name: "StarWhisper", github: "Yu-Yang-Li/StarWhisper", desc: "Large Language Model fine-tuned for astronomy research — data analysis and literature review.", stars: "312", lang: "Python", cat: "stellar" },
    { name: "MESA", github: "MESAHub/mesa", desc: "Modules for Experiments in Stellar Astrophysics — gold-standard 1D stellar evolution code.", stars: "310", lang: "Fortran", cat: "stellar" },
    { name: "TARDIS", github: "tardis-sn/tardis", desc: "Monte Carlo radiative transfer for supernova spectra — spectral fitting and abundance tomography.", stars: "229", lang: "Python", cat: "stellar" },
    { name: "RADIS", github: "radis/radis", desc: "High-resolution infrared molecular spectra — fast line-by-line calculations for atmospheric species.", stars: "210", lang: "Python", cat: "stellar" },

    // === Spectral Analysis & Photometry ===
    { name: "Lightkurve", github: "lightkurve/lightkurve", desc: "Kepler, K2, and TESS time series — light curve extraction, detrending, periodograms.", stars: "493", lang: "Python", cat: "spectral" },
    { name: "Photutils", github: "astropy/photutils", desc: "Astropy-affiliated source detection, aperture/PSF photometry, and background estimation.", stars: "290", lang: "Python", cat: "spectral" },
    { name: "Stingray", github: "StingraySoftware/stingray", desc: "X-ray spectral timing — power spectra, cross-spectra, time lags for compact objects.", stars: "211", lang: "Python", cat: "spectral" },
    { name: "specutils", github: "astropy/specutils", desc: "Astronomical spectral data — manipulation, line finding, equivalent widths, cross-correlation.", stars: "155", lang: "Python", cat: "spectral" },
    { name: "PySpecKit", github: "pyspeckit/pyspeckit", desc: "Spectroscopic toolkit — Gaussian/Voigt fitting, velocity maps, and spectral cube analysis.", stars: "105", lang: "Python", cat: "spectral" },

    // === Gravitational Waves ===
    { name: "GWpy", github: "gwpy/gwpy", desc: "Python package for GW astrophysics — data access from LIGO/Virgo/KAGRA, spectrograms.", stars: "420", lang: "Python", cat: "gw" },
    { name: "PyCBC", github: "gwastro/pycbc", desc: "Core GW data analysis — matched filtering and detection pipelines used in first GW detection.", stars: "370", lang: "Python", cat: "gw" },
    { name: "Bilby", github: "lscsoft/bilby", desc: "Bayesian inference for GW parameter estimation — compact binary coalescence analysis.", stars: "210", lang: "Python", cat: "gw" },
    { name: "PyFstat", github: "PyFstat/PyFstat", desc: "Continuous gravitational-wave searches with F-statistic methods for rotating neutron stars.", stars: "55", lang: "Python", cat: "gw" },
    { name: "LEGWORK", github: "TeamLEGWORK/LEGWORK", desc: "LISA Evolved GW Observations — SNR and detection prospects for stellar-origin compact binaries.", stars: "50", lang: "Python", cat: "gw" },

    // === Gravitational Lensing & Cosmology ===
    { name: "GalSim", github: "GalSim-developers/GalSim", desc: "Modular galaxy image simulation — PSF convolution, shear, noise models. Used by LSST, Euclid, DES.", stars: "262", lang: "Python", cat: "lensing" },
    { name: "lenstronomy", github: "lenstronomy/lenstronomy", desc: "Multi-purpose lens modeling — strong/weak lensing, image simulation, time-delay cosmography.", stars: "212", lang: "Python", cat: "lensing" },
    { name: "PyAutoLens", github: "Jammy2211/PyAutoLens", desc: "Automated strong lensing — source reconstruction, mass modeling with pixelized sources.", stars: "181", lang: "Python", cat: "lensing" },
    { name: "Corrfunc", github: "manodeep/Corrfunc", desc: "Blazing fast 2-point correlation functions on simulation and survey data — AVX/SSE optimized.", stars: "175", lang: "C", cat: "lensing" },

    // === Exoplanets ===
    { name: "exoplanet", github: "exoplanet-dev/exoplanet", desc: "Fast & scalable probabilistic modeling for transits and radial velocities — JAX/PyMC.", stars: "232", lang: "Python", cat: "exo" },
    { name: "batman", github: "lkreidberg/batman", desc: "Bad-Ass Transit Model cAlculatioN — fast transit light curves for arbitrary limb-darkening.", stars: "110", lang: "Python", cat: "exo" },
    { name: "wotan", github: "hippke/wotan", desc: "Flexible detrending of stellar variability for transit searches — GP, spline, and filter methods.", stars: "105", lang: "Python", cat: "exo" },
    { name: "PyTransit", github: "hpparvi/PyTransit", desc: "Fast exoplanet transit modelling — multi-planet systems, transmission spectroscopy, GPU support.", stars: "85", lang: "Python", cat: "exo" },
    { name: "TLS", github: "hippke/tls", desc: "Transit Least Squares — statistically optimal transit detection algorithm superseding BLS.", stars: "80", lang: "Python", cat: "exo" },

    // === Radio Astronomy ===
    { name: "Virgo", github: "0xCoto/Virgo", desc: "Versatile spectrometer for radio astronomy — SDR-based acquisition, RFI mitigation, H–I 21cm line.", stars: "183", lang: "Python", cat: "radio" },
    { name: "pyuvdata", github: "RadioAstronomySoftwareGroup/pyuvdata", desc: "Unified Python interface for radio interferometry data formats — UVH5, UVFITS, MS, MIRIAD.", stars: "85", lang: "Python", cat: "radio" },
    { name: "mwa_hyperdrive", github: "MWATelescope/mwa_hyperdrive", desc: "High-performance MWA telescope calibration — direction-dependent calibration in Rust.", stars: "65", lang: "Rust", cat: "radio" },
    { name: "bifrost", github: "lwa-project/bifrost", desc: "High-throughput streaming pipeline for radio astronomy — ring-buffer architecture, GPU DSP.", stars: "55", lang: "C++", cat: "radio" },

    // === High Energy Astrophysics ===
    { name: "Gammapy", github: "gammapy/gammapy", desc: "Python for gamma-ray astronomy — CTA, H.E.S.S., MAGIC, VERITAS data analysis. Astropy-affiliated.", stars: "273", lang: "Python", cat: "hea" },
    { name: "Sherpa", github: "sherpa/sherpa", desc: "General-purpose modeling and fitting for X-ray data — default engine for Chandra (CIAO).", stars: "110", lang: "Python", cat: "hea" },
    { name: "3ML", github: "threeML/threeML", desc: "Multi-Mission Maximum Likelihood — joint spectral fitting across Fermi, Swift, NuSTAR, Chandra.", stars: "85", lang: "Python", cat: "hea" },
    { name: "AstroAccelerate", github: "AstroAccelerateOrg/astro-accelerate", desc: "GPU-accelerated pulsar and FRB searches — dedispersion, single pulse detection on NVIDIA GPUs.", stars: "55", lang: "C++", cat: "hea" },

    // === Visualization ===
    { name: "termtrack", github: "trehn/termtrack", desc: "Track satellites in your terminal — real-time ISS, Starlink, and TLE-tracked objects on ASCII map.", stars: "537", lang: "Python", cat: "viz" },
    { name: "yt", github: "yt-project/yt", desc: "Analysis & visualization for volumetric data — AMR, SPH, and unstructured meshes from simulations.", stars: "540", lang: "Python", cat: "viz" },
    { name: "Cosmonium", github: "cosmonium/cosmonium", desc: "3D astronomy program — procedural universe rendering with real astronomical catalogs.", stars: "246", lang: "Python", cat: "viz" },
    { name: "ipyaladin", github: "cds-astro/ipyaladin", desc: "Jupyter widget for CDS Aladin Lite — interactive sky atlas with HiPS survey data in notebooks.", stars: "105", lang: "Python", cat: "viz" },

    // === Telescope Pipelines ===
    { name: "JWST Pipeline", github: "spacetelescope/jwst", desc: "Official science calibration pipeline for James Webb Space Telescope — imaging, spectroscopy, coronagraphy.", stars: "635", lang: "Python", cat: "telescope" },
    { name: "indi-allsky", github: "aaronwmorris/indi-allsky", desc: "All-sky camera management — automated exposure, timelapse, cloud detection, and Keogram creation.", stars: "379", lang: "Python", cat: "telescope" },
    { name: "fitsio", github: "esheldon/fitsio", desc: "Fast Python FITS reader/writer — thin, efficient wrapper around cfitsio library.", stars: "155", lang: "Python", cat: "telescope" },

    // === Bayesian & Stats ===
    { name: "emcee", github: "dfm/emcee", desc: "Ensemble sampling toolkit for affine-invariant MCMC — 3,800+ citations, de facto standard in astrophysics.", stars: "1.4k", lang: "Python", cat: "stats" },
    { name: "ML in Cosmology", github: "georgestein/ml-in-cosmology", desc: "Comprehensive list of published ML applications to cosmology — community-maintained living document.", stars: "430", lang: "Markdown", cat: "stats" },
    { name: "astroNN", github: "henrysky/astroNN", desc: "Deep learning for astronomers — neural network models for stellar parameter and abundance estimation.", stars: "205", lang: "Python", cat: "stats" },
    { name: "pocoMC", github: "minaskar/pocomc", desc: "Preconditioned Monte Carlo with normalizing flows — accelerated high-dimensional Bayesian computation.", stars: "118", lang: "Python", cat: "stats" },
];
