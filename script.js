const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;
const searchInput = document.getElementById('search');

// Default articles data
const defaultArticles = [
    {
        title: "AI Breakthrough: New Model Achieves Human-Level Reasoning",
        author: "techguru",
        time: "2 hours ago",
        comments: 45,
        image: "imgLandingPage/2Lp.jpg"
    },
    {
        title: "Quantum Computing: IBM Unveils 1000-Qubit Processor",
        author: "quantumfan",
        time: "5 hours ago",
        comments: 23,
        image: "imgLandingPage/3Lp.jpg"
    },
    {
        title: "Open-Source Security Tool Released for DevOps Teams",
        author: "devsecops",
        time: "1 day ago",
        comments: 12,
        image: "imgLandingPage/7Lp.jpg"
    },
    {
        title: "Edge AI Enables Real-Time On-Device Inference",
        author: "edge_dev",
        time: "3 hours ago",
        comments: 8,
        image: "imgLandingPage/8Lp.jpg"
    },
    {
        title: "New Privacy Tools Aim to Give Users More Control",
        author: "privacy_guru",
        time: "6 hours ago",
        comments: 14,
        image: "imgLandingPage/10Lp.jpg"
    },
    {
        title: "Open-Source AI Library Gains Traction in Industry",
        author: "osslover",
        time: "1 day ago",
        comments: 30,
        image: "imgLandingPage/11Lp.jpg"
    },
    {
        title: "Startup Funding Rises for DeepTech Companies",
        author: "vcwatch",
        time: "2 days ago",
        comments: 9,
        image: "https://via.placeholder.com/800x400?text=Startup+Funding"
    },
    {
        title: "New Developer Tools Slash Build Times",
        author: "devtools",
        time: "3 days ago",
        comments: 5,
        image: "https://via.placeholder.com/800x400?text=Developer+Tools"
    },
    {
        title: "Major Cloud Vendor Announces New Regions",
        author: "cloudnews",
        time: "5 days ago",
        comments: 2,
        image: "https://via.placeholder.com/800x400?text=Cloud+Updates"
    },
    {
        title: "Critical Security Patch Released for Popular Library",
        author: "sec_team",
        time: "1 week ago",
        comments: 18,
        image: "https://via.placeholder.com/800x400?text=Security+Patch"
    },
    {
        title: "Design Systems: Building Consistency at Scale",
        author: "uxlead",
        time: "2 weeks ago",
        comments: 7,
        image: "https://via.placeholder.com/800x400?text=UX+Design"
    }
];

// Load articles from localStorage or use defaults
function loadArticles() {
    const stored = localStorage.getItem('articles');
    return stored ? JSON.parse(stored) : defaultArticles;
}

// Save articles to localStorage
function saveArticles(articles) {
    localStorage.setItem('articles', JSON.stringify(articles));
}

// Render articles to the container
function renderArticles(articles, container) {
    container.innerHTML = '';
    articles.forEach(article => {
        const articleEl = document.createElement('article');
        articleEl.className = 'news-item col-12 col-md-6';
        articleEl.innerHTML = `
            <div class="card h-100 mb-4">
                <img src="${article.image}" class="card-img-top" alt="${article.title} illustration">
                <div class="card-body">
                    <h2 class="card-title"><a href="#">${article.title}</a></h2>
                    <p class="meta">by <a href="#">${article.author}</a> | ${article.time} | ${article.comments} comments</p>
                </div>
            </div>
        `;
        container.appendChild(articleEl);
    });
}

// Performance helpers
let ALL_NEWS_ITEMS = null; // cached NodeList -> Array
function debounce(fn, wait = 150) {
    let t = null;
    return function(...args) {
        const ctx = this;
        clearTimeout(t);
        t = setTimeout(() => fn.apply(ctx, args), wait);
    };
}

// Theme handling with icon toggle
const savedTheme = localStorage.getItem('theme');
function updateThemeUI(theme) {
    const isDark = theme === 'dark';
    html.setAttribute('data-theme', theme);
    if (themeToggle) {
        themeToggle.setAttribute('aria-pressed', isDark ? 'true' : 'false');
        themeToggle.classList.toggle('active-dark', isDark);
        const sun = themeToggle.querySelector('.icon-sun');
        const moon = themeToggle.querySelector('.icon-moon');
        if (sun) sun.classList.toggle('d-none', isDark);
        if (moon) moon.classList.toggle('d-none', !isDark);
    }
}

if (savedTheme) {
    updateThemeUI(savedTheme);
} else {
    // Respect existing data-theme on <html> or prefer light
    const initial = html.getAttribute('data-theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    updateThemeUI(initial);
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        updateThemeUI(newTheme);
        localStorage.setItem('theme', newTheme);
        // show a floating notice to the user
        try { showThemeNotice(newTheme); } catch (e) { /* ignore */ }
    });
}

