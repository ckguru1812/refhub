/* MyReferralCode — Interactive Directory, ?q= Search, Vault & Calculator */
(function () {
  'use strict';

  const STORAGE_KEY = 'mrc_state_v3';
  const CATEGORIES = [
    'All',
    'Investing',
    'Fintech & UPI',
    'Food & Delivery',
    'Shopping',
    'Travel & Rides',
    'Subscriptions',
    'Entertainment',
    'Home Services'
  ];

  // Live editorial verified listings (only real, verified codes — zero fake demo apps)
  const VERIFIED_OFFERS = [
    {
      id: 'groww-india',
      app: 'Groww',
      category: 'Investing',
      code: 'R58G55',
      benefit: 'Active welcome reward & ₹0 Demat account opening fee',
      valueInr: 300,
      referrerBonus: 'Active referral reward (check in-app)',
      referrerValueInr: 200,
      minReq: 'Brand-new Groww user; complete paperless PAN & Aadhaar e-KYC',
      link: 'https://groww.in/',
      guideUrl: '/groww-referral-code.html',
      author: 'MyReferralCode Editorial',
      verifiedYes: 1,
      verifiedNo: 0,
      lastVerified: '2026-12-29',
      featured: true,
      steps: [
        'Open Groww using the invite link or enter code R58G55 during initial signup.',
        'Register with a mobile number and email address not previously used on Groww.',
        'Complete paperless PAN and Aadhaar e-KYC and link your primary bank account.',
        'Check the Rewards section inside Groww after account activation to view your active signup bonus.'
      ]
    },
    {
      id: 'firstclub-india',
      app: 'FirstClub',
      category: 'Food & Delivery',
      code: 'ILLBJL',
      benefit: 'Active welcome gift & first-order reward on clean-label groceries',
      valueInr: 300,
      referrerBonus: 'Pick a gift (check live in-app terms)',
      referrerValueInr: 300,
      minReq: 'Brand-new FirstClub user in serviceable PIN codes (e.g., Bengaluru & Hyderabad)',
      link: 'https://link.firstclub.co.in/1Ooa/r?deep_link_sub1=ILLBJL&af_sub1=ILLBJL',
      guideUrl: '/firstclub-referral-code.html',
      author: 'MyReferralCode Editorial',
      verifiedYes: 1,
      verifiedNo: 0,
      lastVerified: '2026-12-29',
      featured: true,
      steps: [
        'Open the verified FirstClub invite link before installing or creating your account.',
        'Register with a brand-new mobile number and verify via OTP.',
        'Confirm referral code ILLBJL is applied and check delivery availability for your PIN code.',
        'Place your first qualifying grocery order to unlock your active welcome benefit.'
      ]
    },
    {
      id: 'milkbasket-india',
      app: 'Milkbasket',
      category: 'Subscriptions',
      code: 'OS0270',
      benefit: 'Active new-user wallet benefit & morning 7 AM grocery delivery trial',
      valueInr: 150,
      referrerBonus: 'Wallet credit / referral reward (check in-app)',
      referrerValueInr: 150,
      minReq: 'Brand-new user in serviceable society; apply during signup & top up wallet',
      link: 'https://milkbasket.u9ilnk.me/d/mF5b8wMaL4',
      guideUrl: '/milkbasket-referral-code.html',
      author: 'MyReferralCode Editorial',
      verifiedYes: 1,
      verifiedNo: 0,
      lastVerified: '2026-12-29',
      featured: true,
      steps: [
        'Open the verified Milkbasket invite link before installing or creating your account.',
        'Register with a new mobile number, verify via OTP, and confirm society delivery coverage.',
        'Enter referral code OS0270 in the invite field if not pre-filled.',
        'Complete the qualifying wallet top-up shown in the app and place your first order before midnight.'
      ]
    },
    {
      id: 'cred-india',
      app: 'CRED',
      category: 'Fintech & UPI',
      code: '',
      linkOnly: true,
      validUntil: '2027-01-05',
      benefit: 'Flat ₹50 off an upcoming bill of ₹100+ (link valid 10 days, until Jan 5, 2027)',
      valueInr: 100,
      referrerBonus: 'Active referral cashback (check in-app)',
      referrerValueInr: 250,
      minReq: 'First-time CRED applicant with 750+ credit score; first payment ₹100+',
      link: 'https://app.cred.club/spQx/sffmmxkw',
      guideUrl: '/cred-referral-link.html',
      author: 'MyReferralCode Editorial',
      verifiedYes: 1,
      verifiedNo: 0,
      lastVerified: '2026-12-29',
      featured: true,
      steps: [
        'Tap the active CRED invite link directly on your phone (no manual code required).',
        'Install CRED and register with your Indian mobile number.',
        'Pass CRED\'s soft credit score check (typically 750+).',
        'Complete your first qualifying payment (typically ₹100+) before Jan 5, 2027.'
      ]
    },
    {
      id: 'dmart-ready-india',
      app: 'DMart Ready',
      category: 'Shopping',
      code: 'lpkepnRA7y',
      benefit: 'Active new-user referral benefit on online grocery & supermarket orders',
      valueInr: 150,
      referrerBonus: 'Active referral reward (check in-app)',
      referrerValueInr: 150,
      minReq: 'Brand-new DMart Ready user in serviceable PIN code; complete first qualifying order',
      link: 'https://dl.dmart.in/lpkepnRA7y',
      guideUrl: '/dmart-ready-referral-code.html',
      author: 'MyReferralCode Editorial',
      verifiedYes: 1,
      verifiedNo: 0,
      lastVerified: '2026-12-29',
      featured: true,
      steps: [
        'Open the verified DMart Ready invite link before installing or creating your account.',
        'Register with a brand-new mobile number and verify via OTP.',
        'Confirm referral code lpkepnRA7y (exact case) and choose Home Delivery or a Pick-up Point.',
        'Place your first qualifying order to unlock your active new-user benefit.'
      ]
    },
    {
      id: 'phonepe-india',
      app: 'PhonePe',
      category: 'Fintech & UPI',
      code: 'f2yuvhbn',
      benefit: 'Active UPI welcome cashback & rewards on your first eligible UPI payment',
      valueInr: 100,
      referrerBonus: 'Active UPI referral cashback (check in-app)',
      referrerValueInr: 100,
      minReq: 'Brand-new PhonePe user; link bank account & complete first UPI payment',
      link: 'https://phon.pe/f2yuvhbn',
      guideUrl: '/phonepe-referral-code.html',
      author: 'MyReferralCode Editorial',
      verifiedYes: 1,
      verifiedNo: 0,
      lastVerified: '2026-12-29',
      featured: true,
      steps: [
        'Tap the verified PhonePe invite link before installing the app so code f2yuvhbn tracks automatically.',
        'Register with a bank-linked Indian mobile number not previously used on PhonePe.',
        'Link your primary bank account and set up your UPI PIN.',
        'Complete your first eligible UPI transaction to unlock the active reward shown in PhonePe.'
      ]
    },
    {
      id: 'gpay-india',
      app: 'Google Pay (GPay)',
      category: 'Fintech & UPI',
      code: 'dM0fG',
      benefit: 'Active UPI welcome cashback on your first qualifying Google Pay payment',
      valueInr: 100,
      referrerBonus: 'Active UPI referral cashback (check in-app)',
      referrerValueInr: 150,
      minReq: 'Brand-new GPay user; apply code dM0fG before first UPI payment',
      link: 'https://gpay.app.goo.gl/invite-dM0fG',
      guideUrl: '/gpay-referral-code.html',
      author: 'MyReferralCode Editorial',
      verifiedYes: 1,
      verifiedNo: 0,
      lastVerified: '2026-12-29',
      featured: true,
      steps: [
        'Tap the verified Google Pay invite link before installing or creating your account.',
        'Register with your bank-linked Indian mobile number and Google account.',
        'Confirm referral code dM0fG (exact case) under Profile -> Referral code.',
        'Link your bank account and send your first eligible UPI payment to unlock your cashback.'
      ]
    },
    {
      id: 'timezone-fun-app',
      app: 'Timezone Fun App',
      category: 'Entertainment',
      code: 'TZLFGRHY3',
      benefit: 'Active Buddy Bonus game credits e-voucher on your first Powercard reload',
      valueInr: 250,
      referrerBonus: 'Active Buddy Bonus credits (check in-app)',
      referrerValueInr: 250,
      minReq: 'Brand-new Timezone Fun App user; enter code TZLFGRHY3 during signup & complete first Powercard reload',
      link: '',
      guideUrl: '/timezone-fun-app-referral-code.html',
      author: 'MyReferralCode Editorial',
      verifiedYes: 1,
      verifiedNo: 0,
      lastVerified: '2026-12-29',
      featured: true,
      steps: [
        'Download the official Timezone Fun App from the Google Play Store or Apple App Store.',
        'Create a new account and enter referral code TZLFGRHY3 in the Referral Code field during signup.',
        'Link your Timezone Powercard (or create a digital card) and complete your first qualifying reload.',
        'Check My Vouchers inside the Fun App to redeem your Buddy Bonus game credits.'
      ]
    },
    {
      id: 'times-prime-india',
      app: 'Times Prime',
      category: 'Subscriptions',
      code: 'JITE0270',
      benefit: 'Active instant referral discount on your first Times Prime annual membership pack',
      valueInr: 300,
      referrerBonus: 'Active referral reward (check in-app)',
      referrerValueInr: 300,
      minReq: 'Brand-new Times Prime user purchasing first membership pack; apply code JITE0270 at checkout',
      link: 'https://tp.sng.link/Ed2xs/qfiy/t5wr?_p=JITE0270',
      guideUrl: '/times-prime-referral-code.html',
      author: 'MyReferralCode Editorial',
      verifiedYes: 1,
      verifiedNo: 0,
      lastVerified: '2026-12-29',
      featured: true,
      steps: [
        'Tap the verified Times Prime invite link so referral code JITE0270 links automatically.',
        'Sign up with a new Indian mobile number on the Times Prime app or website.',
        'Confirm referral code JITE0270 in the Referral / Promo Code field at checkout.',
        'Complete payment and activate your included OTT, dining, travel, and shopping benefits.'
      ]
    },
    {
      id: 'makemytrip-india',
      app: 'MakeMyTrip',
      category: 'Travel & Rides',
      code: '',
      linkOnly: true,
      benefit: 'Active myCash wallet credits & first-booking travel offers on mobile app signup',
      valueInr: 150,
      referrerBonus: 'Active myCash & travel coupons (check in-app)',
      referrerValueInr: 200,
      minReq: 'Brand-new MakeMyTrip mobile app user in India; install & register via invite link',
      link: 'https://app.mmyt.co/Xm2V/5aa2eduh',
      guideUrl: '/makemytrip-referral-link.html',
      author: 'MyReferralCode Editorial',
      verifiedYes: 1,
      verifiedNo: 0,
      lastVerified: '2026-12-29',
      featured: true,
      steps: [
        'Tap the verified MakeMyTrip invite link on your smartphone (mobile app only).',
        'Install the official MakeMyTrip app from Play Store or App Store via the redirect.',
        'Register with a new Indian mobile number and complete OTP verification.',
        'Check your myCash balance in the wallet and apply it on your next eligible travel booking.'
      ]
    },
    {
      id: 'goibibo-india',
      app: 'Goibibo',
      category: 'Travel & Rides',
      code: 'wp5xxrk4',
      benefit: 'Active goCash wallet credits & first-booking travel offers on mobile app signup',
      valueInr: 150,
      referrerBonus: 'Active goCash referral reward (check in-app)',
      referrerValueInr: 250,
      minReq: 'Brand-new Goibibo mobile app user in India; apply code wp5xxrk4 or invite link during signup',
      link: 'https://app.goibibo.com/mnXF/wp5xxrk4',
      guideUrl: '/goibibo-referral-code.html',
      author: 'MyReferralCode Editorial',
      verifiedYes: 1,
      verifiedNo: 0,
      lastVerified: '2026-12-29',
      featured: true,
      steps: [
        'Tap the verified Goibibo invite link on your phone so referral code wp5xxrk4 tracks automatically.',
        'Install the official Goibibo mobile app and register with a new Indian mobile number via OTP.',
        'Confirm referral code wp5xxrk4 (exact lowercase) during signup if prompted.',
        'Check your goCash wallet balance and apply it on your next eligible flight, hotel, or bus booking.'
      ]
    },
    {
      id: 'airtel-wifi-india',
      app: 'Airtel WiFi',
      category: 'Subscriptions',
      code: 't9F5Vt',
      benefit: 'Active Airtel Thanks bill-discount coupon (commonly up to ₹300 off) on new Xstream Fiber activation',
      valueInr: 300,
      referrerBonus: 'Active Airtel Thanks coupon (up to ₹300)',
      referrerValueInr: 300,
      minReq: 'New Airtel WiFi / Xstream Fiber connection booked via invite link across India',
      link: 'http://u.airtel.in/t9F5Vt',
      guideUrl: '/airtel-wifi-referral-code.html',
      author: 'MyReferralCode Editorial',
      verifiedYes: 1,
      verifiedNo: 0,
      lastVerified: '2026-12-29',
      featured: true,
      steps: [
        'Tap the verified Airtel WiFi invite link before booking your new broadband connection.',
        'Submit your installation address and mobile number (or enter code t9F5Vt in exact mixed case if prompted).',
        'Complete installation and activation of your new Airtel WiFi / Xstream Fiber service.',
        'Open Airtel Thanks app -> My Coupons and apply your discount coupon on your next bill payment.'
      ]
    },
    {
      id: 'urban-company-india',
      app: 'Urban Company',
      category: 'Home Services',
      code: '9313wrlp',
      benefit: 'Active welcome service voucher / UC Credits on your first salon, cleaning, or repair booking',
      valueInr: 100,
      referrerBonus: 'Active referral reward after first completed service (check in-app)',
      referrerValueInr: 100,
      minReq: 'Brand-new Urban Company user in serviceable city; install via invite link & book within validity',
      link: 'https://m.urbancompany.com/ImbW/9313wrlp',
      guideUrl: '/urban-company-referral-code.html',
      author: 'MyReferralCode Editorial',
      verifiedYes: 1,
      verifiedNo: 0,
      lastVerified: '2026-12-29',
      featured: true,
      steps: [
        'Tap the verified Urban Company invite link on your phone before installing so code 9313wrlp tracks automatically.',
        'Download the official Urban Company app and register with a new Indian mobile number via OTP.',
        'Select your city and check Wallet / Offers to confirm your welcome service voucher.',
        'Book your first eligible home service before the voucher expires (typically 28 days).'
      ]
    },
    {
      id: 'uber-india',
      app: 'Uber',
      category: 'Travel & Rides',
      code: 'gbkt5ubukm43',
      benefit: 'Active new-rider trip discount on your first eligible Uber rides via Wallet -> Promotions',
      valueInr: 150,
      referrerBonus: 'Active ride discount after friend completes first trip (check in-app)',
      referrerValueInr: 150,
      minReq: 'Brand-new Uber rider; add code gbkt5ubukm43 in Wallet -> Promotions before first ride',
      link: 'https://referrals.uber.com/refer?id=gbkt5ubukm43',
      guideUrl: '/uber-referral-code.html',
      author: 'MyReferralCode Editorial',
      verifiedYes: 1,
      verifiedNo: 0,
      lastVerified: '2026-12-29',
      featured: true,
      steps: [
        'Tap the verified Uber invite link on your smartphone before creating your account.',
        'Install the official Uber app and sign up as a new rider with a fresh mobile number.',
        'Open Account -> Wallet -> Promotions and verify referral code gbkt5ubukm43 is added.',
        'Request your first personal Uber ride; your active welcome discount applies automatically.'
      ]
    },
    {
      id: 'coindcx-india',
      app: 'CoinDCX',
      category: 'Investing',
      code: '57984873',
      benefit: 'Active crypto welcome bonus & referral rewards on signup (verify live in-app campaign)',
      valueInr: 100,
      referrerBonus: 'BTC reward & trading fee commission (check in-app)',
      referrerValueInr: 100,
      minReq: 'Brand-new CoinDCX user in India; complete PAN & Aadhaar KYC and qualifying first trade/deposit',
      link: 'https://invite.coindcx.com/57984873',
      guideUrl: '/coindcx-referral-code.html',
      author: 'MyReferralCode Editorial',
      verifiedYes: 1,
      verifiedNo: 0,
      lastVerified: '2026-12-29',
      featured: true,
      steps: [
        'Tap the verified CoinDCX invite link (https://invite.coindcx.com/57984873) before installing or signing up.',
        'Register with a brand-new email and Indian mobile number and confirm code 57984873 if prompted.',
        'Complete paperless PAN & Aadhaar KYC and link your bank account inside the CoinDCX app.',
        'Check the Rewards tab and complete your qualifying first crypto purchase or deposit to unlock the active bonus.'
      ]
    },
    {
      id: 'zerodha-india',
      app: 'Zerodha (Kite & Coin)',
      category: 'Investing',
      code: 'MW4215',
      benefit: '₹0 online account opening, ₹0 1st-year AMC, ₹0 equity delivery on Kite & 0% Direct Mutual Funds on Coin (+ up to ₹500 transfer refund)',
      valueInr: 300,
      referrerBonus: '300 reward points + 10% brokerage share (with 3 referrals/12 mo)',
      referrerValueInr: 300,
      minReq: 'Brand-new Zerodha user in India; open https://zerodha.com/open-account?c=MW4215 before entering your mobile number',
      link: 'https://zerodha.com/open-account?c=MW4215',
      guideUrl: '/zerodha-referral-code.html',
      author: 'MyReferralCode Editorial',
      verifiedYes: 1,
      verifiedNo: 0,
      lastVerified: '2026-12-29',
      featured: true,
      steps: [
        'Click the official Zerodha invite link (https://zerodha.com/open-account?c=MW4215) before entering your mobile number.',
        'Verify your Indian mobile number and email ID via OTP.',
        'Complete paperless PAN & DigiLocker Aadhaar e-KYC, link your bank account, and e-sign.',
        'Log in to both Zerodha Kite (stocks/F&O/IPOs) and Zerodha Coin (0% Direct Mutual Funds) with your single Client ID.'
      ]
    },
    {
      id: 'country-delight-india',
      app: 'Country Delight',
      category: 'Subscriptions',
      code: 'MILKREF3VTJN',
      benefit: 'FREE VIP Trial Membership (up to 40% off farm-fresh milk & coconut water + VIP grocery discounts)',
      valueInr: 150,
      referrerBonus: 'Active wallet cashback after friend first recharge (check in-app)',
      referrerValueInr: 150,
      minReq: 'Brand-new Country Delight user in serviceable Indian locality; apply MILKREF3VTJN during signup & complete first wallet recharge',
      link: 'https://cdrefer.onelink.me/IHN4/h6vbyv96',
      guideUrl: '/country-delight-referral-code.html',
      author: 'MyReferralCode Editorial',
      verifiedYes: 1,
      verifiedNo: 0,
      lastVerified: '2026-12-29',
      featured: true,
      steps: [
        'Tap the verified Country Delight invite link (https://cdrefer.onelink.me/IHN4/h6vbyv96) before installing.',
        'Sign up with a brand-new Indian mobile number and select your delivery locality.',
        'Confirm referral code MILKREF3VTJN during signup if prompted.',
        'Activate your FREE VIP Trial Membership, complete your first qualifying wallet recharge, and schedule morning delivery before 11:59 PM.'
      ]
    }
  ];

  // Category-level typical estimate presets for the Welcome Bonus Calculator
  const CALC_PRESETS = [
    { id: 'groww-india', label: 'Groww (Investing)', signupInr: 300, referInr: 200 },
    { id: 'cred-india', label: 'CRED (Fintech & UPI)', signupInr: 100, referInr: 250 },
    { id: 'dmart-ready-india', label: 'DMart Ready (Shopping)', signupInr: 150, referInr: 150 },
    { id: 'firstclub-india', label: 'FirstClub (Grocery)', signupInr: 300, referInr: 300 },
    { id: 'milkbasket-india', label: 'Milkbasket (Subscriptions)', signupInr: 150, referInr: 150 },
    { id: 'phonepe-india', label: 'PhonePe (UPI)', signupInr: 100, referInr: 100 },
    { id: 'gpay-india', label: 'Google Pay / GPay (UPI)', signupInr: 100, referInr: 150 },
    { id: 'timezone-fun-app', label: 'Timezone Fun App (Gaming)', signupInr: 250, referInr: 250 },
    { id: 'times-prime-india', label: 'Times Prime (Subscriptions)', signupInr: 300, referInr: 300 },
    { id: 'makemytrip-india', label: 'MakeMyTrip (Travel)', signupInr: 150, referInr: 200 },
    { id: 'goibibo-india', label: 'Goibibo (Travel)', signupInr: 150, referInr: 250 },
    { id: 'airtel-wifi-india', label: 'Airtel WiFi (Broadband)', signupInr: 300, referInr: 300 },
    { id: 'urban-company-india', label: 'Urban Company (Home Services)', signupInr: 100, referInr: 100 },
    { id: 'uber-india', label: 'Uber (Rides)', signupInr: 150, referInr: 150 },
    { id: 'coindcx-india', label: 'CoinDCX (Crypto)', signupInr: 100, referInr: 100 },
    { id: 'zerodha-india', label: 'Zerodha Kite & Coin (Investing)', signupInr: 300, referInr: 300 },
    { id: 'country-delight-india', label: 'Country Delight (Dairy & Subscriptions)', signupInr: 150, referInr: 150 }
  ];

  let state = {
    offers: VERIFIED_OFFERS.slice(),
    category: 'All',
    search: '',
    sort: 'featured',
    votes: {},
    saved: [],
    redeemed: [],
    calcSelected: ['groww-india', 'cred-india', 'firstclub-india'],
    calcFriends: 3,
    currency: 'INR'
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getLiveDateFormats() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return {
      iso: `${y}-${m}-${d}`,
      short: now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      long: now.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      monthYear: now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    };
  }

  function todayIso() {
    return getLiveDateFormats().iso;
  }

  function formatVerifiedDate(isoStr) {
    return isoStr || '2026-12-29';
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.customOffers)) {
        state.offers = [...VERIFIED_OFFERS, ...parsed.customOffers];
      }
      if (parsed.votes && typeof parsed.votes === 'object') state.votes = parsed.votes;
      if (Array.isArray(parsed.saved)) state.saved = parsed.saved;
      if (Array.isArray(parsed.redeemed)) state.redeemed = parsed.redeemed;
    } catch (e) {
      // Ignore storage restrictions
    }
  }

  function persistState() {
    try {
      const customOffers = state.offers.filter(o => !VERIFIED_OFFERS.some(v => v.id === o.id));
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        customOffers,
        votes: state.votes,
        saved: state.saved,
        redeemed: state.redeemed
      }));
    } catch (e) {
      // Ignore storage restrictions
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2500);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast(successMsg || 'Copied to clipboard!'))
        .catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg || 'Copied to clipboard!');
    } catch (e) {
      showToast('Copy code: ' + text);
    }
    document.body.removeChild(ta);
  }

  function formatMoney(inr) {
    const val = Number(inr) || 0;
    if (state.currency === 'USD') {
      return '$' + Math.round(val / 84).toLocaleString('en-US');
    }
    return '₹' + Math.round(val).toLocaleString('en-IN');
  }

  function getInitials(name) {
    return (name || 'MR').split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  }

  function getSuccessRate(o) {
    const yes = (o.verifiedYes || 0) + (state.votes[o.id] === 'yes' ? 1 : 0);
    const no = (o.verifiedNo || 0) + (state.votes[o.id] === 'no' ? 1 : 0);
    const total = yes + no;
    return total ? Math.round((yes / total) * 100) : 100;
  }

  function getFilteredOffers() {
    const q = state.search.trim().toLowerCase();
    const list = state.offers.filter(o => {
      if (state.category !== 'All' && o.category !== state.category) return false;
      if (q) {
        const hay = [o.app, o.category, o.code, o.benefit, o.minReq].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      if (state.sort === 'value') return (b.valueInr || 0) - (a.valueInr || 0);
      if (state.sort === 'newest') return String(b.lastVerified).localeCompare(String(a.lastVerified));
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || getSuccessRate(b) - getSuccessRate(a);
    });
    return list;
  }

  function renderCategories() {
    const wrap = document.getElementById('category-pills');
    if (!wrap) return;
    wrap.innerHTML = CATEGORIES.map(cat => {
      const active = state.category === cat;
      const count = cat === 'All'
        ? state.offers.length
        : state.offers.filter(o => o.category === cat).length;
      return `<button type="button" class="cat-pill ${active ? 'is-active' : ''}" data-cat="${escapeHtml(cat)}" role="tab" aria-selected="${active}">${escapeHtml(cat)} (${count})</button>`;
    }).join('');
  }

  function renderOffers() {
    const grid = document.getElementById('offers-grid');
    const empty = document.getElementById('empty-state');
    const countEl = document.getElementById('results-count');
    if (!grid) return;

    const list = getFilteredOffers();
    if (countEl) {
      countEl.textContent = list.length === 1
        ? 'Showing 1 verified offer'
        : `Showing ${list.length} verified offers`;
    }

    const savedBadge = document.getElementById('saved-count-badge');
    if (savedBadge) savedBadge.textContent = String(state.saved.length);

    if (list.length === 0) {
      grid.innerHTML = '';
      if (empty) {
        const qRaw = state.search.trim();
        const titleEl = document.getElementById('empty-state-title');
        const descEl = document.getElementById('empty-state-desc');
        const submitBtn = document.getElementById('btn-empty-submit');
        if (qRaw) {
          if (titleEl) titleEl.textContent = `No verified code for "${qRaw}" yet`;
          if (descEl) descEl.textContent = `Want a verified ${qRaw} referral code listed on MyReferralCode? Suggest ${qRaw} or submit your working invite code and we will verify and publish it.`;
          if (submitBtn) {
            submitBtn.href = `/contact.html?app=${encodeURIComponent(qRaw)}#submit-form`;
            submitBtn.textContent = `Suggest & Add ${qRaw} Code →`;
          }
        } else {
          if (titleEl) titleEl.textContent = 'No verified listing matches that app yet';
          if (descEl) descEl.textContent = 'Looking for a referral code for another app? Suggest the app or submit your working referral code and we will verify and publish it on MyReferralCode.';
          if (submitBtn) {
            submitBtn.href = '/contact.html#submit-form';
            submitBtn.textContent = 'Suggest & Add This App Code →';
          }
        }
        empty.classList.remove('is-hidden');
      }
      return;
    }
    if (empty) empty.classList.add('is-hidden');

    grid.innerHTML = list.map(o => {
      const rate = getSuccessRate(o);
      const userVote = state.votes[o.id];
      const isSaved = state.saved.includes(o.id);
      const yesCount = (o.verifiedYes || 0) + (userVote === 'yes' ? 1 : 0);
      const noCount = (o.verifiedNo || 0) + (userVote === 'no' ? 1 : 0);
      const guideAction = o.guideUrl
        ? `<a href="${escapeHtml(o.guideUrl)}" class="btn btn-secondary btn-sm">Full Guide &rarr;</a>`
        : `<button type="button" class="btn btn-secondary btn-sm" data-action="guide" data-id="${escapeHtml(o.id)}">Guide &rarr;</button>`;

      return `
        <article class="offer-card ${o.featured ? 'is-featured' : ''}">
          <div>
            <div class="offer-head">
              <div class="offer-brand">
                <div class="avatar">${escapeHtml(getInitials(o.app))}</div>
                <div>
                  <h3 class="offer-title">${o.guideUrl ? `<a href="${escapeHtml(o.guideUrl)}">${escapeHtml(o.app)}</a>` : escapeHtml(o.app)}</h3>
                  <div class="offer-meta">${escapeHtml(o.category)} &bull; Verified <time datetime="${escapeHtml(formatVerifiedDate(o.lastVerified))}">${escapeHtml(formatVerifiedDate(o.lastVerified))}</time></div>
                </div>
              </div>
              <span class="status-pill">Verified Active</span>
            </div>

            <p class="offer-benefit">${escapeHtml(o.benefit)}</p>
            <p class="offer-req"><strong>Eligibility:</strong> ${escapeHtml(o.minReq)}</p>

            ${o.linkOnly ? `
            <div class="code-box">
              <span class="code-value" style="font-size:0.84rem;color:var(--brand-hover);">Invite Link Only${o.validUntil ? ' &bull; Till ' + escapeHtml(o.validUntil) : ''}</span>
              <a href="${escapeHtml(o.link)}" target="_blank" rel="sponsored noopener noreferrer" class="btn btn-primary btn-sm">Open Link &rarr;</a>
            </div>` : `
            <div class="code-box">
              <code class="code-value">${escapeHtml(o.code)}</code>
              <button type="button" class="btn btn-primary btn-sm" data-action="copy" data-id="${escapeHtml(o.id)}">Copy Code</button>
            </div>`}
          </div>

          <div class="offer-footer">
            <div class="vote-group">
              <button type="button" class="icon-btn ${userVote === 'yes' ? 'is-yes' : ''}" data-action="vote-yes" data-id="${escapeHtml(o.id)}" aria-label="Mark ${escapeHtml(o.app)} code as working">
                &#128077; ${yesCount}
              </button>
              <button type="button" class="icon-btn ${userVote === 'no' ? 'is-no' : ''}" data-action="vote-no" data-id="${escapeHtml(o.id)}" aria-label="Report ${escapeHtml(o.app)} code expired">
                &#128078; ${noCount}
              </button>
            </div>
            <div class="action-group">
              <button type="button" class="icon-btn ${isSaved ? 'is-saved' : ''}" data-action="save" data-id="${escapeHtml(o.id)}" aria-label="${isSaved ? 'Remove from saved' : 'Save code'}">
                ${isSaved ? 'Saved' : 'Save'}
              </button>
              ${guideAction}
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderCalculator() {
    const chipsWrap = document.getElementById('calc-app-chips');
    if (!chipsWrap) return;

    chipsWrap.innerHTML = CALC_PRESETS.map(p => {
      const sel = state.calcSelected.includes(p.id);
      return `<button type="button" class="calc-chip ${sel ? 'is-selected' : ''}" data-calc-id="${escapeHtml(p.id)}">${escapeHtml(p.label)} (${formatMoney(p.signupInr)})</button>`;
    }).join('');

    const selected = CALC_PRESETS.filter(p => state.calcSelected.includes(p.id));
    const signupTotal = selected.reduce((sum, p) => sum + p.signupInr, 0);
    const referTotal = selected.reduce((sum, p) => sum + (p.referInr * state.calcFriends), 0);
    const grandTotal = signupTotal + referTotal;

    document.getElementById('calc-friends-label').textContent = `${state.calcFriends} ${state.calcFriends === 1 ? 'friend' : 'friends'}`;
    document.getElementById('calc-selected-count').textContent = `${selected.length} ${selected.length === 1 ? 'category' : 'categories'} selected`;
    document.getElementById('calc-total-value').textContent = formatMoney(grandTotal);
    document.getElementById('calc-signup-val').textContent = formatMoney(signupTotal);
    document.getElementById('calc-refer-val').textContent = formatMoney(referTotal);

    const sPct = grandTotal > 0 ? Math.round((signupTotal / grandTotal) * 100) : 0;
    const rPct = grandTotal > 0 ? Math.round((referTotal / grandTotal) * 100) : 0;
    document.getElementById('calc-signup-bar').style.width = sPct + '%';
    document.getElementById('calc-refer-bar').style.width = rPct + '%';

    document.getElementById('curr-inr').classList.toggle('is-active', state.currency === 'INR');
    document.getElementById('curr-usd').classList.toggle('is-active', state.currency === 'USD');
  }

  function renderSavedDrawer() {
    const body = document.getElementById('saved-list-body');
    if (!body) return;
    const items = state.offers.filter(o => state.saved.includes(o.id));
    if (items.length === 0) {
      body.innerHTML = '<p style="color:var(--muted);font-size:0.9rem;text-align:center;padding:36px 12px;">Your Saved Vault is empty. Click <strong>Save</strong> on any referral card to keep it handy here.</p>';
      return;
    }
    body.innerHTML = items.map(o => {
      const done = state.redeemed.includes(o.id);
      return `
        <div class="card" style="padding:16px;border-radius:16px;">
          <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">
            <div>
              <strong style="${done ? 'text-decoration:line-through;color:var(--muted);' : ''}">${escapeHtml(o.app)}</strong>
              <p style="margin:4px 0 0;font-size:0.8rem;color:var(--muted);">${escapeHtml(o.benefit)}</p>
            </div>
            <button type="button" class="icon-btn" data-action="save" data-id="${escapeHtml(o.id)}">Remove</button>
          </div>
          <div style="margin-top:12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
            ${o.linkOnly ? `<a href="${escapeHtml(o.link)}" target="_blank" rel="sponsored noopener noreferrer" class="btn btn-primary btn-sm">Open Invite Link &rarr;</a>` : `<button type="button" class="btn btn-primary btn-sm" data-action="copy" data-id="${escapeHtml(o.id)}">Copy ${escapeHtml(o.code)}</button>`}
            <button type="button" class="icon-btn" data-action="toggle-redeemed" data-id="${escapeHtml(o.id)}">${done ? '&#10003; Redeemed' : 'Mark Redeemed'}</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function openGuideModal(id) {
    const o = state.offers.find(x => x.id === id);
    const modal = document.getElementById('modal-guide');
    if (!o || !modal) return;
    document.getElementById('guide-title').textContent = `${o.app} Referral Code`;
    document.getElementById('guide-body').innerHTML = `
      <p style="margin-top:0;"><strong>Benefit:</strong> ${escapeHtml(o.benefit)}</p>
      <p><strong>Eligibility:</strong> ${escapeHtml(o.minReq)}</p>
      <div class="code-box" style="margin:16px 0;">
        <code class="code-value">${escapeHtml(o.code)}</code>
        <button type="button" class="btn btn-primary btn-sm" data-action="copy" data-id="${escapeHtml(o.id)}">Copy Code</button>
      </div>
      <ol class="step-list">
        ${(o.steps || []).map(s => `<li>${escapeHtml(s)}</li>`).join('')}
      </ol>
    `;
    modal.classList.remove('is-hidden');
  }

  function handleAction(action, id) {
    const offer = state.offers.find(o => o.id === id);
    if (!offer) return;

    if (action === 'copy') {
      copyText(offer.code, `Copied ${offer.code} for ${offer.app}!`);
    } else if (action === 'vote-yes') {
      state.votes[id] = state.votes[id] === 'yes' ? undefined : 'yes';
      if (!state.votes[id]) delete state.votes[id];
      persistState();
      renderOffers();
      showToast(state.votes[id] ? `Marked ${offer.app} as working.` : 'Vote removed.');
    } else if (action === 'vote-no') {
      state.votes[id] = state.votes[id] === 'no' ? undefined : 'no';
      if (!state.votes[id]) delete state.votes[id];
      persistState();
      renderOffers();
      showToast(state.votes[id] ? `Feedback recorded for ${offer.app}.` : 'Vote removed.');
    } else if (action === 'save') {
      if (state.saved.includes(id)) {
        state.saved = state.saved.filter(x => x !== id);
        showToast(`Removed ${offer.app} from Saved Vault.`);
      } else {
        state.saved.push(id);
        showToast(`Saved ${offer.app} to your Vault.`);
      }
      persistState();
      renderOffers();
      renderSavedDrawer();
    } else if (action === 'toggle-redeemed') {
      if (state.redeemed.includes(id)) {
        state.redeemed = state.redeemed.filter(x => x !== id);
      } else {
        state.redeemed.push(id);
        showToast(`Marked ${offer.app} as redeemed.`);
      }
      persistState();
      renderSavedDrawer();
    } else if (action === 'guide') {
      openGuideModal(id);
    }
  }

  function applyQueryFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q');
    const searchInput = document.getElementById('search-input');
    const clearBtn = document.getElementById('btn-clear-search');
    if (q && searchInput) {
      state.search = q.trim();
      searchInput.value = state.search;
      if (clearBtn) clearBtn.classList.remove('is-hidden');
    }
  }

  function init() {

    // Mobile menu works on all pages
    const mobileBtn = document.getElementById('btn-mobile-menu');
    const mobileNav = document.getElementById('mobile-menu');
    if (mobileBtn && mobileNav) {
      mobileBtn.addEventListener('click', () => {
        const open = mobileNav.classList.toggle('is-open');
        mobileBtn.setAttribute('aria-expanded', String(open));
      });
    }

    // Standalone page copy buttons (e.g., groww-referral-code.html)
    document.querySelectorAll('[data-copy-code]').forEach(btn => {
      btn.addEventListener('click', () => {
        const code = btn.getAttribute('data-copy-code');
        copyText(code, `Copied referral code ${code}!`);
        const orig = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = orig; }, 2000);
      });
    });

    // Contact / Suggest-an-App submission form (contact.html)
    const submitForm = document.getElementById('submit-form');
    if (submitForm) {
      const appParam = new URLSearchParams(window.location.search).get('app');
      const appInput = document.getElementById('sub-app');
      if (appParam && appInput && !appInput.value) {
        appInput.value = appParam.trim();
      }
      submitForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const appName = (document.getElementById('sub-app')?.value || '').trim();
        const category = (document.getElementById('sub-category')?.value || '').trim();
        const code = (document.getElementById('sub-code')?.value || '').trim();
        const link = (document.getElementById('sub-link')?.value || '').trim() || 'Not provided';
        const benefit = (document.getElementById('sub-benefit')?.value || '').trim();
        const subject = `Referral Code Submission: ${appName} - MyReferralCode`;
        const body = [
          'Hello MyReferralCode Editorial Team,',
          '',
          'I would like to suggest/submit a referral code for listing on MyReferralCode.com:',
          '',
          `App / Platform: ${appName}`,
          `Category: ${category}`,
          `Referral Code: ${code}`,
          `Official Invite Link: ${link}`,
          `New-User Benefit & Qualifying Step: ${benefit}`,
          '',
          'Submitted via https://myreferralcode.com/contact.html'
        ].join('\n');
        window.location.href = `mailto:ck.guru1812@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        showToast(`Opening your email app to submit ${appName} for review!`);
      });
    }

    // Homepage directory initialization
    if (!document.getElementById('offers-grid')) return;

    loadState();
    applyQueryFromUrl();
    renderCategories();
    renderOffers();
    renderCalculator();

    document.addEventListener('click', (e) => {
      const closeBtn = e.target.closest('[data-close]');
      if (closeBtn) {
        const target = document.getElementById(closeBtn.getAttribute('data-close'));
        if (target) target.classList.add('is-hidden');
        return;
      }

      const act = e.target.closest('[data-action]');
      if (act) {
        handleAction(act.getAttribute('data-action'), act.getAttribute('data-id'));
        return;
      }

      const catBtn = e.target.closest('.cat-pill');
      if (catBtn) {
        state.category = catBtn.getAttribute('data-cat');
        renderCategories();
        renderOffers();
        return;
      }

      const qTag = e.target.closest('.quick-tag');
      if (qTag) {
        const q = qTag.getAttribute('data-query') || '';
        state.search = q;
        const inp = document.getElementById('search-input');
        if (inp) inp.value = q;
        const clr = document.getElementById('btn-clear-search');
        if (clr) clr.classList.toggle('is-hidden', !q);
        renderOffers();
        const dir = document.getElementById('directory');
        if (dir) dir.scrollIntoView({ behavior: 'smooth' });
        return;
      }

      const calcChip = e.target.closest('.calc-chip');
      if (calcChip) {
        const cid = calcChip.getAttribute('data-calc-id');
        if (state.calcSelected.includes(cid)) {
          state.calcSelected = state.calcSelected.filter(x => x !== cid);
        } else {
          state.calcSelected.push(cid);
        }
        renderCalculator();
      }
    });

    const searchInput = document.getElementById('search-input');
    const clearBtn = document.getElementById('btn-clear-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.search = e.target.value;
        if (clearBtn) clearBtn.classList.toggle('is-hidden', !state.search);
        renderOffers();
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.search = '';
        if (searchInput) searchInput.value = '';
        clearBtn.classList.add('is-hidden');
        renderOffers();
      });
    }

    const sortSel = document.getElementById('sort-select');
    if (sortSel) {
      sortSel.addEventListener('change', (e) => {
        state.sort = e.target.value;
        renderOffers();
      });
    }

    const resetBtn = document.getElementById('btn-reset-filters');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.category = 'All';
        state.search = '';
        if (searchInput) searchInput.value = '';
        if (clearBtn) clearBtn.classList.add('is-hidden');
        renderCategories();
        renderOffers();
      });
    }

    const openPost = () => document.getElementById('modal-post')?.classList.remove('is-hidden');
    document.getElementById('btn-open-post')?.addEventListener('click', openPost);
    document.getElementById('btn-empty-post')?.addEventListener('click', openPost);

    document.getElementById('btn-saved-drawer')?.addEventListener('click', () => {
      renderSavedDrawer();
      document.getElementById('drawer-saved')?.classList.remove('is-hidden');
    });

    document.getElementById('calc-friends-slider')?.addEventListener('input', (e) => {
      state.calcFriends = Number(e.target.value) || 0;
      renderCalculator();
    });
    document.getElementById('curr-inr')?.addEventListener('click', () => {
      state.currency = 'INR';
      renderCalculator();
    });
    document.getElementById('curr-usd')?.addEventListener('click', () => {
      state.currency = 'USD';
      renderCalculator();
    });

    const postForm = document.getElementById('post-form');
    if (postForm) {
      postForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const app = document.getElementById('f-app').value.trim();
        const category = document.getElementById('f-category').value;
        const code = document.getElementById('f-code').value.trim().toUpperCase();
        const valueInr = Number(document.getElementById('f-value').value) || 100;
        const benefit = document.getElementById('f-benefit').value.trim();
        const minReq = document.getElementById('f-min').value.trim() || 'Valid for new users during signup';
        const author = document.getElementById('f-author').value.trim();
        const stepsRaw = document.getElementById('f-steps').value.trim();

        const newOffer = {
          id: 'user-' + Date.now(),
          app,
          category,
          code,
          benefit,
          valueInr,
          referrerBonus: 'Check in-app referral terms',
          referrerValueInr: Math.round(valueInr * 0.6),
          minReq,
          author,
          verifiedYes: 1,
          verifiedNo: 0,
          lastVerified: todayIso(),
          featured: false,
          steps: stepsRaw ? [stepsRaw] : [
            `Install ${app} and start registering a new account.`,
            `Enter referral code ${code} during initial signup.`,
            `Complete the qualifying requirement (${minReq}).`
          ]
        };

        state.offers.push(newOffer);
        state.category = 'All';
        persistState();
        renderCategories();
        renderOffers();
        postForm.reset();
        document.getElementById('modal-post')?.classList.add('is-hidden');
        showToast(`Added ${app} (${code}) to your local directory! Email us via Contact to publish sitewide.`);
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        ['modal-guide', 'modal-post', 'drawer-saved'].forEach(id => {
          document.getElementById(id)?.classList.add('is-hidden');
        });
      }
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
