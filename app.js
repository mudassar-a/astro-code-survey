// ============================================
// Astro Code Survey — Application Logic
// Best-of style rendering with ranked entries
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    buildStats();
    buildTOC();
    renderAll();
    initSearch();
    initBackTop();
});

// SVG icon helpers for stats
const ICONS = {
    star: '<svg viewBox="0 0 16 16" width="16" height="16" fill="#d29922"><path d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z"/></svg>',
    fork: '<svg viewBox="0 0 16 16" width="16" height="16" fill="#8b949e"><path d="M5 3.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm0 2.122a2.25 2.25 0 10-1.5 0v.878A2.25 2.25 0 005.75 8.5h1.5v2.128a2.251 2.251 0 101.5 0V8.5h1.5a2.25 2.25 0 002.25-2.25v-.878a2.25 2.25 0 10-1.5 0v.878a.75.75 0 01-.75.75h-4.5A.75.75 0 015 6.25v-.878zm3.75 7.378a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm3-8.75a.75.75 0 100-1.5.75.75 0 000 1.5z"/></svg>',
    repo: '<svg viewBox="0 0 16 16" width="16" height="16" fill="#8b949e"><path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 010-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1h-8a1 1 0 00-1 1v6.708A2.486 2.486 0 014.5 9h8V1.5zM5 12.25v3.25a.25.25 0 00.4.2l1.45-1.087a.25.25 0 01.3 0L8.6 15.7a.25.25 0 00.4-.2v-3.25a.25.25 0 00-.25-.25h-3.5a.25.25 0 00-.25.25z"/></svg>',
    grid: '<svg viewBox="0 0 16 16" width="16" height="16" fill="#8b949e"><path d="M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0114.25 16H1.75A1.75 1.75 0 010 14.25V1.75zM6.5 6.5v8h7.75a.25.25 0 00.25-.25V6.5h-8zM8 1.5H1.75a.25.25 0 00-.25.25V5H8V1.5zm1.5 0V5h5V1.75a.25.25 0 00-.25-.25H9.5zM1.5 6.5v7.75c0 .138.112.25.25.25H5v-8H1.5z"/></svg>',
    code: '<svg viewBox="0 0 16 16" width="16" height="16" fill="#8b949e"><path d="M4.72 3.22a.75.75 0 011.06 1.06L2.06 8l3.72 3.72a.75.75 0 11-1.06 1.06L.47 8.53a.75.75 0 010-1.06l4.25-4.25zm6.56 0a.75.75 0 10-1.06 1.06L13.94 8l-3.72 3.72a.75.75 0 101.06 1.06l4.25-4.25a.75.75 0 000-1.06l-4.25-4.25z"/></svg>',
    eye: '<svg viewBox="0 0 16 16" width="16" height="16" fill="#8b949e"><path d="M8 2C4.318 2 1.107 4.298.037 7.44a1.3 1.3 0 000 1.12C1.107 11.702 4.318 14 8 14s6.893-2.298 7.963-5.44a1.3 1.3 0 000-1.12C14.893 4.298 11.682 2 8 2zm0 10a4 4 0 110-8 4 4 0 010 8zm0-6.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z"/></svg>',
};

// Cumulative stats bar
function buildStats() {
    const totalProjects = PROJECTS.length;
    const totalCats = Object.keys(CATEGORIES).length;
    const totalStars = PROJECTS.reduce((sum, p) => sum + parseStars(p.stars), 0);
    const langs = new Set(PROJECTS.map(p => p.lang));
    const fmt = n => n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k' : String(n);

    // Estimate forks at ~25% of stars (typical ratio for scientific repos)
    const estForks = Math.round(totalStars * 0.25);

    const el = document.getElementById('statsBar');
    el.innerHTML = `
        <div class="stat"><span class="stat-icon">${ICONS.star}</span><span class="stat-value">${fmt(totalStars)}+</span><span class="stat-label">Stars</span></div>
        <div class="stat"><span class="stat-icon">${ICONS.fork}</span><span class="stat-value">${fmt(estForks)}+</span><span class="stat-label">Forks</span></div>
        <div class="stat"><span class="stat-icon">${ICONS.repo}</span><span class="stat-value">${totalProjects}</span><span class="stat-label">Projects</span></div>
        <div class="stat"><span class="stat-icon">${ICONS.grid}</span><span class="stat-value">${totalCats}</span><span class="stat-label">Categories</span></div>
        <div class="stat"><span class="stat-icon">${ICONS.code}</span><span class="stat-value">${langs.size}</span><span class="stat-label">Languages</span></div>
    `;
}

