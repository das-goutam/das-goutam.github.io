/* ============================================================
   Research Tree
   ------------------------------------------------------------
   Height is time. A branch forks from the trunk when a research
   direction starts, and every leaf is a publication.

   To add a paper:       add one line to PAPERS.
   To start a direction: add one line to BRANCHES.
   A new year is added on top of the tree by itself.
   ============================================================ */

const BRANCHES = [
    // from: when it forks (2023.5 = middle of 2023)    side: where it ends, from -0.5 (left) to 0.5 (right)
    { id: 'defense',  name: 'Target defense',        from: 2021.60, bend: 2025.90, side: -0.462, width: 20 },
    { id: 'teams',    name: 'Cooperative teams',     from: 2023.50, bend: 2026.10, side: -0.320, width: 17,
      next: ['Assignment switching', 'Multi-robot experiments'] },
    { id: 'learning', name: 'Learning',              from: 2025.05, bend: 2026.30, side: 0.372, width: 12 },
    { id: 'pic',      name: 'Path integral control', from: 2026.00, bend: 2026.50, side: 0.215, width: 16,
      next: ['Non-Gaussian beliefs', 'Robust controllers', 'Review article'] },
    { id: 'quantum',  name: 'Quantum algorithms',    from: 2026.10, bend: 2026.60, side: 0.066, width: 10, parent: 'pic',
      next: ['Verified quantum sampler', 'ACC 2027 tutorial'] },
    { id: 'networks', name: 'Distributed control',   from: 2026.28, bend: 2026.70, side: -0.187, width: 11 },
    { id: 'video',    name: 'Video compression',     from: 2026.26, bend: 2026.85, side: -0.055, width: 13,
      next: ['Rate-distortion bounds'] }
];

const PAPERS = [
    // status: leave out for published or accepted work, 'review' for work under review
    // at (0 to 1 within the year), place and width (of the caption) are optional
    { branch: 'defense', year: 2022, at: 0.62, place: 'below', width: 112, label: 'Guarding a translating line',
      title: 'Guarding a Translating Line with an Attached Defender', venue: 'ACC 2022' },
    { branch: 'defense', year: 2024, at: 0.22, place: 'below', width: 112, label: 'Slow defender, static target',
      title: 'Defending a Static Target Point with a Slow Defender', venue: 'ACC 2024', url: 'https://arxiv.org/abs/2311.03338' },
    { branch: 'defense', year: 2024, at: 0.64, place: 'above', label: 'Cooperative, heterogeneous attackers',
      title: 'Guarding a Target Area from a Heterogeneous Group of Cooperative Attackers', venue: 'ACC 2024', url: 'https://arxiv.org/abs/2407.00762' },
    { branch: 'teams', year: 2024, at: 0.72, place: 'above', label: 'Heterogeneous roles in two vs two',
      title: 'Heterogeneous Roles against Assignment Based Policies in Two vs Two Target Defense Game', venue: 'CDC 2024', url: 'https://arxiv.org/abs/2409.09302' },
    { branch: 'learning', year: 2025, at: 0.60, place: 'below', label: 'AI-driven personalized education',
      title: "AI-Driven Personalized Education: Adapting to Students' Learning Paces Through Interest Identification and Progress Monitoring",
      venue: 'Book chapter, Wiley 2025', url: 'https://doi.org/10.1002/9781394352821.ch10' },
    { branch: 'teams', year: 2025, at: 0.50, place: 'above', label: 'Cooperation through role specialization',
      title: 'Cooperative Team Behavior via Role Specialization in Adversarial Multi-Agent Games', venue: 'Ph.D. dissertation, 2025' },
    { branch: 'learning', year: 2026, at: 0.42, label: 'Game-theory-assisted learning for border defense',
      title: 'Game-Theory-Assisted Reinforcement Learning for Border Defense: Early Termination based on Analytical Solutions',
      venue: 'ACC 2026', url: 'https://arxiv.org/abs/2603.15907' },
    { branch: 'pic', year: 2026, label: 'Gaussian belief space',
      title: 'Path Integral Control in Gaussian Belief Space for Partially Observed Systems', venue: 'CDC 2026', url: 'https://arxiv.org/abs/2604.13312' },
    { branch: 'pic', year: 2026, label: 'Controlled sensing',
      title: 'Path Integral Control for Partially Observed Systems with Controlled Sensing', venue: 'In review, ACC 2027', status: 'review', url: 'https://arxiv.org/abs/2604.18941' },
    { branch: 'pic', year: 2026, label: 'Bound-optimized task choice',
      title: 'Bound-Optimized Task Choice for Path Integral Control', venue: 'CDC 2026', url: 'https://arxiv.org/abs/2607.23866' },
    { branch: 'teams', year: 2026, at: 0.40, width: 114, label: 'Obstacle tag under visibility constraints',
      title: 'Security Strategy in Obstacle Tag with Visibility Constraint', venue: 'In review, ACC 2027', status: 'review' },
    { branch: 'quantum', year: 2026, at: 0.72, label: 'MPPI as a quantum query problem',
      title: 'Model Predictive Path Integral Control as a Quantum Query Problem', venue: 'IEEE L-CSS 2026', url: 'https://doi.org/10.1109/LCSYS.2026.3750474' },
    { branch: 'networks', year: 2026, at: 0.80, label: 'Distributed regenerative resource allocation',
      title: 'Distributed Regenerative Resource Allocation with Exact Centralized Optimality', venue: 'IEEE L-CSS 2026', url: 'https://doi.org/10.1109/LCSYS.2026.3757331' },
    { branch: 'defense', year: 2026, at: 0.66, label: 'Translating target, patrolling defender',
      title: 'Guarding a Translating Target with a Defender Patrolling its Perimeter', venue: 'Dynamic Games and Applications 2026', url: 'https://arxiv.org/abs/2209.09318' }
];

