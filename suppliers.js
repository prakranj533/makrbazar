// Suppliers Page JavaScript

// Save/Compare functionality
let selectedSuppliers = new Set();
const compareBar = document.getElementById('compareBar');
const compareNumber = document.querySelector('.compare-number');
const clearCompareBtn = document.getElementById('clearCompare');

// Save button functionality
document.querySelectorAll('.save-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        this.classList.toggle('active');
        const card = this.closest('.supplier-card');
        const supplierName = card.querySelector('.supplier-name').textContent;
        
        if (this.classList.contains('active')) {
            selectedSuppliers.add(supplierName);
        } else {
            selectedSuppliers.delete(supplierName);
        }
        
        updateCompareBar();
    });
});

// Update compare bar visibility
function updateCompareBar() {
    const count = selectedSuppliers.size;
    compareNumber.textContent = count;
    
    if (count > 0) {
        compareBar.classList.add('active');
    } else {
        compareBar.classList.remove('active');
    }
}

// Clear comparison
clearCompareBtn.addEventListener('click', () => {
    selectedSuppliers.clear();
    document.querySelectorAll('.save-btn.active').forEach(btn => {
        btn.classList.remove('active');
    });
    updateCompareBar();
});

// Filter functionality
const filterCheckboxes = document.querySelectorAll('.filter-checkbox input, .filter-radio input');
const supplierCards = document.querySelectorAll('.supplier-card');
const resultsCount = document.querySelector('.results-count strong');
const activeFiltersContainer = document.querySelector('.active-filters');

let activeFilters = {
    capabilities: ['cnc'],
    locations: ['india'],
    certifications: [],
    tier: 'all',
    rating: '4.0'
};

// Maps each category (nav links, ?category= param, quick chips) to tag keywords
const categoryKeywords = {
    cnc: ['cnc', 'machining', 'milling', 'grinding'],
    sheet: ['sheet metal', 'laser cutting'],
    injection: ['injection', 'blow molding'],
    casting: ['casting', 'forging'],
    welding: ['welding', 'fabrication'],
    pcb: ['pcb', 'smt', 'box build'],
    '3d': ['3d', 'fdm', 'sla', 'prototyping'],
    garment: ['garment', 'cut & sew', 'knitwear', 't-shirt', 'uniform', 'activewear', 'embroidery', 'private label', 'fashion'],
    textile: ['textile', 'woven', 'yarn', 'fabric', 'dyeing'],
    electronics: ['electronic', 'pcb', 'smt', 'iot', 'box build'],
    aerospace: ['aerospace', 'defense'],
    automotive: ['automotive'],
    medical: ['medical'],
    energy: ['energy', 'power'],
    precision: ['precision', 'grinding', 'milling'],
    heavy: ['heavy', 'industrial'],
    industrial: ['industrial', 'heavy'],
    defense: ['defense', 'aerospace']
};

function cardMatchesCategory(card, category) {
    const keywords = categoryKeywords[category] || [category];
    const tags = Array.from(card.querySelectorAll('.tag')).map(t => t.textContent.toLowerCase());
    return keywords.some(kw => tags.some(tag => tag.includes(kw)));
}

// Update active filters display
function updateActiveFilters() {
    const chips = [];
    
    // Add capability chips
    activeFilters.capabilities.forEach(cap => {
        const label = document.querySelector(`input[value="${cap}"]`).closest('label').querySelector('.label-text').textContent;
        chips.push(createFilterChip(label, 'capability', cap));
    });
    
    // Add location chips
    activeFilters.locations.forEach(loc => {
        const label = document.querySelector(`input[value="${loc}"]`).closest('label').querySelector('.label-text').textContent;
        chips.push(createFilterChip(label, 'location', loc));
    });
    
    // Add rating chip
    if (activeFilters.rating) {
        chips.push(createFilterChip(`Rating ${activeFilters.rating}+`, 'rating', activeFilters.rating));
    }
    
    activeFiltersContainer.innerHTML = chips.join('');
    
    // Add remove handlers
    document.querySelectorAll('.remove-chip').forEach(btn => {
        btn.addEventListener('click', function() {
            const type = this.dataset.type;
            const value = this.dataset.value;
            removeFilter(type, value);
        });
    });
}