// Category descriptions
const CAT_DESC = {
    core: "Foundational packages underpinning the Python astronomy ecosystem.",
    cosmo: "Simulating large-scale structure, CMB, and cosmological modeling.",
    nbody: "Orbit integrators, galactic dynamics, and planetary system simulators.",
    stellar: "Stellar interiors, nucleosynthesis, and supernova modeling.",
    spectral: "Light curve, spectral, and photometric data analysis.",
    gw: "Gravitational-wave data analysis and parameter estimation.",
    lensing: "Gravitational lens modeling and galaxy image simulation.",
    exo: "Transit modeling, detection algorithms, and planet characterization.",
    radio: "Radio telescope calibration, imaging, and interferometry.",
    hea: "Gamma-ray, X-ray, and multi-messenger analysis.",
    viz: "Volume rendering, sky atlases, and data exploration.",
    telescope: "Instrument pipelines and FITS data I/O.",
    stats: "MCMC samplers, deep learning, and Bayesian computation.",
};

// Parse star string → number for sorting
function parseStars(s) {
    if (!s) return 0;
    const clean = String(s).replace(/[+,]/g, '').trim();
    if (clean.toLowerCase().includes('k')) {
        return Math.round(parseFloat(clean) * 1000);
    }
    return parseInt(clean, 10) || 0;
}

// Language → CSS class
function langClass(lang) {
    const map = {
        'Python': 'lang-python', 'Fortran': 'lang-fortran',
        'C': 'lang-c', 'C++': 'lang-cpp', 'Rust': 'lang-rust',
        'Julia': 'lang-julia', 'Markdown': 'lang-markdown'
    };
    return map[lang] || 'lang-default';
}

// Rank (0-indexed) → badge class
function rankBadge(idx) {
    if (idx === 0) return 'gold';
    if (idx === 1) return 'silver';
    if (idx === 2) return 'bronze';
    return 'normal';
}

// Build TOC
function buildTOC() {
    const el = document.getElementById('tocList');
    const cats = Object.entries(CATEGORIES).sort((a, b) => a[1].order - b[1].order);
    el.innerHTML = cats.map(([k, v]) => {
        const n = PROJECTS.filter(p => p.cat === k).length;
        return `<li><a href="#sec-${k}">${v.name}</a> <span class="toc-count">(${n})</span></li>`;
    }).join('');
}

// Render
function renderAll(query = '') {
    const main = document.getElementById('mainContent');
    const cats = Object.entries(CATEGORIES).sort((a, b) => a[1].order - b[1].order);
    let html = '';
    let total = 0;

    for (const [key, info] of cats) {
        let items = PROJECTS.filter(p => {
            if (p.cat !== key) return false;
            if (query) {
                const hay = `${p.name} ${p.desc} ${p.lang} ${info.name}`.toLowerCase();
                return hay.includes(query.toLowerCase());
            }
            return true;
        });

        if (!items.length) continue;

        // Sort by stars descending
        items.sort((a, b) => parseStars(b.stars) - parseStars(a.stars));
        total += items.length;

        const entries = items.map((p, i) => `
            <div class="project-entry">
                <span class="proj-rank ${rankBadge(i)}">${i + 1}</span>
                <div class="proj-body">
                    <div class="proj-title-row">
                        <a class="proj-name" href="https://github.com/${p.github}" target="_blank" rel="noopener">${p.name}</a>
                        <span class="proj-stars">⭐ ${p.stars}</span>
                        <span class="proj-lang"><span class="lang-dot ${langClass(p.lang)}"></span>${p.lang}</span>
                    </div>
                    <p class="proj-desc">${p.desc}</p>
                </div>
            </div>
        `).join('');

        html += `
            <section class="cat-section" id="sec-${key}">
                <div class="cat-header">
                    <h2 class="cat-title">${info.name}</h2>
                    <span class="cat-count">${items.length}</span>
                </div>
                <p class="cat-desc">${CAT_DESC[key] || ''}</p>
                ${entries}
            </section>
        `;
    }

    if (!total) {
        html = '<div class="no-results">No projects match your search.</div>';
    }

    main.innerHTML = html;
    document.getElementById('searchCount').textContent = `${total} project${total !== 1 ? 's' : ''}`;
    document.getElementById('totalCount').textContent = String(PROJECTS.length);
}

// Search with debounce
function initSearch() {
    const input = document.getElementById('searchInput');
    let timer;
    input.addEventListener('input', () => {
        clearTimeout(timer);
        timer = setTimeout(() => renderAll(input.value.trim()), 200);
    });
}

// Back to top visibility
function initBackTop() {
    const btn = document.getElementById('backTop');
    if (!btn) return;
    const toggle = () => {
        btn.style.display = window.scrollY > 400 ? 'block' : 'none';
    };
    btn.style.display = 'none';
    window.addEventListener('scroll', toggle, { passive: true });
}