// Theme notice: show a floating icon+label near the header when theme changes
const themeNotice = document.getElementById('theme-notice');
let themeNoticeTimeout = null;
function showThemeNotice(theme) {
    if (!themeNotice) return;
    // Build content: icon + label
    const isDark = theme === 'dark';
    const icon = isDark
        ? '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" fill="currentColor"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="4" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v2"/><path d="M12 20v2"/><path d="M4.93 4.93l1.41 1.41"/><path d="M17.66 17.66l1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M4.93 19.07l1.41-1.41"/><path d="M17.66 6.34l1.41-1.41"/></g></svg>';
    const label = isDark ? 'Dark mode' : 'Light mode';
    themeNotice.innerHTML = '<span class="notice-icon">' + icon + '</span><span class="notice-label">' + label + '</span>';
    themeNotice.classList.remove('light', 'dark');
    themeNotice.classList.add(isDark ? 'dark' : 'light');
    themeNotice.classList.add('show');
    themeNotice.setAttribute('aria-hidden', 'false');
    if (themeNoticeTimeout) clearTimeout(themeNoticeTimeout);
    themeNoticeTimeout = setTimeout(() => {
        themeNotice.classList.remove('show');
        themeNotice.setAttribute('aria-hidden', 'true');
    }, 1600);
}

/* Live search filtering for .news-item elements */
/* Pagination + Live search filtering for .news-item elements */
const NEWS_PAGE_SIZE = 6; // number of cards per page
const paginationContainer = document.getElementById('pagination');
const newsFeed = document.getElementById('news-feed');

function getAllNewsItems() {
    if (ALL_NEWS_ITEMS) return ALL_NEWS_ITEMS;
    ALL_NEWS_ITEMS = Array.from(document.querySelectorAll('.news-item'));
    return ALL_NEWS_ITEMS;
}

function renderPagination(totalItems, pageSize, currentPage = 1) {
    if (!paginationContainer) return;
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    paginationContainer.innerHTML = '';
    // Hide pagination if only one page
    if (totalPages <= 1) {
        paginationContainer.style.display = 'none';
        return;
    }
    paginationContainer.style.display = '';

    const makePageItem = (page, label = null, active = false, disabled = false) => {
        const li = document.createElement('li');
        li.className = 'page-item' + (active ? ' active' : '') + (disabled ? ' disabled' : '');
        const a = document.createElement('a');
        a.className = 'page-link';
        a.href = '#';
        a.dataset.page = page;
        a.textContent = label || page;
        li.appendChild(a);
        return li;
    };

    // Prev (use a compact arrow label)
    paginationContainer.appendChild(makePageItem(Math.max(1, currentPage - 1), '‹', false, currentPage === 1));

    // Simple page range (1..totalPages) - for small counts this is fine
    for (let p = 1; p <= totalPages; p++) {
        paginationContainer.appendChild(makePageItem(p, null, p === currentPage));
    }

    // Next (compact arrow)
    paginationContainer.appendChild(makePageItem(Math.min(totalPages, currentPage + 1), '›', false, currentPage === totalPages));

    // Attach a single delegated click handler to reduce listeners and reflows
    if (paginationContainer) {
        paginationContainer.onclick = function (e) {
            const a = e.target.closest && e.target.closest('a.page-link');
            if (!a) return;
            e.preventDefault();
            const targetPage = parseInt(a.dataset.page, 10);
            paginateTo(targetPage, pageSize);
            try {
                window.scrollTo({ top: newsFeed.offsetTop - 80, behavior: 'smooth' });
            } catch (err) {
                window.scrollTo(0, newsFeed.offsetTop - 80);
            }
        };
    }
}

function showPage(items, page, pageSize) {
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    items.forEach((item, idx) => {
        if (idx >= start && idx < end) {
            item.style.display = '';
        } else {
            item.style.display = 'none';
        }
    });
}

function paginateTo(page, pageSize = NEWS_PAGE_SIZE) {
    const items = getAllNewsItems();
    const total = items.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const p = Math.min(Math.max(1, page || 1), totalPages);
    showPage(items, p, pageSize);
    renderPagination(total, pageSize, p);
}

// Initialize pagination on load
document.addEventListener('DOMContentLoaded', () => {
    // Load and render articles
    const articles = loadArticles();
    const container = document.getElementById('articles-container');
    if (container) {
        renderArticles(articles, container);
    }
    
    // Cache items once on load
    ALL_NEWS_ITEMS = Array.from(document.querySelectorAll('.news-item'));
    paginateTo(1, NEWS_PAGE_SIZE);
    // If a hero video is present, attempt to play it (muted autoplay should work on most browsers)
    try {
        const heroVideo = document.getElementById('hero-video');
        if (heroVideo) {
            // Ensure the video is muted (some browsers only allow muted autoplay)
            try { heroVideo.muted = true; } catch (err) { heroVideo.setAttribute && heroVideo.setAttribute('muted', ''); }
            heroVideo.autoplay = true;
            const p = heroVideo.play && heroVideo.play();
            if (p && p.catch) p.catch(() => {
                // Autoplay blocked — ensure controls are visible so user can start playback
                try { heroVideo.controls = true; } catch (err) { /* ignore */ }
            });
        }
    } catch (e) {
        /* ignore */
    }
    // (Video loader UI removed) keep default behavior: user can play the video using the native controls
});