function createFilterChip(label, type, value) {
    return `
        <span class="active-chip">
            ${label}
            <button class="remove-chip" data-type="${type}" data-value="${value}">×</button>
        </span>
    `;
}

function removeFilter(type, value) {
    if (type === 'capability') {
        activeFilters.capabilities = activeFilters.capabilities.filter(c => c !== value);
        document.querySelector(`input[value="${value}"]`).checked = false;
    } else if (type === 'location') {
        activeFilters.locations = activeFilters.locations.filter(l => l !== value);
        document.querySelector(`input[value="${value}"]`).checked = false;
    } else if (type === 'rating') {
        activeFilters.rating = null;
        document.querySelector(`input[name="rating"][value="${value}"]`).checked = false;
    }
    filterSuppliers();
}

// Filter suppliers
function filterSuppliers() {
    let visibleCount = 0;
    
    supplierCards.forEach(card => {
        // This is a simplified filter - in a real app, you'd check actual data attributes
        // For demo purposes, we'll show all cards but update the count
        card.style.display = 'block';
        visibleCount++;
    });
    
    // Animate the count change
    animateValue(resultsCount, parseInt(resultsCount.textContent.replace(/,/g, '')), visibleCount * 200, 500);
    updateActiveFilters();
}

// Animate number change
function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString();
    }, 16);
}

// Filter change handlers
filterCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        const value = this.value;
        const type = this.closest('.filter-section').querySelector('.filter-title').textContent.toLowerCase();
        
        if (type.includes('capabilit')) {
            if (this.checked) {
                activeFilters.capabilities.push(value);
            } else {
                activeFilters.capabilities = activeFilters.capabilities.filter(c => c !== value);
            }
        } else if (type.includes('location')) {
            if (this.checked) {
                activeFilters.locations.push(value);
            } else {
                activeFilters.locations = activeFilters.locations.filter(l => l !== value);
            }
        } else if (type.includes('certification')) {
            if (this.checked) {
                activeFilters.certifications.push(value);
            } else {
                activeFilters.certifications = activeFilters.certifications.filter(c => c !== value);
            }
        } else if (type.includes('tier')) {
            activeFilters.tier = value;
        } else if (type.includes('rating')) {
            activeFilters.rating = value;
        }
        
        filterSuppliers();
    });
});

// Clear all filters
document.getElementById('clearFilters').addEventListener('click', () => {
    activeFilters = {
        capabilities: [],
        locations: [],
        certifications: [],
        tier: 'all',
        rating: null
    };
    
    filterCheckboxes.forEach(cb => {
        cb.checked = false;
    });
    
    document.querySelector('input[name="tier"][value="all"]').checked = true;
    
    filterSuppliers();
});

// Quick chip filters
const quickChips = document.querySelectorAll('.quick-chip');
quickChips.forEach(chip => {
    chip.addEventListener('click', () => {
        quickChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        
        const filter = chip.dataset.filter;
        
        if (filter === 'all') {
            supplierCards.forEach(card => card.style.display = 'block');
        } else {
            supplierCards.forEach(card => {
                card.style.display = cardMatchesCategory(card, filter) ? 'block' : 'none';
            });
        }
    });
});

// Search functionality
const searchInput = document.getElementById('supplierSearch');
const searchBtn = document.querySelector('.search-btn');

function performSearch() {
    const query = searchInput.value.toLowerCase().trim();
    
    if (!query) {
        supplierCards.forEach(card => card.style.display = 'block');
        return;
    }
    
    supplierCards.forEach(card => {
        const name = card.querySelector('.supplier-name')?.textContent?.toLowerCase() || '';
        const location = card.querySelector('.supplier-location')?.textContent?.toLowerCase() || '';
        const desc = card.querySelector('.supplier-desc')?.textContent?.toLowerCase() || '';
        const tags = Array.from(card.querySelectorAll('.tag, .cert-badge')).map(t => t.textContent.toLowerCase());
        
        const matches = name.includes(query) || 
                       location.includes(query) || 
                       desc.includes(query) ||
                       tags.some(tag => tag.includes(query));
        
        card.style.display = matches ? 'block' : 'none';
    });
}

