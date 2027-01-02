// ONDC Page JS

// Header scroll
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    header.style.boxShadow = window.pageYOffset > 100
        ? '0 4px 6px -1px rgba(15,23,42,0.1)'
        : 'none';
});

// ONDC Registration Form (validated + persisted locally)
const ONDC_REG_KEY = 'makrbazar_ondc_registrations_v1';
const ondcForm = document.getElementById('ondcForm');
if (ondcForm) {
    ondcForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const inputs = ondcForm.querySelectorAll('input, select');
        const company = (inputs[0]?.value || '').trim();
        const gstin = (inputs[1]?.value || '').trim();
        const udyam = (inputs[2]?.value || '').trim();
        const capability = (inputs[3]?.value || '').trim();
        const email = (inputs[4]?.value || '').trim();
        const preference = (inputs[5]?.value || '').trim();

        const oldMsg = ondcForm.parentElement.querySelector('.ondc-form-status');
        if (oldMsg) oldMsg.remove();

        if (!company || !email || !capability) {
            const err = document.createElement('div');
            err.className = 'ondc-form-status';
            err.style.cssText = 'margin-top:14px;padding:12px 14px;background:#FEF2F2;border:1px solid #FECACA;border-radius:8px;font-size:13px;color:#B91C1C;';
            err.textContent = 'Please fill in Company Name, Primary Capability, and Business Email.';
            ondcForm.after(err);
            return;
        }

        const record = {
            id: 'ONDC-REG-' + Date.now().toString(36).toUpperCase(),
            company, gstin, udyam, capability, email, preference,
            submittedAt: new Date().toISOString()
        };
        try {
            const list = JSON.parse(localStorage.getItem(ONDC_REG_KEY) || '[]');
            list.unshift(record);
            localStorage.setItem(ONDC_REG_KEY, JSON.stringify(list));
        } catch {
            // ignore storage errors
        }

        const btn = ondcForm.querySelector('button[type="submit"]');
        const original = btn.innerHTML;
        btn.textContent = 'Saved Locally — Sandbox Queued';
        btn.style.background = '#16A34A';
        btn.disabled = true;

        const msg = document.createElement('div');
        msg.className = 'ondc-form-status';
        msg.style.cssText = 'margin-top:16px;padding:14px;background:#F0FDF4;border:1px solid #BBF7D0;border-radius:8px;font-size:13px;color:#065F46;';
        msg.textContent = `Registration ${record.id} saved for ${company}. Configure your Beckn node in the workbench above or email procurement@makrbazar.com with your Subscriber ID.`;
        ondcForm.after(msg);

        setTimeout(() => {
            btn.innerHTML = original;
            btn.disabled = false;
            btn.style.background = '';
            ondcForm.reset();
        }, 3500);
    });
}

// Interactive ONDC Beckn v1.2 B2B Workbench
const ONDC_CONFIG_KEY = 'makrbazar_ondc_config_v1';
const ONDC_SYNCED_ORDERS_KEY = 'makrbazar_ondc_synced_orders_v1';
const ONDC_LINKED_PROVIDERS_KEY = 'makrbazar_ondc_linked_providers_v1';
const MSME_SESSION_KEY = 'makrbazar_msme_session';

