document.addEventListener('DOMContentLoaded', () => {
    // ── DOM Elements ──
    const categoriesSection = document.getElementById('categories-view');
    const listSection = document.getElementById('list-view');
    const categoriesContainer = document.getElementById('categories-container');
    const heroTitle = document.getElementById('hero-title');
    const backBtn = document.querySelector('.back-btn');
    const itemsContainer = document.getElementById('items-container');
    const listTitle = document.getElementById('list-title');
    const themeBtn = document.getElementById('theme-toggle-btn');
    const themeIcon = themeBtn.querySelector('iconify-icon');
    const bottomNavBtns = document.querySelectorAll('.bottom-nav-btn');

    // ── Search Elements ──
    const searchBtn = document.getElementById('search-toggle-btn');
    const searchInput = document.getElementById('search-input');
    const appHeader = document.querySelector('.app-header');

    // ── State ──
    let currentTab = 'kitchen';
    let openCategoryId = null;
    let searchActive = false;

    // ─────────────────────────────────────────
    //  Search Toggle
    // ─────────────────────────────────────────
    function openSearch() {
        searchActive = true;
        appHeader.classList.add('search-active');
        searchInput.focus();
    }

    function closeSearch() {
        searchActive = false;
        appHeader.classList.remove('search-active');
        searchInput.value = '';
        searchInput.blur();
        renderCategories(currentTab);
    }

    searchBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (searchActive) {
            closeSearch();
        } else {
            openSearch();
        }
    });

    // Close search when clicking outside
    document.addEventListener('click', (e) => {
        if (searchActive && !searchInput.contains(e.target) && !searchBtn.contains(e.target)) {
            closeSearch();
        }
    });

    searchInput.addEventListener('click', (e) => {
        e.stopPropagation();
    });

    // ─────────────────────────────────────────
    //  Live Search Filtering
    // ─────────────────────────────────────────
    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase().trim();
        if (!query) {
            renderCategories(currentTab);
            return;
        }

        const config = tabConfig[currentTab];
        if (!config) return;

        const data = config.data;
        categoriesContainer.innerHTML = '';
        openCategoryId = null;

        const categoryIds = Object.keys(data);
        let hasResults = false;

        categoryIds.forEach((catId, index) => {
            const category = data[catId];
            const matchingItems = category.items.filter(item =>
                item.name.toLowerCase().includes(query)
            );

            if (matchingItems.length === 0) return;
            hasResults = true;

            const wrapper = document.createElement('div');
            wrapper.className = 'category-wrapper open';
            wrapper.setAttribute('data-category', catId);

            const article = document.createElement('article');
            article.className = 'category-card';
            article.style.animationDelay = `${index * 0.06}s`;

            let label = 'позиций';
            const count = matchingItems.length;
            if (count === 1) label = 'позиция';
            else if (count >= 2 && count <= 4) label = 'позиции';

            article.innerHTML = `
                <div class="category-info">
                    <h2>${category.title}</h2>
                    <span class="item-count">${count} ${label}</span>
                </div>
                <iconify-icon icon="solar:arrow-right-linear" class="category-arrow" style="transform: rotate(90deg)"></iconify-icon>
            `;

            const panel = document.createElement('div');
            panel.className = 'accordion-panel';

            matchingItems.forEach(item => {
                const row = document.createElement('div');
                row.className = 'accordion-item';
                const weightText = item.weight ? `<span class="accordion-weight">${item.weight}</span>` : '';
                const nameHtml = highlightMatch(item.name, query);

                row.innerHTML = `
                    <span class="accordion-name">${nameHtml}</span>
                    ${weightText}
                    <span class="accordion-price">${item.price}</span>
                `;
                panel.appendChild(row);
            });

            article.addEventListener('click', () => {
                toggleAccordion(catId, wrapper);
            });

            wrapper.appendChild(article);
            wrapper.appendChild(panel);
            categoriesContainer.appendChild(wrapper);

            // Auto-expand matched panels
            requestAnimationFrame(() => {
                panel.style.maxHeight = panel.scrollHeight + 'px';
            });
        });

        if (!hasResults) {
            const noResults = document.createElement('div');
            noResults.className = 'no-results';
            noResults.innerHTML = `
                <iconify-icon icon="solar:magnifer-broken" style="font-size: 2.5rem; color: var(--text-muted); margin-bottom: 12px;"></iconify-icon>
                <p>Ничего не найдено</p>
            `;
            categoriesContainer.appendChild(noResults);
        }
    });

    function highlightMatch(text, query) {
        const index = text.toLowerCase().indexOf(query);
        if (index === -1) return text;
        const before = text.slice(0, index);
        const match = text.slice(index, index + query.length);
        const after = text.slice(index + query.length);
        return `${before}<mark>${match}</mark>${after}`;
    }

    // ─────────────────────────────────────────
    //  View Management
    // ─────────────────────────────────────────
    function showView(viewId) {
        document.querySelectorAll('.view-section').forEach(section => {
            section.classList.add('hidden');
            section.classList.remove('active');
        });

        const targetSection = document.getElementById(viewId);
        targetSection.classList.remove('hidden');
        setTimeout(() => {
            targetSection.classList.add('active');
        }, 50);
    }

    // ─────────────────────────────────────────
    //  Render Category Cards with Accordion
    // ─────────────────────────────────────────
    function renderCategories(tabName) {
        const config = tabConfig[tabName];
        if (!config) return;

        const data = config.data;
        heroTitle.textContent = config.heroTitle;
        categoriesContainer.innerHTML = '';
        openCategoryId = null;

        const categoryIds = Object.keys(data);
        categoryIds.forEach((catId, index) => {
            const category = data[catId];
            const count = category.items.length;

            let label = 'позиций';
            if (count === 1) label = 'позиция';
            else if (count >= 2 && count <= 4) label = 'позиции';

            const wrapper = document.createElement('div');
            wrapper.className = 'category-wrapper';
            wrapper.setAttribute('data-category', catId);

            const article = document.createElement('article');
            article.className = 'category-card';
            article.style.animationDelay = `${index * 0.06}s`;

            article.innerHTML = `
                <div class="category-info">
                    <h2>${category.title}</h2>
                    <span class="item-count">${count} ${label}</span>
                </div>
                <iconify-icon icon="solar:arrow-right-linear" class="category-arrow"></iconify-icon>
            `;

            const panel = document.createElement('div');
            panel.className = 'accordion-panel';
            panel.id = `panel-${catId}`;

            category.items.forEach(item => {
                const row = document.createElement('div');
                row.className = 'accordion-item';
                const weightText = item.weight ? `<span class="accordion-weight">${item.weight}</span>` : '';
                row.innerHTML = `
                    <span class="accordion-name">${item.name}</span>
                    ${weightText}
                    <span class="accordion-price">${item.price}</span>
                `;
                panel.appendChild(row);
            });

            article.addEventListener('click', () => {
                toggleAccordion(catId, wrapper);
            });

            wrapper.appendChild(article);
            wrapper.appendChild(panel);
            categoriesContainer.appendChild(wrapper);
        });
    }

    // ─────────────────────────────────────────
    //  Toggle Accordion
    // ─────────────────────────────────────────
    function toggleAccordion(catId, wrapper) {
        const panel = wrapper.querySelector('.accordion-panel');
        const arrow = wrapper.querySelector('.category-arrow');
        const isOpen = wrapper.classList.contains('open');

        document.querySelectorAll('.category-wrapper.open').forEach(w => {
            w.classList.remove('open');
            const p = w.querySelector('.accordion-panel');
            p.style.maxHeight = null;
            const a = w.querySelector('.category-arrow');
            if (a) a.style.transform = '';
        });

        if (isOpen) {
            openCategoryId = null;
            return;
        }

        wrapper.classList.add('open');
        panel.style.maxHeight = panel.scrollHeight + 'px';
        if (arrow) arrow.style.transform = 'rotate(90deg)';
        openCategoryId = catId;

        setTimeout(() => {
            wrapper.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 150);
    }

    // ─────────────────────────────────────────
    //  Render List Items (Screen 2) — fallback
    // ─────────────────────────────────────────
    function renderItemsList(categoryId) {
        const config = tabConfig[currentTab];
        if (!config) return;

        const category = config.data[categoryId];
        if (!category) return;

        listTitle.textContent = category.title;
        itemsContainer.innerHTML = '';

        category.items.forEach((item, index) => {
            const article = document.createElement('article');
            article.className = 'menu-item-card';
            article.style.animationDelay = `${index * 0.05}s`;

            const weightHTML = item.weight
                ? `<span class="weight">${item.weight}</span>`
                : '';

            article.innerHTML = `
                <div class="item-details">
                    <h3>${item.name}</h3>
                    ${weightHTML}
                </div>
                <div class="item-price">
                    ${item.price}
                </div>
            `;

            itemsContainer.appendChild(article);
        });
    }

    // ─────────────────────────────────────────
    //  Hash Routing
    // ─────────────────────────────────────────
    function handleHashChange() {
        const hash = window.location.hash;
        if (hash.startsWith('#category=')) {
            const categoryId = hash.split('=')[1];
            const config = tabConfig[currentTab];
            if (config && config.data[categoryId]) {
                renderItemsList(categoryId);
                showView('list-view');
            } else {
                window.location.hash = '';
            }
        } else {
            showView('categories-view');
        }
    }

    window.addEventListener('hashchange', handleHashChange);

    // ─────────────────────────────────────────
    //  Bottom Navigation (Tab Switching)
    // ─────────────────────────────────────────
    bottomNavBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');
            if (target === currentTab) return;

            bottomNavBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            currentTab = target;
            window.location.hash = '';
            renderCategories(currentTab);

            if (searchActive) closeSearch();
        });
    });

    // ─────────────────────────────────────────
    //  Back Button
    // ─────────────────────────────────────────
    backBtn.addEventListener('click', () => {
        window.location.hash = '';
    });

    // ─────────────────────────────────────────
    //  Theme Toggler
    // ─────────────────────────────────────────
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        if (document.body.classList.contains('dark-theme')) {
            themeIcon.setAttribute('icon', 'solar:sun-linear');
        } else {
            themeIcon.setAttribute('icon', 'solar:moon-linear');
        }
    });

    // ─────────────────────────────────────────
    //  Initial Load
    // ─────────────────────────────────────────
    renderCategories(currentTab);
    handleHashChange();
});