searchInput.addEventListener('input', debounce(performSearch, 300));
searchBtn.addEventListener('click', performSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        performSearch();
    }
});

// Debounce utility
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Sort functionality
const sortSelect = document.querySelector('.sort-select');
sortSelect.addEventListener('change', function() {
    const sortValue = this.value;
    const cards = Array.from(supplierCards);
    const container = document.querySelector('.suppliers-results');
    
    cards.sort((a, b) => {
        if (sortValue === 'rating') {
            const ratingA = parseFloat(a.querySelector('.rating-value').textContent);
            const ratingB = parseFloat(b.querySelector('.rating-value').textContent);
            return ratingB - ratingA;
        } else if (sortValue === 'projects') {
            const getProjectsCount = (card) => {
                const projectStat = Array.from(card.querySelectorAll('.supplier-stats-row .stat')).find(
                    stat => stat.querySelector('.stat-label')?.textContent?.trim().toLowerCase() === 'projects'
                );
                if (!projectStat) return -1;
                const val = parseInt((projectStat.querySelector('.stat-value')?.textContent || '').replace(/[^0-9]/g, ''), 10);
                return Number.isNaN(val) ? -1 : val;
            };
            return getProjectsCount(b) - getProjectsCount(a);
        }
        return 0;
    });
    
    cards.forEach(card => container.appendChild(card));
});

// Pagination
const pageButtons = document.querySelectorAll('.page-number');
pageButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        if (this.classList.contains('active')) return;
        
        pageButtons.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        // Scroll to top of results
        document.querySelector('.suppliers-results').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// Request Quote button - link to main RFQ form
document.querySelectorAll('.supplier-actions .btn-primary').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const supplierName = this.closest('.supplier-card').querySelector('.supplier-name').textContent;
        
        // Store selected supplier in session and redirect to RFQ
        sessionStorage.setItem('selectedSupplier', supplierName);
        window.location.href = 'index.html#rfq';
    });
});