// Search integration: when search is active, show all filtered items and hide pagination
if (searchInput) {
    // Use cached reference once (updated on DOMContentLoaded)
    const newsItemsRef = () => getAllNewsItems();
    const filter = (q) => {
        const ql = q.trim().toLowerCase();
        let anyVisible = false;
        const items = newsItemsRef();
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            const titleEl = item.querySelector('h2');
            const metaEl = item.querySelector('.meta');
            const title = titleEl ? titleEl.textContent : '';
            const meta = metaEl ? metaEl.textContent : '';
            const hay = (title + ' ' + meta).toLowerCase();
            const match = ql === '' || hay.indexOf(ql) !== -1;
            item.style.display = match ? '' : 'none';
            if (match) anyVisible = true;
        }
        // If query empty, restore pagination
        if (ql === '') {
            paginateTo(1, NEWS_PAGE_SIZE);
        } else {
            if (paginationContainer) paginationContainer.style.display = 'none';
        }
    };

    // Debounce input to avoid heavy work on every keystroke
    searchInput.addEventListener('input', debounce((e) => filter(e.target.value), 160));
    // optional: clear on Escape
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            searchInput.value = '';
            filter('');
            searchInput.blur();
        }
    });
}

// -----------------------
// Suggestions: save user suggestions for admin review
// Stored under localStorage['suggestions'] as an array of objects
// -----------------------

function loadSuggestions() {
    const stored = localStorage.getItem('suggestions');
    return stored ? JSON.parse(stored) : [];
}

function saveSuggestion(suggestion) {
    const list = loadSuggestions();
    // add simple metadata
    suggestion.id = Date.now();
    suggestion.time = suggestion.time || new Date().toISOString();
    suggestion.status = suggestion.status || 'pending';
    list.unshift(suggestion);
    localStorage.setItem('suggestions', JSON.stringify(list));
    return suggestion.id;
}

// Attach a submit handler when the suggest page is loaded
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('suggest-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = (document.getElementById('suggest-title') || {}).value || '';
        const author = (document.getElementById('suggest-author') || {}).value || '';
        const email = (document.getElementById('suggest-email') || {}).value || '';
        const content = (document.getElementById('suggest-content') || {}).value || '';

        if (!title.trim() || !content.trim()) {
            alert('Please provide a title and content for your suggestion.');
            return;
        }

        const suggestion = {
            title: title.trim(),
            author: author.trim() || 'Anonymous',
            email: email.trim(),
            content: content.trim(),
            source: 'suggest-page'
        };

        saveSuggestion(suggestion);
        form.reset();

        const confirmEl = document.getElementById('suggest-confirm');
        if (confirmEl) {
            confirmEl.style.display = '';
            setTimeout(() => { confirmEl.style.display = 'none'; }, 5000);
        } else {
            alert('Suggestion submitted — thank you! An admin will review it.');
        }
    });
});

// Add search time filter (Recent / Past) UI for every .search-container
document.addEventListener('DOMContentLoaded', () => {
    try {
        document.querySelectorAll('.search-container').forEach(container => {
            if (!container) return;
            // Avoid double-insert
            if (container.querySelector('.search-filter-toggle')) return;

            const toggle = document.createElement('div');
            toggle.className = 'search-filter-toggle';
            toggle.innerHTML = `
                <button type="button" class="filter-time-btn" data-value="recent">Recent</button>
                <button type="button" class="filter-time-btn" data-value="past">Past</button>
            `;

            // Prefer placing after the .search-bar if present
            const searchBar = container.querySelector('.search-bar');
            if (searchBar && searchBar.parentNode) searchBar.parentNode.insertBefore(toggle, searchBar.nextSibling);
            else container.appendChild(toggle);

            const buttons = Array.from(toggle.querySelectorAll('.filter-time-btn'));
            const saved = localStorage.getItem('searchTimeFilter') || 'recent';

            function setActive(value) {
                buttons.forEach(b => b.classList.toggle('active', b.dataset.value === value));
                container.dataset.timeFilter = value;
                try { localStorage.setItem('searchTimeFilter', value); } catch (e) { /* ignore */ }
                // Emit an event so page scripts can react if needed
                container.dispatchEvent(new CustomEvent('searchTimeFilterChanged', { detail: value }));
            }

            // initialize
            setActive(saved);

            toggle.addEventListener('click', (ev) => {
                const btn = ev.target.closest && ev.target.closest('.filter-time-btn');
                if (!btn) return;
                setActive(btn.dataset.value);
            });
        });
    } catch (e) {
        console.warn('search-filter init failed', e);
    }
});