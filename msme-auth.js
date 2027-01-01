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

function getAllMsmeAccounts() {
    return [...DEMO_MSME_ACCOUNTS, ...getRegisteredUsers()];
}

function getMsmeSession() {
    try {
        const raw = localStorage.getItem(MSME_SESSION_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

function setMsmeSession(account) {
    const session = {
        ...account,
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
    signInForm.addEventListener('submit', (e) => {
        e.preventDefault();
        hideAlert();

        const identifier = document.getElementById('loginIdentifier').value.trim().toLowerCase();
        if (!identifier) {
            showAlert('Please enter your Udyam Registration No., GSTIN, Email, or Mobile.');
            return;
        }

        if (loginMode === 'otp') {
            const otp = document.getElementById('loginOtp').value.trim();
            if (otp !== '123456') {
                showAlert('Invalid OTP. For demo access, click "Send OTP" or enter 123456.');
                return;
            }
        } else {
            const password = document.getElementById('loginPassword').value;
            if (!password || password.length < 4) {
                showAlert('Please enter a valid password (at least 4 characters).');
                return;
            }
        }

        const accounts = getAllMsmeAccounts();
        let matched = accounts.find(acc =>
            acc.udyamNo.toLowerCase() === identifier ||
            (acc.gstin && acc.gstin.toLowerCase() === identifier) ||
            acc.email.toLowerCase() === identifier ||
            (acc.mobile && acc.mobile === identifier)
        );

        // Allow quick sign-in even if user types a custom Udyam/email
        if (!matched) {
            const nameGuess = identifier.includes('@')
                ? identifier.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) + ' Industries'
                : 'Verified MSME Unit';
            matched = {
                id: 'msme-custom-' + Date.now(),
                companyName: nameGuess,
                udyamNo: identifier.toUpperCase().startsWith('UDYAM') ? identifier.toUpperCase() : 'UDYAM-MH-26-0099104',
                gstin: identifier.length === 15 ? identifier.toUpperCase() : '27AABCV9910K1Z1',
                tier: 'Small',
                state: 'Maharashtra',
                city: 'Pune',
                hub: 'Pimpri-Chinchwad MIDC',
                email: identifier.includes('@') ? identifier : 'contact@msmeunit.in',
                capabilities: ['CNC Machining', 'Sheet Metal'],
                certifications: ['ISO 9001:2015']
            };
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

    // Register MSME submit
    const registerForm = document.getElementById('msmeRegisterForm');
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        hideAlert();

        const companyName = document.getElementById('regCompany').value.trim();
        const udyamNo = document.getElementById('regUdyam').value.trim().toUpperCase();
        const tier = document.getElementById('regTier').value;
        const state = document.getElementById('regState').value;
        const city = document.getElementById('regCity').value.trim();
        const email = document.getElementById('regEmail').value.trim();
        const gstin = document.getElementById('regGstin').value.trim().toUpperCase();
        const capabilities = Array.from(document.querySelectorAll('input[name="regCaps"]:checked')).map(el => el.value);

        if (capabilities.length === 0) {
            showAlert('Select at least one manufacturing capability.');
            return;
        }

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