// View Profile modal for each supplier card
function openSupplierProfileModal(card) {
    const name = card.querySelector('.supplier-name')?.textContent?.trim() || 'Verified Supplier';
    const location = card.querySelector('.supplier-location')?.textContent?.trim() || 'India';
    const rating = card.querySelector('.rating-value')?.textContent?.trim() || '4.8';
    const desc = card.dataset.summary || card.querySelector('.supplier-desc')?.textContent?.trim() || '';
    const website = card.dataset.website || '';
    const tags = Array.from(card.querySelectorAll('.supplier-tags .tag, .supplier-certifications .cert-badge')).map(el => el.textContent.trim());
    const stats = Array.from(card.querySelectorAll('.supplier-stats-row .stat')).map(stat => ({
        label: stat.querySelector('.stat-label')?.textContent?.trim() || '',
        value: stat.querySelector('.stat-value')?.textContent?.trim() || ''
    }));

    let overlay = document.getElementById('supplierProfileOverlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'supplierProfileOverlay';
        overlay.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,0.65);z-index:2000;display:flex;align-items:center;justify-content:center;padding:20px;';
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) overlay.remove();
        });
        document.body.appendChild(overlay);
    }

    const modal = document.createElement('div');
    modal.style.cssText = 'background:#fff;border-radius:16px;max-width:580px;width:100%;max-height:88vh;overflow-y:auto;padding:28px;box-shadow:0 20px 25px -5px rgba(15,23,42,0.2);';

    const header = document.createElement('div');
    header.style.cssText = 'display:flex;justify-content:space-between;align-items:flex-start;gap:16px;margin-bottom:14px;';

    const titleWrap = document.createElement('div');
    const h2 = document.createElement('h2');
    h2.textContent = name;
    h2.style.cssText = 'font-size:22px;color:#0F172A;margin-bottom:4px;';
    const locEl = document.createElement('p');
    locEl.textContent = `${location} · Rating ${rating} ★ · Verified Makrbazar MSME`;
    locEl.style.cssText = 'font-size:13px;color:#64748B;';
    titleWrap.append(h2, locEl);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.textContent = '×';
    closeBtn.setAttribute('aria-label', 'Close profile');
    closeBtn.style.cssText = 'background:#F1F5F9;border:none;border-radius:8px;width:32px;height:32px;font-size:20px;cursor:pointer;color:#334155;';
    closeBtn.addEventListener('click', () => overlay.remove());

    header.append(titleWrap, closeBtn);

    const descEl = document.createElement('p');
    descEl.textContent = desc;
    descEl.style.cssText = 'font-size:14px;color:#475569;margin-bottom:16px;line-height:1.6;';

    const tagsWrap = document.createElement('div');
    tagsWrap.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px;';
    tags.forEach(tag => {
        const span = document.createElement('span');
        span.textContent = tag;
        span.style.cssText = 'padding:4px 10px;border-radius:999px;background:#EFF6FF;color:#1D4ED8;font-size:12px;font-weight:600;';
        tagsWrap.appendChild(span);
    });

    const statsGrid = document.createElement('div');
    statsGrid.style.cssText = 'display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-bottom:20px;padding:14px;background:#F8FAFC;border-radius:12px;border:1px solid #E2E8F0;';
    stats.forEach(s => {
        const cell = document.createElement('div');
        const val = document.createElement('div');
        val.textContent = s.value;
        val.style.cssText = 'font-size:16px;font-weight:700;color:#0F172A;';
        const lbl = document.createElement('div');
        lbl.textContent = s.label;
        lbl.style.cssText = 'font-size:12px;color:#64748B;';
        cell.append(val, lbl);
        statsGrid.appendChild(cell);
    });

    const actions = document.createElement('div');
    actions.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;';
    if (website && /^https?:\/\//i.test(website)) {
        const siteLink = document.createElement('a');
        siteLink.href = website;
        siteLink.target = '_blank';
        siteLink.rel = 'noopener noreferrer';
        siteLink.className = 'btn btn-ghost';
        siteLink.textContent = 'Official Website ↗';
        actions.appendChild(siteLink);
    }
    const quoteBtn = document.createElement('a');
    quoteBtn.href = 'index.html#rfq';
    quoteBtn.className = 'btn btn-primary';
    quoteBtn.textContent = 'Request Quote from Supplier';
    quoteBtn.addEventListener('click', () => {
        sessionStorage.setItem('selectedSupplier', name);
    });
    const dismissBtn = document.createElement('button');
    dismissBtn.type = 'button';
    dismissBtn.className = 'btn btn-ghost';
    dismissBtn.textContent = 'Close';
    dismissBtn.addEventListener('click', () => overlay.remove());
    actions.append(dismissBtn, quoteBtn);

    modal.append(header, descEl, tagsWrap, statsGrid, actions);
    overlay.innerHTML = '';
    overlay.appendChild(modal);
}

document.querySelectorAll('.view-profile-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const card = this.closest('.supplier-card');
        if (card) openSupplierProfileModal(card);
    });
});

// URL parameter handling for category filter
function handleUrlParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    
    if (category) {
        // Try to find matching quick chip
        const chip = document.querySelector(`.quick-chip[data-filter="${category}"]`);
        if (chip) {
            chip.click();
            // Scroll to results
            document.querySelector('.suppliers-results').scrollIntoView({ behavior: 'smooth' });
        } else {
            // Try checkbox filter
            const checkbox = document.querySelector(`.filter-checkbox input[value="${category}"]`);
            if (checkbox) {
                checkbox.checked = true;
                activeFilters.capabilities.push(category);
            }
            // Tag-match so categories without a chip (aerospace, energy, ...) still filter
            let matched = 0;
            supplierCards.forEach(card => {
                const show = cardMatchesCategory(card, category);
                card.style.display = show ? 'block' : 'none';
                if (show) matched++;
            });
            if (!matched) {
                filterSuppliers();
            }
            document.querySelector('.suppliers-results').scrollIntoView({ behavior: 'smooth' });
        }
    }
}

// Initialize
handleUrlParams();
updateActiveFilters();

// Header scroll effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 100) {
        header.style.boxShadow = '0 4px 6px -1px rgba(15, 23, 42, 0.1)';
    } else {
        header.style.boxShadow = 'none';
    }
});

console.log('Makrbazar Suppliers page initialized');