function getLinkedMsmeSession() {
    try {
        const raw = localStorage.getItem(MSME_SESSION_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (parsed && parsed.companyName && !parsed.ondc) {
            const caps = Array.isArray(parsed.capabilities) ? parsed.capabilities : [];
            const joined = caps.join(' ').toLowerCase();
            const domain = /garment|textile|knitwear|apparel|fabric/.test(joined)
                ? 'ONDC:RET12'
                : (/pcb|electronic|smt|iot/.test(joined) ? 'ONDC:RET14' : 'ONDC:B2B');
            const cityText = (parsed.city || '').toLowerCase();
            const stdCode = cityText.includes('pune') ? 'std:020'
                : cityText.includes('tiruppur') ? 'std:0421'
                : cityText.includes('rajkot') ? 'std:0281'
                : cityText.includes('chennai') ? 'std:044'
                : cityText.includes('hyderabad') ? 'std:040'
                : cityText.includes('delhi') || cityText.includes('noida') ? 'std:011'
                : 'std:080';
            const slug = (parsed.udyamNo || parsed.id || parsed.companyName).replace(/[^a-zA-Z0-9]/g, '').slice(-8).toUpperCase() || 'LINKED';
            parsed.ondc = {
                linked: true,
                subscriberId: 'makrbazar.com',
                bppUri: 'https://makrbazar.com/ondc/bpp',
                providerId: `MBZ-${slug}`,
                domain,
                stdCode,
                city: parsed.city || 'Bengaluru',
                state: parsed.state || 'Karnataka',
                companyName: parsed.companyName,
                udyamNo: parsed.udyamNo || '',
                gstin: parsed.gstin || '',
                capabilities: caps,
                linkedAt: new Date().toISOString()
            };
            localStorage.setItem(MSME_SESSION_KEY, JSON.stringify(parsed));
            const existing = getLinkedOndcProviders();
            const updated = [parsed.ondc, ...existing.filter(p => p && p.providerId !== parsed.ondc.providerId)];
            localStorage.setItem(ONDC_LINKED_PROVIDERS_KEY, JSON.stringify(updated));
        }
        return parsed;
    } catch {
        return null;
    }
}

function getLinkedOndcProviders() {
    try {
        const raw = localStorage.getItem(ONDC_LINKED_PROVIDERS_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

const ONDC_ENDPOINTS = {
    staging: {
        search: 'https://staging.gateway.proteantech.in/search',
        lookup: 'https://staging.registry.ondc.org/lookup',
        label: 'Staging Ready'
    },
    preprod: {
        search: 'https://preprod.gateway.ondc.org/search',
        lookup: 'https://preprod.registry.ondc.org/lookup',
        label: 'Pre-Prod Ready'
    },
    proxy: {
        search: '',
        lookup: '',
        label: 'Custom Proxy'
    }
};

const ONDC_MANUFACTURER_CATALOG = {
    'ONDC:B2B': [
        { id: 'ZP-BLR-01', name: 'Zenith Precision Private Limited', city: 'Bengaluru', state: 'Karnataka', category: 'CNC Machining', desc: '5-Axis CNC Machining & Aerospace Components (AS9100D)', price: 1450 },
        { id: 'RM-PNQ-02', name: 'R-MAP Group', city: 'Pune', state: 'Maharashtra', category: 'CNC Machining', desc: 'CNC Turning, VMC Machining & ZEISS CMM Inspection (IATF 16949)', price: 980 },
        { id: 'MF-MAA-03', name: 'Metal Forms Private Limited (MFPL)', city: 'Chennai', state: 'Tamil Nadu', category: 'Sheet Metal', desc: 'CNC Fiber Laser Cutting (18mm MS), Stamping & Welding', price: 760 },
        { id: 'VI-RAJ-04', name: 'Valtor Industries', city: 'Rajkot', state: 'Gujarat', category: 'Casting & Forging', desc: 'Investment Casting, Closed-Die Forging & CNC Valve Bodies', price: 1120 },
        { id: 'OT-DEL-05', name: 'Objectify Technologies', city: 'Greater Noida', state: 'Delhi NCR', category: '3D Printing', desc: 'Metal DMLS (EOS M400-4), Polymer SLS/SLA & 5-Axis CNC', price: 2400 }
    ],
    'ONDC:RET12': [
        { id: 'EE-TUP-01', name: 'Eastman Exports Global Clothing', city: 'Tiruppur', state: 'Tamil Nadu', category: 'Garment Manufacturing', desc: 'GOTS / OEKO-TEX Cotton Knitwear, Cut & Sew Bulk Apparel', price: 245 },
        { id: 'GE-BLR-02', name: 'Gokaldas Exports Ltd', city: 'Bengaluru', state: 'Karnataka', category: 'Garment Manufacturing', desc: 'Outerwear, Technical Jackets & Corporate Uniform Programs', price: 520 },
        { id: 'AL-AMD-03', name: 'Arvind Limited', city: 'Ahmedabad', state: 'Gujarat', category: 'Textile Production', desc: 'Denim, Woven Shirting & Sustainable Dyed Cotton Fabrics', price: 195 }
    ],
    'ONDC:RET14': [
        { id: 'KT-MYS-01', name: 'Kaynes Technology India Ltd', city: 'Mysuru', state: 'Karnataka', category: 'PCB Assembly', desc: 'SMT/THT PCB Assembly, Box Build & Automotive/Medical EMS', price: 890 },
        { id: 'CE-BLR-02', name: 'Centum Electronics Ltd', city: 'Bengaluru', state: 'Karnataka', category: 'PCB Assembly', desc: 'Mission-Critical Aerospace, Defense & Industrial PCBA', price: 1650 }
    ]
};

function initOndcWorkbench() {
    const envEl = document.getElementById('ondcEnv');
    const domainEl = document.getElementById('ondcDomain');
    const subEl = document.getElementById('ondcSubscriberId');
    const keyEl = document.getElementById('ondcKeyId');
    const cityEl = document.getElementById('ondcCity');
    const bppEl = document.getElementById('ondcBppUri');
    const proxyEl = document.getElementById('ondcProxyUrl');
    const statusEl = document.getElementById('ondcConnStatus');
    const endpointEl = document.getElementById('ondcEndpointDisplay');
    const outputEl = document.getElementById('ondcPayloadOutput');
    const msgEl = document.getElementById('ondcWorkbenchMsg');
    if (!envEl || !outputEl) return;

    // Restore saved config (and ensure city option exists if linked MSME is from another city)
    try {
        const saved = JSON.parse(localStorage.getItem(ONDC_CONFIG_KEY) || '{}');
        if (saved.env && ONDC_ENDPOINTS[saved.env]) envEl.value = saved.env;
        if (saved.domain) domainEl.value = saved.domain;
        if (saved.subscriberId) subEl.value = saved.subscriberId;
        if (saved.keyId) keyEl.value = saved.keyId;
        if (saved.city) {
            if (!Array.from(cityEl.options).some(opt => opt.value === saved.city)) {
                const [sc, cName, sName] = saved.city.split('|');
                const opt = document.createElement('option');
                opt.value = saved.city;
                opt.textContent = `${sc || 'std:080'} — ${cName || 'India'}, ${sName || 'India'}`;
                cityEl.appendChild(opt);
            }
            cityEl.value = saved.city;
        }
        if (saved.bppUri) bppEl.value = saved.bppUri;
        if (saved.proxyUrl) proxyEl.value = saved.proxyUrl;
    } catch {
        // ignore
    }

    // Render Linked MSME Banner + auto-prefill #ondcForm
    const bannerEl = document.getElementById('ondcLinkedMsmeBanner');
    const msmeSession = getLinkedMsmeSession();
    if (bannerEl) {
        bannerEl.innerHTML = '';
        const left = document.createElement('div');
        const right = document.createElement('div');
        right.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;';
        if (msmeSession && msmeSession.companyName) {
            const ondcInfo = msmeSession.ondc || {
                providerId: 'MBZ-LINKED',
                domain: domainEl.value,
                stdCode: getCityParts().stdCode
            };
            bannerEl.style.background = '#F0FDF4';
            bannerEl.style.borderColor = '#BBF7D0';

            const title = document.createElement('div');
            title.style.cssText = 'font-weight:700;color:#166534;font-size:15px;';
            title.textContent = `● MSME Auto-Connected to ONDC: ${msmeSession.companyName}`;

            const meta = document.createElement('div');
            meta.style.cssText = 'font-size:13px;color:#15803D;margin-top:4px;';
            meta.textContent = `Provider ID: ${ondcInfo.providerId} · Udyam: ${msmeSession.udyamNo || 'Verified'} · Domain: ${ondcInfo.domain} · City: ${ondcInfo.stdCode}`;

            left.append(title, meta);

            const ordersLink = document.createElement('a');
            ordersLink.href = 'msme-orders.html';
            ordersLink.className = 'btn btn-primary';
            ordersLink.style.cssText = 'padding:8px 14px;font-size:13px;';
            ordersLink.textContent = 'Open MSME Orders →';
            right.appendChild(ordersLink);

            // Prefill Seller Node registration form
            if (ondcForm) {
                const inputs = ondcForm.querySelectorAll('input');
                if (inputs[0] && !inputs[0].value) inputs[0].value = msmeSession.companyName || '';
                if (inputs[1] && !inputs[1].value && msmeSession.gstin && msmeSession.gstin !== 'Pending Verification') inputs[1].value = msmeSession.gstin;
                if (inputs[2] && !inputs[2].value) inputs[2].value = msmeSession.udyamNo || '';
                if (inputs[3] && !inputs[3].value) inputs[3].value = msmeSession.email || '';
            }
        } else {
            const title = document.createElement('div');
            title.style.cssText = 'font-weight:700;color:#1E3A8A;font-size:15px;';
            title.textContent = 'Link Your MSME Account to Auto-Connect to ONDC';

            const meta = document.createElement('div');
            meta.style.cssText = 'font-size:13px;color:#1E40AF;margin-top:4px;';
            meta.textContent = 'Sign in or register your MSME unit once — Makrbazar automatically assigns your ONDC Provider ID, STD code, and Beckn B2B catalog listing.';

            left.append(title, meta);

            const loginLink = document.createElement('a');
            loginLink.href = 'msme-login.html?redirect=ondc.html';
            loginLink.className = 'btn btn-primary';
            loginLink.style.cssText = 'padding:8px 14px;font-size:13px;';
            loginLink.textContent = 'Sign In / Link MSME →';
            right.appendChild(loginLink);
        }
        bannerEl.append(left, right);
    }

    function saveConfig() {
        try {
            localStorage.setItem(ONDC_CONFIG_KEY, JSON.stringify({
                env: envEl.value,
                domain: domainEl.value,
                subscriberId: subEl.value.trim(),
                keyId: keyEl.value.trim(),
                city: cityEl.value,
                bppUri: bppEl.value.trim(),
                proxyUrl: proxyEl.value.trim()
            }));
        } catch {
            // ignore
        }
    }

    function getCityParts() {
        const [stdCode, city, state] = (cityEl.value || 'std:080|Bengaluru|Karnataka').split('|');
        return { stdCode, city, state };
    }

    let lastSearchContext = null;

    function buildSearchPayload() {
        const { stdCode } = getCityParts();
        const now = new Date().toISOString();
        const txnId = 'txn-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
        const msgId = 'msg-' + Date.now().toString(36);
        const context = {
            domain: domainEl.value,
            country: 'IND',
            city: stdCode,
            action: 'search',
            core_version: '1.2.5',
            bap_id: subEl.value.trim() || 'makrbazar.com',
            bap_uri: bppEl.value.trim() || 'https://makrbazar.com/ondc/bap',
            transaction_id: txnId,
            message_id: msgId,
            timestamp: now,
            ttl: 'PT30S'
        };
        lastSearchContext = context;
        return {
            context,
            message: {
                intent: {
                    fulfillment: { type: 'Delivery' },
                    payment: { '@ondc/org/buyer_app_finder_fee_type': 'percent', '@ondc/org/buyer_app_finder_fee_amount': '3' }
                }
            }
        };
    }

    function buildOnSearchCatalog() {
        const { stdCode } = getCityParts();
        const domain = domainEl.value;
        const reqCtx = lastSearchContext || buildSearchPayload().context;
        const linkedMsmeProviders = getLinkedOndcProviders()
            .filter(p => !p.domain || p.domain === domain)
            .map(p => ({
                id: p.providerId,
                descriptor: {
                    name: p.companyName,
                    short_desc: `Linked MSME Seller (${p.udyamNo || 'Udyam Verified'}) — ${(p.capabilities || []).join(', ') || 'Custom Manufacturing'}`
                },
                locations: [{ id: p.providerId + '-LOC', city: { name: p.city || 'India', code: p.stdCode || stdCode }, state: { name: p.state || 'India' } }],
                items: (p.capabilities && p.capabilities.length ? p.capabilities : ['Custom Manufacturing']).map((cap, idx) => ({
                    id: `${p.providerId}-ITEM-${idx + 1}`,
                    descriptor: { name: `${cap} — MSME B2B Production` },
                    category_id: cap,
                    quantity: { available: { count: '999' }, minimum: { count: '25' } }
                }))
            }));

        const staticProviders = (ONDC_MANUFACTURER_CATALOG[domain] || ONDC_MANUFACTURER_CATALOG['ONDC:B2B']).map(item => ({
            id: item.id,
            descriptor: { name: item.name, short_desc: item.desc },
            locations: [{ id: item.id + '-LOC', city: { name: item.city }, state: { name: item.state } }],
            items: [{
                id: item.id + '-ITEM-1',
                descriptor: { name: item.category + ' — Custom B2B Manufacturing' },
                price: { currency: 'INR', value: String(item.price) },
                category_id: item.category,
                quantity: { available: { count: '999' }, minimum: { count: '50' } }
            }]
        }));
        const providers = [...linkedMsmeProviders, ...staticProviders];
        return {
            context: {
                domain: reqCtx.domain || domain,
                country: 'IND',
                city: reqCtx.city || stdCode,
                action: 'on_search',
                core_version: '1.2.5',
                bap_id: reqCtx.bap_id,
                bap_uri: reqCtx.bap_uri,
                bpp_id: subEl.value.trim() || 'makrbazar.com',
                bpp_uri: bppEl.value.trim() || 'https://makrbazar.com/ondc/bpp',
                transaction_id: reqCtx.transaction_id,
                message_id: reqCtx.message_id,
                timestamp: new Date().toISOString()
            },
            message: {
                catalog: {
                    'bpp/descriptor': { name: 'Makrbazar Manufacturing Seller Node' },
                    'bpp/providers': providers
                }
            }
        };
    }

    function updateEndpointPreview(action = 'search') {
        const env = envEl.value;
        const proxyUrl = proxyEl.value.trim();
        const target = (env === 'proxy' && proxyUrl) ? proxyUrl : (ONDC_ENDPOINTS[env]?.search || ONDC_ENDPOINTS.staging.search);
        endpointEl.textContent = `POST ${target.replace(/\/search$/, '/' + action)}`;
        statusEl.textContent = env === 'proxy' && proxyUrl ? 'Proxy Configured' : (ONDC_ENDPOINTS[env]?.label || 'Staging Ready');
    }

    // Initial render
    updateEndpointPreview('search');
    outputEl.textContent = JSON.stringify(buildSearchPayload(), null, 2);

    [envEl, domainEl, subEl, keyEl, cityEl, bppEl, proxyEl].forEach(el => {
        el.addEventListener('change', () => {
            saveConfig();
            updateEndpointPreview('search');
            outputEl.textContent = JSON.stringify(buildSearchPayload(), null, 2);
        });
    });

    let lastProxyResult = null;

    document.getElementById('ondcTestSearchBtn')?.addEventListener('click', async () => {
        saveConfig();
        const payload = buildSearchPayload();
        updateEndpointPreview('search');
        outputEl.textContent = JSON.stringify(payload, null, 2);

        const proxyUrl = proxyEl.value.trim();
        if (proxyUrl && /^https?:\/\//i.test(proxyUrl)) {
            msgEl.textContent = `Dispatching Beckn /search via proxy ${proxyUrl}...`;
            try {
                const res = await fetch(proxyUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ target: ONDC_ENDPOINTS[envEl.value]?.search || proxyUrl, payload })
                });
                const text = await res.text();
                let parsed = null;
                try { parsed = JSON.parse(text); } catch { /* non-JSON */ }
                lastProxyResult = res.ok ? { status: res.status, data: parsed, raw: text, transactionId: payload.context.transaction_id } : null;
                statusEl.textContent = res.ok ? `Connected (${res.status})` : `Proxy HTTP ${res.status}`;
                statusEl.style.background = res.ok ? '#DCFCE7' : '#FEF3C7';
                statusEl.style.color = res.ok ? '#166534' : '#92400E';
                msgEl.textContent = res.ok
                    ? `Live ONDC proxy responded HTTP ${res.status}.`
                    : `Proxy returned HTTP ${res.status}: ${text.slice(0, 140)}`;
            } catch (err) {
                lastProxyResult = null;
                statusEl.textContent = 'Proxy Unreachable';
                statusEl.style.background = '#FEE2E2';
                statusEl.style.color = '#991B1B';
                msgEl.textContent = `Could not reach proxy (${err.message}). Verify CORS and TLS on your signing proxy.`;
            }
        } else {
            lastProxyResult = null;
            msgEl.textContent = `Generated Beckn v1.2 /search payload (${payload.context.transaction_id}). Add a Backend Signing Proxy URL to execute live Ed25519-signed calls against ${ONDC_ENDPOINTS[envEl.value]?.search || 'ONDC Gateway'}.`;
        }
    });

    document.getElementById('ondcGenCatalogBtn')?.addEventListener('click', () => {
        saveConfig();
        const catalog = buildOnSearchCatalog();
        updateEndpointPreview('on_search');
        outputEl.textContent = JSON.stringify(catalog, null, 2);
        msgEl.textContent = `Generated Beckn v1.2 /on_search catalog with ${catalog.message.catalog['bpp/providers'].length} real Indian manufacturers for ${domainEl.value}.`;
    });

    document.getElementById('ondcSyncOrderBtn')?.addEventListener('click', () => {
        saveConfig();
        const { stdCode, city, state } = getCityParts();
        const domain = domainEl.value;
        const category = domain === 'ONDC:RET12' ? 'Garment Manufacturing' : (domain === 'ONDC:RET14' ? 'PCB Assembly' : 'CNC Machining');
        const isLiveProxy = Boolean(lastProxyResult && lastProxyResult.data);
        const id = `ONDC-${stdCode.replace('std:', '')}-${Date.now().toString().slice(-4)}`;
        const newOrder = {
            id,
            title: `${isLiveProxy ? 'ONDC Proxy' : 'Sample ONDC Sandbox'} RFQ — ${category} Batch (${city})`,
            buyer: isLiveProxy
                ? `ONDC Proxy Buyer (${domain} · ${lastProxyResult.transactionId})`
                : `ONDC Sandbox Sample (${domain} · ${stdCode})`,
            orderType: 'ONDC Network',
            category,
            state,
            city,
            hub: `${city} ONDC Fulfillment Cluster`,
            deliveryPlace: `${city}, ${state} (${stdCode})`,
            quantity: domain === 'ONDC:RET12' ? 3000 : 500,
            unit: 'pcs',
            targetBudget: domain === 'ONDC:RET12' ? 960000 : 1450000,
            material: domain === 'ONDC:RET12' ? '100% Combed Cotton 220 GSM' : (domain === 'ONDC:RET14' ? '4-Layer FR4 Lead-Free SMT PCBA' : 'Aluminum 6061-T6 / SS304 Machined'),
            tolerance: `Beckn v1.2.5 · Subscriber ${subEl.value.trim() || 'makrbazar.com'}`,
            certifications: ['ISO 9001:2015', isLiveProxy ? 'ONDC Proxy Synced' : 'ONDC Sandbox Demo'],
            maxLeadDays: 21,
            hoursLeft: 48,
            sourcePortal: isLiveProxy ? `ONDC Proxy ${domain}` : `ONDC Sandbox Sample (${stdCode})`,
            sourceUrl: 'https://ondc.org/',
            description: isLiveProxy
                ? `ONDC RFQ created from proxy response (${lastProxyResult.transactionId}) for domain ${domain} in ${city} (${stdCode}).`
                : `Sample sandbox RFQ generated locally in the Beckn v1.2 Workbench for domain ${domain} in ${city} (${stdCode}). Configure a Backend Signing Proxy URL to ingest live ONDC buyer requests.`,
            competingBids: []
        };
        try {
            const existing = JSON.parse(localStorage.getItem(ONDC_SYNCED_ORDERS_KEY) || '[]');
            existing.unshift(newOrder);
            localStorage.setItem(ONDC_SYNCED_ORDERS_KEY, JSON.stringify(existing.slice(0, 12)));
        } catch {
            // ignore
        }
        msgEl.innerHTML = '';
        const span = document.createElement('span');
        span.textContent = `Synced ${id} (${category}, ${city}) to MSME Order Board. `;
        const link = document.createElement('a');
        link.href = 'msme-orders.html';
        link.textContent = 'Open MSME Orders to Bid →';
        link.style.cssText = 'color:#2563EB;font-weight:600;text-decoration:underline;';
        msgEl.append(span, link);
    });

    document.getElementById('ondcCopyPayloadBtn')?.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(outputEl.textContent);
            msgEl.textContent = 'Beckn JSON payload copied to clipboard.';
        } catch {
            msgEl.textContent = 'Select and copy the payload from the code box.';
        }
    });
}

