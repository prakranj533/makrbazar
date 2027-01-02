// Makrbazar MSME Authentication & Session Management

const MSME_SESSION_KEY = 'makrbazar_msme_session';
const MSME_USERS_KEY = 'makrbazar_msme_users';

const DEMO_MSME_ACCOUNTS = [
    {
        id: 'msme-pune',
        companyName: 'Shree Ganesh Precision Works',
        udyamNo: 'UDYAM-MH-26-0048291',
        gstin: '27AABCS4829M1Z5',
        tier: 'Small',
        state: 'Maharashtra',
        city: 'Pune',
        hub: 'Chakan MIDC',
        email: 'ganesh@precisionworks.in',
        mobile: '9823011223',
        capabilities: ['CNC Machining', 'Sheet Metal'],
        certifications: ['ISO 9001:2015', 'IATF 16949', 'ZED Bronze']
    },
    {
        id: 'msme-tiruppur',
        companyName: 'Kaveri Knitwear Exports',
        udyamNo: 'UDYAM-TN-32-0091420',
        gstin: '33AAACK9142D1Z8',
        tier: 'Small',
        state: 'Tamil Nadu',
        city: 'Tiruppur',
        hub: 'Avinashi Road Apparel Park',
        email: 'orders@kaveriknitwear.in',
        mobile: '9842299011',
        capabilities: ['Garment Manufacturing', 'Textile Production'],
        certifications: ['GOTS Organic', 'OEKO-TEX', 'SEDEX']
    },
    {
        id: 'msme-rajkot',
        companyName: 'Saurashtra Casting & Forging',
        udyamNo: 'UDYAM-GJ-20-0031845',
        gstin: '24AADCS3184H1Z2',
        tier: 'Medium',
        state: 'Gujarat',
        city: 'Rajkot',
        hub: 'Shapar-Veraval GIDC',
        email: 'sales@saurashtracasting.in',
        mobile: '9825044556',
        capabilities: ['Casting & Forging', 'CNC Machining', 'Sheet Metal'],
        certifications: ['ISO 9001:2015', 'ZED Silver']
    }
];