const FIRST_YEAR = 2021;
const YEAR_NOTES = { 2021: 'Ph.D. at George Mason', 2026: 'Postdoc at Purdue' };
const YEAR_HEIGHT = { 2021: 54, 2022: 74, 2023: 46, 2024: 120, 2025: 96 };   // later years are sized by their papers

(() => {
    const root = document.querySelector('.rtree');
    if (!root) return;

    const $ = s => root.querySelector(s);
    const stage = $('.rt-stage'), svg = $('.rt-art'), list = $('.rt-list'), panel = $('.rt-panel');
    const origin = list.querySelector('.rt-origin');
    const slider = $('.rt-slider'), button = $('.rt-play'), yearOut = $('.rt-year');
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const NS = 'http://www.w3.org/2000/svg';
    const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const node = (name, attrs, parent) => {
        const n = document.createElementNS(NS, name);
        for (const k in attrs) n.setAttribute(k, attrs[k]);
        if (parent) parent.append(n);
        return n;
    };

    const LEAF = 'M0 0H7C11-8 24-10.5 37-1.5C25 8 12 8 7 0Z';
    const VEIN = 'M7 0C16-1.5 24-2 31-1.4';
    const BUD = 'M0 1C-5-3-4.6-10 0-16C4.6-10 5-3 0 1Z';
    const lastYear = Math.max(...PAPERS.map(p => p.year));
    const icon = (kind) => {
        const i = node('svg', { class: 'rt-icon is-' + kind, viewBox: kind === 'bud' ? '-9 -17 18 19' : '0 -10 38 19', 'aria-hidden': 'true' });
        node('path', { d: kind === 'bud' ? BUD : LEAF }, i);
        return i;
    };

    /* ---------- Text: one list, placed around the tree on wide screens ---------- */
    BRANCHES.forEach(b => {
        const li = document.createElement('li');
        li.className = 'rt-branch';
        const tip = document.createElement('div');
        tip.className = 'rt-tip';
        const h = document.createElement('h3');
        h.textContent = b.name;
        tip.append(h);
        if (b.next) {
            const ul = document.createElement('ul');
            ul.className = 'rt-next';
            b.next.forEach(t => { const x = document.createElement('li'); x.append(icon('bud'), t); ul.append(x); });
            tip.append(ul);
        }
        const papers = document.createElement('ul');
        papers.className = 'rt-papers';
        PAPERS.filter(p => p.branch === b.id).forEach(p => {
            const x = document.createElement('li');
            x.className = 'rt-paper' + (p.status === 'review' ? ' is-review' : '');
            const a = document.createElement(p.url ? 'a' : 'span');
            a.className = 'rt-label';
            a.textContent = p.label;
            a.title = p.title;
            if (p.url) { a.href = p.url; a.target = '_blank'; a.rel = 'noopener'; }
            const v = document.createElement('span');
            v.className = 'rt-venue';
            v.textContent = p.venue;
            x.append(icon(p.status === 'review' ? 'review' : 'leaf'), a, v);
            papers.append(x);
            p.text = x;
            const mark = on => p.leaf && p.leaf.classList.toggle('is-on', on);
            x.addEventListener('pointerenter', () => mark(true));
            x.addEventListener('pointerleave', () => mark(false));
            a.addEventListener('focus', () => mark(true));
            a.addEventListener('blur', () => mark(false));
        });
        li.append(tip, papers);
        list.insertBefore(li, origin);
        b.tip = tip;
        b.tag = document.createElement('span');
        b.tag.className = 'rt-tag';
        b.tag.setAttribute('aria-hidden', 'true');
        b.tag.textContent = b.name;
        stage.append(b.tag);
    });

    /* ---------- Geometry ---------- */
    let g;            // current geometry
    let front = 0;    // how far up the tree has grown, in pixels

    function layout() {
        const W = stage.clientWidth;
        const wide = W >= 1130, phone = W < 560;
        const k = wide ? 1 : phone ? 0.52 : clamp(W / 1030, 0.62, 0.95);
        const left = wide ? 78 : phone ? 42 : 62, right = wide ? 0 : phone ? 58 : 8;
        const R = W - left - right, cx = left + R / 2;
        const crown = wide ? 168 : phone ? 118 : 70, roots = wide ? 118 : phone ? 34 : 48;

        const base = [0];
        for (let y = FIRST_YEAR; y <= lastYear; y++) {
            const most = Math.max(0, ...BRANCHES.map(b => PAPERS.filter(p => p.branch === b.id && p.year === y).length));
            const hgt = YEAR_HEIGHT[y] || 56 + 78 * Math.max(1, most);
            base.push(base.at(-1) + hgt * k);
        }
        const now = base.at(-1);
        const Y = t => {
            const i = clamp(Math.floor(t) - FIRST_YEAR, 0, base.length - 2);
            return base[i] + (t - FIRST_YEAR - i) * (base[i + 1] - base[i]);
        };
        const full = now + 40 * k, ground = crown + now, H = ground + roots;

        const trunk = { y0: -2, y1: Y(2026.52), x: y => 9 * k * Math.sin(y / (118 * k)) * clamp(y / (160 * k)) };
        trunk.w = (y, h) => 38 * k * Math.pow(clamp((h - y) / full), 0.8) * (1 + 0.55 * Math.exp(-y / (13 * k))) * Math.pow(clamp((trunk.y1 - y) / (70 * k)), 0.6);

        const limbs = { trunk };
        const leader = BRANCHES.reduce((a, b) => Math.abs(b.side) < Math.abs(a.side) ? b : a);
        const place = b => {
            const from = limbs[b.parent || 'trunk'];
            const y0 = Y(b.from), yb = Y(b.bend), x0 = from.x(y0), x1 = b.side * R;
            const mine = PAPERS.filter(p => p.branch === b.id);
            const phase = b.side * 9, rise = (12 + 9 * ((b.name.length * 7) % 4)) * k;
            const limb = {
                y0, parent: from,
                x: y => {
                    const u = clamp((y - y0) / (yb - y0));
                    const reach = b === leader ? u * u * (3 - 2 * u) : 1 - Math.pow(1 - u, 2.05);
                    return x0 + (x1 - x0) * reach
                        + 6 * k * (Math.sin((y - y0) / (58 * k) + phase) - Math.sin(phase)) * clamp((y - y0) / (90 * k));
                }
            };
            mine.forEach(p => {
                const same = mine.filter(q => q.year === p.year), i = same.indexOf(p);
                const lo = Math.floor(b.from) === p.year ? 0.44 : 0.3, hi = 0.94;
                const at = p.at ?? (same.length === 1 ? (lo + hi) / 2 : lo + (hi - lo) * i / (same.length - 1));
                p.y = Y(p.year + at);
            });
            limb.y1 = b.next ? now + rise : Math.max(...mine.map(p => p.y)) + 1;
            limb.w = (y, h) => 1.6 * k + b.width * k * Math.pow(clamp((Math.min(h, limb.y1) - y) / (limb.y1 - y0)), 0.78);
            limbs[b.id] = limb;
        };
        BRANCHES.filter(b => !b.parent).forEach(place);
        BRANCHES.filter(b => b.parent).forEach(place);
        const lead = limbs[leader.id], own = trunk.x;
        trunk.x = y => y < lead.y0 ? own(y) : lead.x(y);

        g = { W, H, wide, phone, k, cx, R, left, crown, roots, base, now, full, ground, limbs, Y };
        build();
    }

    /* A limb drawn as a tapered outline; a and b are offsets across its width */
    function outline(l, h, a = -0.5, b = 0.5, skip = 0) {
        const top = Math.min(h, l.y1), y0 = l.y0 + skip;
        if (top <= y0 + 1) return '';
        const n = Math.max(6, Math.ceil((top - y0) / 4)), one = [], two = [];
        for (let i = 0; i <= n; i++) {
            const y = y0 + (top - y0) * i / n, x = l.x(y), d = (l.x(y + 0.5) - l.x(y - 0.5));
            const s = Math.hypot(d, 1), w = l.w(y, h);
            one.push(`${(g.cx + x + a * w / s).toFixed(1)} ${(g.ground - y + a * w * d / s).toFixed(1)}`);
            two.push(`${(g.cx + x + b * w / s).toFixed(1)} ${(g.ground - y + b * w * d / s).toFixed(1)}`);
        }
        return 'M' + one.join('L') + 'L' + two.reverse().join('L') + 'Z';
    }

    function build() {
        svg.replaceChildren();
        svg.setAttribute('viewBox', `0 0 ${g.W} ${g.H}`);
        svg.style.height = stage.style.height = g.H + 'px';
        root.classList.toggle('is-wide', g.wide);
        root.classList.toggle('is-phone', g.phone);
        const { cx, k, ground } = g;

        // Years as strata
        const strata = node('g', { class: 'rt-strata' }, svg);
        for (let i = 0; i < g.base.length - 1; i++) {
            const y = ground - g.base[i + 1], hgt = g.base[i + 1] - g.base[i], year = FIRST_YEAR + i;
            const band = node('g', {}, strata);
            node('rect', { x: 0, y, width: g.W, height: hgt, class: i % 2 ? 'odd' : 'even' }, band);
            const t = node('text', { x: 10 * Math.max(k, 0.7), y: y + hgt - 11 * Math.max(k, 0.6), class: 'rt-stratum' }, band);
            t.textContent = year;
            if (g.wide && YEAR_NOTES[year]) {
                const words = year === FIRST_YEAR ? [YEAR_NOTES[year]] : YEAR_NOTES[year].split(' at ').map((s, j) => j ? 'at ' + s : s);
                words.forEach((s, j) => {
                    const n = node('text', year === FIRST_YEAR
                        ? { x: 72, y: y + hgt - 11, class: 'rt-note' }
                        : { x: 10, y: y + hgt - 58 + 17 * j, class: 'rt-note' }, band);
                    n.textContent = s;
                });
            }
        }

        // Roots
        const rg = node('g', { class: 'rt-roots' }, svg);
        const spread = Math.min(g.R * 0.36, 330 * k);
        [[-1, 0.62, 15], [-0.46, 0.95, 12], [0.06, 1, 11], [0.52, 0.9, 12], [1, 0.6, 15]].forEach(([dx, dy, w]) => {
            const ex = cx + dx * spread, ey = ground + dy * g.roots * (g.wide ? 0.56 : 0.86), sx = cx + dx * 13 * k;
            const mx = cx + dx * spread * 0.32, my = ground + dy * g.roots * 0.16, a = w * k / 2;
            node('path', { d: `M${sx - a} ${ground - 3}C${mx - a} ${my} ${mx} ${ey - 4 * k} ${ex} ${ey}C${mx + a} ${ey + 1} ${mx + a} ${my + a} ${sx + a} ${ground - 3}Z` }, rg);
        });
        node('line', { x1: 0, x2: g.W, y1: ground, y2: ground, class: 'rt-ground' }, svg);

        // Wood
        const wood = node('g', { class: 'rt-wood' }, svg), light = node('g', { class: 'rt-light' }, svg);
        const order = BRANCHES.filter(b => b.parent).concat(BRANCHES.filter(b => !b.parent)).map(b => b.id).concat('trunk');
        order.forEach(id => {
            const l = g.limbs[id];
            l.shape = node('path', {}, wood);
            l.shine = node('path', {}, light);
        });

        // Leaves
        const lg = node('g', { class: 'rt-leaves' }, svg);
        PAPERS.forEach(p => {
            const b = BRANCHES.find(x => x.id === p.branch), l = g.limbs[p.branch];
            const mine = PAPERS.filter(q => q.branch === p.branch), i = mine.indexOf(p);
            const last = !b.next && l.y1 - p.y < 2;
            p.last = last;
            const outer = b.side < 0 ? -1 : 1;
            const turn = p.place === 'below' ? outer : p.place === 'above' ? -outer : g.wide || i % 2 ? 1 : -1;
            const along = Math.atan2(-1, l.x(p.y + 1) - l.x(p.y - 1 < l.y0 ? l.y0 : p.y - 1)) * 180 / Math.PI;
            p.angle = last ? -58 : along + turn * 60;
            p.leaf = node(p.url ? 'a' : 'g', { class: 'rt-leaf' + (p.status === 'review' ? ' is-review' : ''), tabindex: -1 }, lg);
            if (p.url) { p.leaf.setAttribute('href', p.url); p.leaf.setAttribute('target', '_blank'); }
            node('title', {}, p.leaf).textContent = `${p.title} (${p.venue})`;
            p.blade = node('g', {}, p.leaf);
            node('path', { d: LEAF, class: 'blade' }, p.blade);
            node('path', { d: VEIN, class: 'vein' }, p.blade);
            const hover = on => p.text.classList.toggle('is-on', on);
            p.leaf.addEventListener('pointerenter', () => hover(true));
            p.leaf.addEventListener('pointerleave', () => hover(false));
        });

        // Threads from short branches up to their names
        const tg = node('g', { class: 'rt-threads' }, svg);
        BRANCHES.forEach(b => { g.limbs[b.id].thread = node('line', {}, tg); });

        // Buds
        const bg = node('g', { class: 'rt-buds' }, svg);
        BRANCHES.filter(b => b.next).forEach(b => {
            const l = g.limbs[b.id], n = b.next.length;
            l.buds = b.next.map((_, i) => node('path', { d: BUD, 'data-a': (i - (n - 1) / 2) * 38 }, bg));
        });

        placeText();
        draw();
    }

    /* Captions sit beside their leaves when there is room */
    function placeText() {
        list.style.top = g.wide ? stage.offsetTop + 'px' : '';
        list.style.height = g.wide ? g.H + 'px' : '';
        panel.style.top = g.wide ? stage.offsetTop + g.ground - 236 + 'px' : '';
        [...origin.querySelectorAll('ul li')].forEach((li, i) => {
            li.style.left = g.wide ? g.cx + (i - 1) * 292 - 130 + 'px' : '';
            li.style.top = g.wide ? g.ground + 78 + 'px' : '';
        });
        const s = (el, css) => Object.assign(el.style, css);
        const cols = BRANCHES.map(b => b.side).sort((a, b) => a - b);
        const roomAt = side => { const i = cols.indexOf(side); return ((cols[i + 1] ?? 0.5) - side) * g.R; };
        PAPERS.forEach(p => {
            const css = { left: '', right: '', top: '', bottom: '', width: '', textAlign: '' };
            if (g.wide) {
                const l = g.limbs[p.branch], x = g.cx + l.x(p.y), side = BRANCHES.find(b => b.id === p.branch).side;
                if (p.place === 'below' && side < 0) {
                    Object.assign(css, { right: g.W - x + 44 + 'px', top: g.ground - p.y + 2 + 'px', width: (p.width || 132) + 'px', textAlign: 'right' });
                } else if (p.place === 'above') {
                    Object.assign(css, { left: x + 26 + 'px', bottom: g.H - g.ground + p.y + 8 + 'px', width: (p.width || 136) + 'px' });
                } else {
                    Object.assign(css, p.place
                        ? { left: x + 44 + 'px', top: g.ground - p.y + 4 + 'px', width: '170px' }
                        : p.last ? { left: x + 35 + 'px', top: g.ground - p.y - 30 + 'px', width: Math.max(88, roomAt(side) - 46) + 'px' }
                        : { left: x + 49 + 'px', top: g.ground - p.y - 26 + 'px', width: (p.width || Math.max(88, roomAt(side) - 58)) + 'px' });
                }
            }
            s(p.text, css);
        });
        // a name may run over a shorter neighbour, up to the next branch that is still growing
        BRANCHES.forEach(b => {
            const edge = Math.min(0.5, ...BRANCHES.filter(o => o.next && o.side > b.side).map(o => o.side));
            s(b.tip, { width: g.wide ? clamp((edge - b.side) * g.R - 14, 96, 168) + 'px' : '' });
        });
    }

    /* ---------- Drawing at one moment of growth ---------- */
    const mix = (a, b, t) => 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * t)).join() + ')';
    const YOUNG = [139, 178, 96], OLD = [52, 98, 78];
    const pop = t => t <= 0 ? 0 : t >= 1 ? 1 : 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2);

    function draw() {
        const h = front, { k, cx, ground, limbs } = g;
        let year = FIRST_YEAR;
        g.base.forEach((b, i) => { if (h >= b && i < g.base.length - 1) year = FIRST_YEAR + i; });

        for (const id in limbs) {
            const l = limbs[id];
            l.shape.setAttribute('d', outline(l, h));
            l.shine.setAttribute('d', outline(l, h, -0.32, -0.16, (id === 'trunk' ? 10 : 13) * k));
            if (l.buds) {
                const x = cx + l.x(l.y1), y = ground - l.y1, t = pop(clamp((h - l.y1 + 4 * k) / (20 * k)));
                l.buds.forEach(b => b.setAttribute('transform', `translate(${x} ${y + 2}) rotate(${b.dataset.a}) scale(${(t * Math.max(k, 0.7)).toFixed(3)})`));
            }
        }
        PAPERS.forEach(p => {
            const l = limbs[p.branch], t = pop(clamp((h - p.y) / (34 * k)));
            const edge = l.w(p.y, h) * 0.36, a = p.angle * Math.PI / 180, size = Math.max(k, 0.62) * t;
            p.leaf.setAttribute('transform', `translate(${(cx + l.x(p.y) + edge * Math.cos(a)).toFixed(1)} ${(ground - p.y + edge * Math.sin(a)).toFixed(1)}) rotate(${p.angle.toFixed(1)}) scale(${size.toFixed(3)})`);
            p.leaf.style.setProperty('--leaf', mix(YOUNG, OLD, clamp((year - p.year) / 3)));
            p.text.classList.toggle('is-grown', h >= p.y + (g.wide && p.place === 'above' ? 64 : 6 * k) || h >= g.full);
        });
        BRANCHES.forEach(b => {
            const l = limbs[b.id], top = clamp(h, l.y0, l.y1), len = top - l.y0;
            const x = cx + l.x(top), y = ground - top, show = clamp((len / k - 46) / 44);
            const lift = b.next ? 22 : 40;
            if (g.wide) {
                b.tip.style.transform = `translate(${(x - 10).toFixed(1)}px, ${(y - lift).toFixed(1)}px) translateY(-100%)`;
                b.tip.style.opacity = show;
            } else {
                b.tip.style.transform = b.tip.style.opacity = '';
                const row = ground - Math.min(h, g.now) - 31;
                b.tag.style.transform = g.phone
                    ? `translate(${(x + 3).toFixed(1)}px, ${row.toFixed(1)}px) rotate(-52deg)`
                    : `translate(${x.toFixed(1)}px, ${(y - lift * 0.8).toFixed(1)}px) translate(-50%, -100%)`;
                b.tag.style.opacity = show;
                const gap = g.phone && show > 0 && y - row > 26 ? [y - 22, row + 3] : [0, 0];
                for (const [key, val] of Object.entries({ x1: x, x2: x, y1: gap[0], y2: gap[1] })) l.thread.setAttribute(key, val);
            }
            b.tip.classList.toggle('is-grown', h >= g.now);
        });
        [...svg.querySelectorAll('.rt-strata > g')].forEach((n, i) => n.classList.toggle('is-ahead', FIRST_YEAR + i > year));
        yearOut.textContent = year;
        slider.value = Math.round(1000 * h / g.full);
        slider.setAttribute('aria-valuetext', year);
    }

    /* ---------- Growing ---------- */
    let running = 0, clock = 0;
    const SECONDS = 8;
    const label = () => { button.textContent = running ? 'Pause' : front > 1 && front < g.full - 1 ? 'Keep growing' : 'Watch it grow'; };
    const stop = () => { cancelAnimationFrame(running); clearTimeout(running); running = 0; label(); };
    function tick(t) {
        const dt = Math.min(60, t - (clock || t));
        clock = t;
        front = Math.min(g.full, front + g.full * dt / (SECONDS * 1000));
        draw();
        if (front >= g.full) stop(); else running = requestAnimationFrame(tick);
    }
    function step() {   // reduced motion: one year at a time, without movement
        const next = g.base.find(b => b > front + 1) ?? g.full;
        front = next >= g.now ? g.full : next;
        draw();
        if (front >= g.full) stop(); else running = setTimeout(step, 900);
    }
    function grow() {
        if (running) return stop();
        if (front >= g.full - 1) front = calm.matches ? 0 : g.full * 0.03;
        clock = 0;
        running = calm.matches ? setTimeout(step, 300) : requestAnimationFrame(tick);
        label();
    }
    button.addEventListener('click', grow);
    slider.addEventListener('input', () => { stop(); front = g.full * slider.value / 1000; draw(); label(); });

    layout();
    front = g.full;
    draw();
    label();

    let width = stage.clientWidth;
    const resized = new ResizeObserver(() => {
        if (stage.clientWidth === width) return;
        width = stage.clientWidth;
        const part = front / g.full;
        layout();
        front = part * g.full;
        draw();
    });
    resized.observe(stage);

    // Grow once, the first time the tree comes into view
    if (!calm.matches && 'IntersectionObserver' in window) {
        const seen = new IntersectionObserver(e => {
            if (!e[0].isIntersecting) return;
            seen.disconnect();
            front = g.full;
            grow();
        }, { threshold: 0.25 });
        seen.observe(stage);
    }
    root.rtree = { set: part => { stop(); front = g.full * part; draw(); }, get geometry() { return g; } };
})();
