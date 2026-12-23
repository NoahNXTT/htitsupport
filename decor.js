// Festival decorations. Runs after themes.js and uses its `chosen` value.
const svg = body => `<svg viewBox="0 0 64 64" aria-hidden="true">${body}</svg>`;
const p = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const c = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const line = (d, color, w = 4) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;

const ART = {
    hat: svg(p('M10 46C14 22 30 8 46 12c8 3 10 14 10 24-6-10-9-12-13-10l7 20z', '#d62828') +
        '<rect x="6" y="44" width="48" height="12" rx="6" fill="#fff"/>' + c(56, 37, 7, '#fff')),
    tree: svg(p('M32 6l14 18h-7l13 16h-8l12 14H8l12-14h-8l13-16h-7z', '#2e9e48') +
        '<rect x="28" y="54" width="8" height="8" fill="#8d5524"/>' + c(32, 6, 4, '#ffd54f') + c(26, 34, 3, '#e53935') + c(39, 46, 3, '#ffd54f')),
    diya: svg(p('M32 6c10 12 8 24 0 26-8-2-10-14 0-26z', '#ffb300') + p('M32 18c4 6 3 11 0 12-3-1-4-6 0-12z', '#fff3b0') +
        p('M6 34h52c-4 16-14 22-26 22S10 50 6 34z', '#b5541c') + line('M16 42q16 9 32 0', '#ffd54f', 3)),
    cracker: svg(line('M20 44L8 60', '#c9a66b') + p('M14 40l22-28 12 10-22 28z', '#d62828') +
        line('M22 30l12 10M28 22l12 10', '#ffd54f') + line('M43 17q10-2 8-12', '#c9a66b', 3) + c(52, 5, 4, '#ffb300')),
    pichkari: svg('<g transform="rotate(-35 32 32)"><rect x="14" y="26" width="30" height="14" rx="4" fill="#29b6f6"/>' +
        '<rect x="44" y="30" width="8" height="6" fill="#ffca28"/><rect x="4" y="31" width="12" height="4" fill="#ffca28"/>' +
        '<rect x="2" y="24" width="5" height="18" rx="2" fill="#e91e63"/></g>' + c(54, 14, 4, '#e91e63') + c(60, 24, 3, '#8bc34a') + c(48, 6, 3, '#ffeb3b')),
    gulal: svg(p('M10 40h44c-3 12-12 18-22 18S13 52 10 40z', '#b5541c') + p('M14 40q6-24 18-24t18 24z', '#e91e63') + c(16, 18, 4, '#ffeb3b') + c(50, 14, 5, '#00bcd4')),
    kite: svg(p('M32 4l22 22-22 26-22-26z', '#ff9800') + p('M32 4v48L10 26z', '#29b6f6') + line('M32 52q-10 5 0 10', '#fff', 2)),
    // Indian flag: 3:2, chakra has 24 spokes and is 3/4 of the white band
    flag: svg(line('M5 5v59', '#c9a66b', 3) + p('M6 6h54v12H6z', '#FF9933') + p('M6 18h54v12H6z', '#fff') + p('M6 30h54v12H6z', '#138808') +
        '<circle cx="33" cy="24" r="4.3" fill="none" stroke="#000080" stroke-width=".7"/>' + line('M33 24l4.30 0.00M33 24l4.15 1.11M33 24l3.72 2.15M33 24l3.04 3.04M33 24l2.15 3.72M33 24l1.11 4.15M33 24l-0.00 4.30M33 24l-1.11 4.15M33 24l-2.15 3.72M33 24l-3.04 3.04M33 24l-3.72 2.15M33 24l-4.15 1.11M33 24l-4.30 -0.00M33 24l-4.15 -1.11M33 24l-3.72 -2.15M33 24l-3.04 -3.04M33 24l-2.15 -3.72M33 24l-1.11 -4.15M33 24l0.00 -4.30M33 24l1.11 -4.15M33 24l2.15 -3.72M33 24l3.04 -3.04M33 24l3.72 -2.15M33 24l4.15 -1.11', '#000080', .35) + c(33, 24, .9, '#000080')),
    rakhi: svg(line('M2 36q14-10 20-4M62 28q-14 10-20 4', '#e53935') + c(32, 32, 15, '#ffb300') + c(32, 32, 9, '#e91e63') + c(32, 32, 4, '#fff')),
    feather: svg(line('M16 62Q30 46 36 26', '#8d6e3f', 3) + '<ellipse cx="38" cy="22" rx="18" ry="22" fill="#00897b" transform="rotate(30 38 22)"/>' + c(40, 20, 10, '#ffca28') + c(40, 20, 6, '#1e50b5')),
    flute: svg('<g transform="rotate(-25 32 32)"><rect x="2" y="27" width="60" height="10" rx="5" fill="#c9903a"/>' + c(20, 32, 2, '#4a2c0a') + c(30, 32, 2, '#4a2c0a') + c(40, 32, 2, '#4a2c0a') + c(50, 32, 2, '#4a2c0a') + '</g>'),
    modak: svg(p('M32 8c4 12 24 20 24 34 0 10-11 14-24 14S8 52 8 42C8 28 28 20 32 8z', '#f6d58e') + line('M32 14q-12 18-10 40M32 14q12 18 10 40', '#d9a441', 2)),
    flower: svg([0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="32" cy="16" rx="9" ry="15" fill="#ff6f00" transform="rotate(${a} 32 32)"/>`).join('') + c(32, 32, 10, '#ffca28')),
    bow: svg(line('M16 4q40 28 0 56', '#c9903a', 5) + line('M16 4v56', '#fff', 1.5) + line('M4 32h50', '#ffa000', 3) + p('M62 32l-12-7v14z', '#e53935')),
    sun: svg(c(32, 36, 16, '#ffb300') + line('M32 6v8M10 16l6 6M54 16l-6 6M4 36h8M52 36h8', '#ff7043') + line('M6 56q7-6 13 0t13 0 13 0 13 0', '#29b6f6')),
    popper: svg(p('M6 60l14-38 22 22z', '#8e6cf0') + line('M32 24q2-14 14-18M40 32q10-10 20-6', '#ffd54f') + c(52, 18, 4, '#e91e63') + c(30, 8, 3, '#29b6f6'))
};

// [left decoration, right decoration]
const DECOR = {
    newyear: ['popper', 'popper'], sankranti: ['kite', 'kite'], republic: ['flag', 'flag'],
    holi: ['pichkari', 'gulal'],
    independence: ['flag', 'flag'], rakhi: ['rakhi', 'rakhi'], janmashtami: ['flute', 'feather'],
    ganesh: ['flower', 'modak'], navratri: ['bow', 'flower'], diwali: ['cracker', 'diya'],
    chhath: ['sun', 'diya'], christmas: ['tree', 'hat']
};

function add(parent, className, html = '') {
    const el = document.createElement('span');
    el.className = className;
    el.innerHTML = html;
    el.setAttribute('aria-hidden', 'true');
    parent.appendChild(el);
    return el;
}

if (Object.hasOwn(DECOR, chosen)) {
    const [left, right] = DECOR[chosen];
    const banner = document.querySelector('.greeting');
    banner.prepend(add(banner, 'mini', ART[left]));
    add(banner, 'mini', ART[right]);
    add(document.body, 'corner left', ART[left]);
    add(document.body, 'corner right', ART[chosen === 'christmas' ? 'tree' : right]);

    if (chosen === 'christmas') {
        const logo = document.querySelector('.helpogo');
        const wrap = document.createElement('span');
        wrap.className = 'logo-wrap';
        logo.replaceWith(wrap);
        wrap.appendChild(logo);
        add(wrap, 'hat', ART.hat);
    }

    // these stand on the bottom edge of the screen
    if (['christmas', 'republic', 'independence'].includes(chosen)) {
        document.querySelectorAll('.corner').forEach(el => {
            el.classList.add('grounded');
            el.firstElementChild.setAttribute('viewBox', '0 0 64 62');
        });
    }

    // each festival has its own background effect
    const rand = (min, max) => min + Math.random() * (max - min);
    const pick = i => colors[i % colors.length];
    const colors = ['#ff3d8b', '#ffd54f', '#00c2d7', '#8bc34a', '#b76cff', '#ff6f00'];

    function scatter(count, className, [minSize, maxSize], [minTime, maxTime], html = '', style = () => ({})) {
        for (let i = 0; i < count; i++) {
            const el = add(document.body, `fx ${className}`, html);
            const size = rand(minSize, maxSize);
            const time = rand(minTime, maxTime);
            Object.assign(el.style, {
                width: `${size}px`,
                height: `${size}px`,
                left: `${(i + rand(0, 1)) * 100 / count}%`,
                animationDuration: `${time}s`,
                animationDelay: `-${rand(0, time)}s`
            }, style(i));
        }
    }

    const at = () => ({ top: `${rand(12, 85)}%` });
    const bursts = () => scatter(6, 'burst', [90, 120], [3.5, 5], '', i => ({ ...at(), color: pick(i) }));
    const flags = () => scatter(30, 'fall confetti', [6, 9], [18, 35], '', i => ({ background: ['#FF9933', '#fff', '#138808'][i % 3] }));

    const EFFECTS = {
        christmas: () => {
            // snow bank that slowly builds up along the bottom
            document.body.classList.add('snowy');
            add(document.body, 'drift', '<svg viewBox="0 0 1200 60" preserveAspectRatio="none">' +
                p('M0 26C90 6 170 8 260 24S430 44 540 24 740 4 850 22s240 22 350-6v44H0z', '#e8eefc') +
                p('M0 44c150-18 260-6 390 0s250-22 420-8 260 8 390-4v28H0z', '#fff') + '</svg>');
            scatter(90, 'fall snow', [1.5, 3.5], [25, 60], '', () => ({ opacity: rand(0.25, 0.7) }));
        },
        newyear: () => { bursts(); scatter(35, 'fall confetti', [6, 9], [14, 28], '', i => ({ background: pick(i) })); },
        sankranti: () => scatter(8, 'fly', [44, 80], [9, 16], ART.kite, at),
        republic: flags,
        independence: flags,
        holi: () => scatter(14, 'puff', [80, 180], [5, 9], '', i => ({ ...at(), color: pick(i) })),
        rakhi: () => scatter(10, 'fly', [34, 54], [12, 20], ART.rakhi, at),
        janmashtami: () => scatter(10, 'fall', [34, 54], [22, 40], ART.feather),
        ganesh: () => scatter(18, 'fall', [18, 30], [18, 34], ART.flower),
        navratri: () => scatter(7, 'shoot', [44, 60], [7, 12], svg(line('M4 32h50', '#ffa000', 3) + p('M62 32l-12-7v14z', '#e53935') + line('M4 32l-3-7M4 32l-3 7M12 32l-3-7M12 32l-3 7', '#fff', 2)),
            i => ({ left: '0', top: `${12 + i * 12}%` })),
        diwali: () => { bursts(); scatter(35, 'rise spark', [3, 5], [8, 16], '', i => ({ background: i % 2 ? '#ffd54f' : '#ff6f00' })); },
        chhath: () => scatter(9, 'float', [40, 56], [4, 7], ART.diya)
    };
    EFFECTS[chosen]?.();
}