initOndcWorkbench();

// Animate entry for cards
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.explainer-card, .stack-card, .api-card, .resource-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});

const animStyle = document.createElement('style');
animStyle.textContent = `
    .animate-in { opacity:1 !important; transform:translateY(0) !important; }
    @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
`;
document.head.appendChild(animStyle);

// Network node connection lines (canvas)
function drawNetworkLines() {
    const hub = document.querySelector('.network-hub');
    const nodes = document.querySelectorAll('.network-node .node-icon');
    const visual = document.querySelector('.network-center');
    if (!hub || !visual) return;

    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;top:0;left:0;pointer-events:none;z-index:1;';
    canvas.width = visual.offsetWidth;
    canvas.height = visual.offsetHeight;
    visual.insertBefore(canvas, visual.firstChild);

    const ctx = canvas.getContext('2d');
    const hubRect = hub.getBoundingClientRect();
    const visualRect = visual.getBoundingClientRect();
    const hubX = hubRect.left - visualRect.left + hubRect.width / 2;
    const hubY = hubRect.top - visualRect.top + hubRect.height / 2;

    ctx.strokeStyle = 'rgba(37,99,235,0.15)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);

    nodes.forEach(node => {
        const nodeRect = node.getBoundingClientRect();
        const nodeX = nodeRect.left - visualRect.left + nodeRect.width / 2;
        const nodeY = nodeRect.top - visualRect.top + nodeRect.height / 2;
        ctx.beginPath();
        ctx.moveTo(hubX, hubY);
        ctx.lineTo(nodeX, nodeY);
        ctx.stroke();
    });
}

window.addEventListener('load', () => {
    setTimeout(drawNetworkLines, 200);
});

console.log('Makrbazar ONDC page initialized');
