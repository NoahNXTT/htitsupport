// Festival themes. Dates are calculated automatically each year.

const THEMES = {
    newyear:      { text: 'Happy New Year', a: '#ffd54f', b: '#8e6cf0' },
    sankranti:    { text: 'Happy Makar Sankranti', a: '#ff9800', b: '#29b6f6' },
    republic:     { text: 'Happy Republic Day', a: '#ff9933', b: '#1fa33a' },
    holi:         { text: 'Happy Holi', a: '#ff3d8b', b: '#00c2d7' },
    independence: { text: 'Happy Independence Day', a: '#ff9933', b: '#1fa33a' },
    rakhi:        { text: 'Happy Raksha Bandhan', a: '#ff4f81', b: '#ffb300' },
    janmashtami:  { text: 'Happy Janmashtami', a: '#ffca28', b: '#1e88e5' },
    ganesh:       { text: 'Ganpati Bappa Morya', a: '#ff6f00', b: '#ffca28' },
    navratri:     { text: 'Happy Navratri and Dussehra', a: '#e53935', b: '#ffa000' },
    diwali:       { text: 'Happy Diwali', a: '#ffb300', b: '#ff6f00' },
    chhath:       { text: 'Happy Chhath Puja', a: '#ff7043', b: '#ffca28' },
    christmas:    { text: 'Merry Christmas', a: '#e53935', b: '#ffffff' }
};

// Same date every year (MM-DD)
const FIXED = [
    ['newyear', '01-01', '01-05'],
    ['sankranti', '01-12', '01-16'], ['republic', '01-22', '01-26'],
    ['independence', '08-10', '08-15'], ['christmas', '12-01', '12-31']
];

// Moving festivals are worked out from the sun and moon, so no yearly updates.
// [theme, lunar month (0 = Chaitra), tithi (1-30), days shown before, days after, hours after noon]
const LUNAR = [
    ['holi', 11, 15, 3, 3], ['rakhi', 4, 15, 2, 2], ['janmashtami', 4, 23, 2, 2],
    ['ganesh', 5, 4, 1, 11], ['navratri', 6, 1, 0, 9], ['diwali', 6, 30, 7, 2, 6], // checked in the evening
    ['chhath', 7, 6, 3, 2]
];

const DAY = 86400000;
const sin = deg => Math.sin(deg * Math.PI / 180);
const wrap = deg => ((deg % 360) + 360) % 360;
const century = t => (t / DAY - 10957.5) / 36525; // since 1 Jan 2000

function sunLon(t) {
    const T = century(t), M = 357.5291 + 35999.0503 * T;
    return wrap(280.4665 + 36000.7698 * T + 1.915 * sin(M) + 0.02 * sin(2 * M));
}

function moonLon(t) {
    const T = century(t);
    const D = 297.8502 + 445267.1114 * T, M = 357.5291 + 35999.0503 * T;
    const m = 134.9634 + 477198.8675 * T, F = 93.272 + 483202.0175 * T;
    return wrap(218.3165 + 481267.8813 * T
        + 6.289 * sin(m) + 1.274 * sin(2 * D - m) + 0.658 * sin(2 * D) + 0.214 * sin(2 * m)
        - 0.186 * sin(M) - 0.114 * sin(2 * F) + 0.059 * sin(2 * D - 2 * m)
        + 0.057 * sin(2 * D - M - m) + 0.053 * sin(2 * D + m) + 0.046 * sin(2 * D - M)
        - 0.041 * sin(M - m) - 0.035 * sin(D) - 0.03 * sin(M + m));
}

const elongation = t => wrap(moonLon(t) - sunLon(t));

function newMoonNear(t) {
    for (let i = 0; i < 5; i++) t -= (wrap(elongation(t) + 180) - 180) / 12.19 * DAY;
    return t;
}

// zodiac sign of the sun against the stars (Lahiri correction)
const sunSign = t => Math.floor(wrap(sunLon(t) - 23.853 - 1.397 * century(t)) / 30);