function getRegisteredUsers() {
    try {
        const raw = localStorage.getItem(MSME_USERS_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

function saveRegisteredUsers(users) {
    localStorage.setItem(MSME_USERS_KEY, JSON.stringify(users));
}

function stableSlugHash(input) {
    let h1 = 0xdeadbeef ^ input.length;
    let h2 = 0x41c6ce57 ^ input.length;
    for (let i = 0; i < input.length; i++) {
        const ch = input.charCodeAt(i);
        h1 = Math.imul(h1 ^ ch, 2654435761);
        h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}

function bytesToHex(bytes) {
    return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
}

function hexToBytes(hex) {
    const out = new Uint8Array(hex.length / 2);
    for (let i = 0; i < out.length; i++) {
        out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
    }
    return out;
}

async function createPasswordVerifier(password) {
    const salt = new Uint8Array(16);
    if (window.crypto && window.crypto.getRandomValues) {
        window.crypto.getRandomValues(salt);
    } else {
        for (let i = 0; i < salt.length; i++) salt[i] = Math.floor(Math.random() * 256);
    }
    const saltHex = bytesToHex(salt);

    if (window.crypto && window.crypto.subtle) {
        const enc = new TextEncoder();
        const keyMaterial = await window.crypto.subtle.importKey(
            'raw',
            enc.encode(password),
            'PBKDF2',
            false,
            ['deriveBits']
        );
        const derived = await window.crypto.subtle.deriveBits(
            { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
            keyMaterial,
            256
        );
        return `pbkdf2$${saltHex}$${bytesToHex(new Uint8Array(derived))}`;
    }

    return `salted$${saltHex}$${stableSlugHash(saltHex + ':' + password)}`;
}

async function verifyPassword(password, storedVerifier) {
    if (!storedVerifier) return true;
    const parts = storedVerifier.split('$');
    if (parts.length === 3 && parts[0] === 'pbkdf2' && window.crypto && window.crypto.subtle) {
        const salt = hexToBytes(parts[1]);
        const enc = new TextEncoder();
        const keyMaterial = await window.crypto.subtle.importKey(
            'raw',
            enc.encode(password),
            'PBKDF2',
            false,
            ['deriveBits']
        );
        const derived = await window.crypto.subtle.deriveBits(
            { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
            keyMaterial,
            256
        );
        return bytesToHex(new Uint8Array(derived)) === parts[2];
    }
    if (parts.length === 3 && parts[0] === 'salted') {
        return stableSlugHash(parts[1] + ':' + password) === parts[2];
    }
    return false;
}

function stableCustomAccountId(identifier) {
    const slug = identifier.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 32);
    return `msme-custom-${slug}-${stableSlugHash(identifier.toLowerCase())}`;
}

function getAllMsmeAccounts() {
    return [...DEMO_MSME_ACCOUNTS, ...getRegisteredUsers()];
}

const ONDC_LINKED_PROVIDERS_KEY = 'makrbazar_ondc_linked_providers_v1';
const ONDC_WORKBENCH_CONFIG_KEY = 'makrbazar_ondc_config_v1';

const CITY_STD_CODE_MAP = {
    bengaluru: 'std:080',
    bangalore: 'std:080',
    pune: 'std:020',
    chennai: 'std:044',
    tiruppur: 'std:0421',
    rajkot: 'std:0281',
    'new delhi': 'std:011',
    delhi: 'std:011',
    noida: 'std:011',
    gurugram: 'std:011',
    hyderabad: 'std:040',
    mumbai: 'std:022',
    ahmedabad: 'std:079',
    coimbatore: 'std:0422',
    surat: 'std:0261',
    ludhiana: 'std:0161',
    aurangabad: 'std:0240',
    bhopal: 'std:0755',
    nashik: 'std:0253'
};

function resolveOndcDomainForMsme(capabilities) {
    const joined = (Array.isArray(capabilities) ? capabilities : []).join(' ').toLowerCase();
    if (/garment|textile|knitwear|apparel|fabric/.test(joined)) return 'ONDC:RET12';
    if (/pcb|electronic|smt|iot/.test(joined)) return 'ONDC:RET14';
    return 'ONDC:B2B';
}

function resolveStdCodeForCity(city, state) {
    const cityText = (city || '').trim().toLowerCase();
    if (CITY_STD_CODE_MAP[cityText]) return CITY_STD_CODE_MAP[cityText];
    const matchedKey = Object.keys(CITY_STD_CODE_MAP).find(key => cityText.includes(key));
    if (matchedKey) return CITY_STD_CODE_MAP[matchedKey];
    const stateText = (state || '').trim().toLowerCase();
    if (stateText.includes('maharashtra')) return 'std:020';
    if (stateText.includes('tamil nadu')) return 'std:044';
    if (stateText.includes('gujarat')) return 'std:079';
    if (stateText.includes('telangana')) return 'std:040';
    if (stateText.includes('delhi') || stateText.includes('ncr')) return 'std:011';
    if (stateText.includes('madhya pradesh')) return 'std:0755';
    return 'std:080';
}

function linkMsmeToOndc(account) {
    if (!account) return null;
    const stdCode = resolveStdCodeForCity(account.city, account.state);
    const domain = resolveOndcDomainForMsme(account.capabilities);
    const providerId = `MBZ-${stableSlugHash((account.udyamNo || account.id || account.companyName || 'msme').toLowerCase()).toUpperCase()}`;

    const ondcProfile = {
        linked: true,
        subscriberId: 'makrbazar.com',
        bppUri: 'https://makrbazar.com/ondc/bpp',
        providerId,
        domain,
        stdCode,
        city: account.city || 'Bengaluru',
        state: account.state || 'Karnataka',
        companyName: account.companyName || 'Linked MSME',
        udyamNo: account.udyamNo || '',
        gstin: account.gstin || '',
        capabilities: Array.isArray(account.capabilities) ? account.capabilities : [],
        linkedAt: new Date().toISOString()
    };

    try {
        const providers = JSON.parse(localStorage.getItem(ONDC_LINKED_PROVIDERS_KEY) || '[]');
        const next = [ondcProfile, ...providers.filter(p => p && p.providerId !== providerId)].slice(0, 20);
        localStorage.setItem(ONDC_LINKED_PROVIDERS_KEY, JSON.stringify(next));

        const existingCfg = JSON.parse(localStorage.getItem(ONDC_WORKBENCH_CONFIG_KEY) || '{}');
        localStorage.setItem(ONDC_WORKBENCH_CONFIG_KEY, JSON.stringify({
            ...existingCfg,
            domain,
            city: `${stdCode}|${ondcProfile.city}|${ondcProfile.state}`
        }));
    } catch {
        // ignore storage errors
    }

    return ondcProfile;
}

function getMsmeSession() {
    try {
        const raw = localStorage.getItem(MSME_SESSION_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (parsed && !parsed.ondc) {
            parsed.ondc = linkMsmeToOndc(parsed);
            localStorage.setItem(MSME_SESSION_KEY, JSON.stringify(parsed));
        }
        return parsed;
    } catch {
        return null;
    }
}

function setMsmeSession(account) {
    const ondc = linkMsmeToOndc(account);
    const session = {
        ...account,
        ondc,
        loggedInAt: new Date().toISOString()
    };
    localStorage.setItem(MSME_SESSION_KEY, JSON.stringify(session));
    return session;
}

function clearMsmeSession() {
    localStorage.removeItem(MSME_SESSION_KEY);
}

// Login page logic
(function initAuthPage() {
    const signInForm = document.getElementById('msmeSignInForm');
    if (!signInForm) return;

    const tabSignIn = document.getElementById('tabSignIn');
    const tabRegister = document.getElementById('tabRegister');
    const panelSignIn = document.getElementById('panelSignIn');
    const panelRegister = document.getElementById('panelRegister');
    const authAlert = document.getElementById('authAlert');

    const modePasswordBtn = document.getElementById('modePasswordBtn');
    const modeOtpBtn = document.getElementById('modeOtpBtn');
    const passwordGroup = document.getElementById('passwordGroup');
    const otpGroup = document.getElementById('otpGroup');
    const sendOtpBtn = document.getElementById('sendOtpBtn');

    let loginMode = 'password';

    function showAlert(message, type = 'error') {
        authAlert.textContent = message;
        authAlert.className = `auth-alert show ${type}`;
    }

    function hideAlert() {
        authAlert.className = 'auth-alert';
    }

    const ALLOWED_REDIRECTS = new Set(['msme-orders.html', 'index.html', 'suppliers.html', 'ondc.html']);

    function redirectToPortal() {
        const params = new URLSearchParams(window.location.search);
        const requested = (params.get('redirect') || '').trim();
        const next = ALLOWED_REDIRECTS.has(requested) ? requested : 'msme-orders.html';
        window.location.href = next;
    }

    // Switch Sign In / Register tabs
    [tabSignIn, tabRegister].forEach(tab => {
        tab.addEventListener('click', () => {
            hideAlert();
            const target = tab.dataset.tab;
            tabSignIn.classList.toggle('active', target === 'signin');
            tabRegister.classList.toggle('active', target === 'register');
            panelSignIn.style.display = target === 'signin' ? 'block' : 'none';
            panelRegister.style.display = target === 'register' ? 'block' : 'none';
        });
    });

    // Switch Password / OTP mode
    modePasswordBtn.addEventListener('click', () => {
        loginMode = 'password';
        modePasswordBtn.classList.add('active');
        modeOtpBtn.classList.remove('active');
        passwordGroup.style.display = 'block';
        otpGroup.style.display = 'none';
        hideAlert();
    });

    modeOtpBtn.addEventListener('click', () => {
        loginMode = 'otp';
        modeOtpBtn.classList.add('active');
        modePasswordBtn.classList.remove('active');
        passwordGroup.style.display = 'none';
        otpGroup.style.display = 'block';
        hideAlert();
    });

    sendOtpBtn.addEventListener('click', () => {
        const idVal = document.getElementById('loginIdentifier').value.trim();
        if (!idVal) {
            showAlert('Enter your Udyam No., GSTIN, Email, or Mobile first to receive an OTP.');
            return;
        }
        showAlert(`Demo OTP 123456 sent to ${idVal}. Enter 123456 to sign in.`, 'success');
        document.getElementById('loginOtp').value = '123456';
    });

    // Sign In submit
    signInForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        hideAlert();

        const identifier = document.getElementById('loginIdentifier').value.trim().toLowerCase();
        if (!identifier) {
            showAlert('Please enter your Udyam Registration No., GSTIN, Email, or Mobile.');
            return;
        }

        let password = '';
        if (loginMode === 'otp') {
            const otp = document.getElementById('loginOtp').value.trim();
            if (otp !== '123456') {
                showAlert('Invalid OTP. For demo access, click "Send OTP" or enter 123456.');
                return;
            }
        } else {
            password = document.getElementById('loginPassword').value;
            if (!password || password.length < 4) {
                showAlert('Please enter a valid password (at least 4 characters).');
                return;
            }
        }

        const accounts = getAllMsmeAccounts();
        let matched = accounts.find(acc =>
            acc.udyamNo.toLowerCase() === identifier ||
            (acc.gstin && acc.gstin !== 'Pending Verification' && acc.gstin.toLowerCase() === identifier) ||
            acc.email.toLowerCase() === identifier ||
            (acc.mobile && acc.mobile === identifier)
        );

        if (!matched) {
            showAlert('No MSME account found for that identifier. Use a 1-click Demo MSME below or switch to the Register MSME tab.');
            return;
        }

        if (loginMode === 'password' && matched.passwordHash) {
            const valid = await verifyPassword(password, matched.passwordHash);
            if (!valid) {
                showAlert('Incorrect password for this registered MSME account.');
                return;
            }
        }

        setMsmeSession(matched);
        showAlert(`Signed in as ${matched.companyName}. Redirecting to MSME Order Marketplace...`, 'success');
        setTimeout(redirectToPortal, 450);
    });

    // 1-Click Demo MSME Login
    document.querySelectorAll('.demo-account-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const demoId = btn.dataset.demoId;
            const acc = DEMO_MSME_ACCOUNTS.find(a => a.id === demoId);
            if (!acc) return;
            setMsmeSession(acc);
            showAlert(`Signed in as ${acc.companyName} (${acc.city}, ${acc.state}). Loading place-wise orders...`, 'success');
            setTimeout(redirectToPortal, 350);
        });
    });

    // Fill Dummy MSME Registration helper
    const fillDummyRegisterBtn = document.getElementById('fillDummyRegisterBtn');
    if (fillDummyRegisterBtn) {
        fillDummyRegisterBtn.addEventListener('click', () => {
            const rand = Math.floor(10000 + Math.random() * 89999);
            document.getElementById('regCompany').value = `Deccan Precision MSME #${rand}`;
            document.getElementById('regUdyam').value = `UDYAM-MH-26-00${rand}`;
            document.getElementById('regTier').value = 'Small';
            document.getElementById('regState').value = 'Maharashtra';
            document.getElementById('regCity').value = 'Pune / Chakan MIDC';
            document.getElementById('regEmail').value = `msme${rand}@makrbazar-demo.in`;
            document.getElementById('regGstin').value = `27AABCD${rand}M1Z5`;
            document.getElementById('regPassword').value = 'demo1234';
            showAlert(`Filled dummy MSME registration (UDYAM-MH-26-00${rand} · Password: demo1234). Click "Create MSME Account" to continue.`, 'success');
        });
    }

    // Register MSME submit
    const registerForm = document.getElementById('msmeRegisterForm');
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        hideAlert();

        const companyName = document.getElementById('regCompany').value.trim();
        const udyamNo = document.getElementById('regUdyam').value.trim().toUpperCase();
        const tier = document.getElementById('regTier').value;
        const state = document.getElementById('regState').value;
        const city = document.getElementById('regCity').value.trim();
        const email = document.getElementById('regEmail').value.trim();
        const gstin = document.getElementById('regGstin').value.trim().toUpperCase();
        const password = document.getElementById('regPassword').value;
        const capabilities = Array.from(document.querySelectorAll('input[name="regCaps"]:checked')).map(el => el.value);

        if (capabilities.length === 0) {
            showAlert('Select at least one manufacturing capability.');
            return;
        }

        const existing = getAllMsmeAccounts().find(acc =>
            acc.udyamNo.toLowerCase() === udyamNo.toLowerCase() ||
            acc.email.toLowerCase() === email.toLowerCase() ||
            (gstin && acc.gstin && acc.gstin !== 'Pending Verification' && acc.gstin.toLowerCase() === gstin.toLowerCase())
        );

        if (existing) {
            showAlert('An MSME account with this Udyam No., Email, or GSTIN is already registered. Please sign in instead.');
            return;
        }

        const passwordHash = await createPasswordVerifier(password);

        const newAccount = {
            id: 'msme-' + Date.now(),
            companyName,
            udyamNo,
            gstin: gstin || 'Pending Verification',
            tier,
            state,
            city,
            hub: city,
            email,
            passwordHash,
            capabilities,
            certifications: ['Udyam Verified']
        };

        const users = getRegisteredUsers();
        users.push(newAccount);
        saveRegisteredUsers(users);
        setMsmeSession(newAccount);

        showAlert(`Registered ${companyName} successfully! Redirecting to place-wise orders...`, 'success');
        setTimeout(redirectToPortal, 450);
    });
})();