// Hindu lunar date at a moment in time
function lunarDate(t) {
    const start = newMoonNear(t - elongation(t) / 12.19 * DAY);
    const sign = sunSign(start);
    const adhik = sunSign(newMoonNear(start + 29.53 * DAY)) === sign; // extra month
    return { month: adhik ? -1 : (sign + 1) % 12, tithi: Math.floor(elongation(t) / 12) + 1 };
}

function lunarTheme(noon, rules) {
    const days = {};
    const on = (n, h) => days[`${n},${h}`] ??= lunarDate(noon + n * DAY + h * 3600000);
    for (const [name, month, tithi, before, after, hours = 0] of rules) {
        for (let n = -after; n <= before; n++) {
            // first day that reaches the tithi (a tithi can skip a noon)
            const target = month * 30 + tithi;
            const reached = d => d.month * 30 + d.tithi;
            if (reached(on(n, hours)) >= target && reached(on(n, hours)) < target + 3 &&
                reached(on(n - 1, hours)) < target) return name;
        }
    }
    return null;
}

function themeFor(date) {
    const noon = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), 6, 30);

    const lunar = lunarTheme(noon, LUNAR);
    if (lunar) return lunar;

    const day = [date.getMonth() + 1, date.getDate()].map(v => String(v).padStart(2, '0')).join('-');
    const hit = FIXED.find(([, a, b]) => day >= a && day <= b);
    return hit ? hit[0] : null;
}

// Fixed festivals are wished on the day. Moving ones are wished for a few days
// around the calculated date, so being a day out doesn't matter.
const ON_THE_DAY = { newyear: '01-01', republic: '01-26', independence: '08-15', christmas: '12-25' };
const WISH = [ // same layout as LUNAR
    ['holi', 11, 15, 1, 3], ['rakhi', 4, 15, 2, 2], ['janmashtami', 4, 23, 2, 2],
    ['ganesh', 5, 4, 1, 11], ['navratri', 6, 1, 0, 9], ['diwali', 6, 30, 2, 2, 6],
    ['chhath', 7, 6, 2, 2]
];

function isTheDay(name, date) {
    if (name === 'sankranti') return true; // its theme only runs 12-16 January
    const noon = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), 6, 30);
    const day = [date.getMonth() + 1, date.getDate()].map(v => String(v).padStart(2, '0')).join('-');
    return ON_THE_DAY[name] === day || lunarTheme(noon, WISH) === name;
}

// Preview with index.html?theme=diwali or index.html?date=2030-10-26
const query = new URLSearchParams(location.search);
const asked = new Date(`${query.get('date')}T12:00`);
const today = isNaN(asked) ? new Date() : asked;
const chosen = query.get('theme') || themeFor(today);

if (Object.hasOwn(THEMES, chosen)) {
    const t = THEMES[chosen];
    const root = document.documentElement.style;
    root.setProperty('--a', t.a);
    root.setProperty('--b', t.b);

    // clashing pairs turn muddy when blended, so split them instead
    if (['republic', 'independence'].includes(chosen)) {
        root.setProperty('--stops', 'var(--a) 30%, #fff 40% 60%, var(--b) 70%');
        root.setProperty('--swirl', 'var(--a) 0 12%, #fff 21% 29%, var(--b) 38% 62%, #fff 71% 79%, var(--a) 88%');
    } else if (!['rakhi', 'ganesh', 'navratri', 'diwali', 'chhath', 'holi'].includes(chosen)) {
        root.setProperty('--stops', 'var(--a) 44%, var(--b) 56%');
        root.setProperty('--swirl', 'var(--a) 0 20%, var(--b) 30% 70%, var(--a) 80%');
    }

    const banner = document.querySelector('.greeting');
    banner.textContent = t.text;
    banner.hidden = !(query.get('theme') || isTheDay(chosen, today));
}
