/**
 * Bordo top del footer: tenda a quadretti appesa a una trave di legno.
 * Un unico pezzo, senza tile ripetuti. Numeri pseudo-casuali fissi: il disegno è sempre lo stesso.
 */
export const AWNING_WIDTH = 2580;
export const AWNING_HEIGHT = 79;

const W = AWNING_WIDTH;
const Y = 46; // linea da cui partono gli smerli
const RH = 22; // altezza della trave
const N = 43; // numero di spicchi
const S = W / N;
const INK = '#3e2c20';

function rng(seed) {
    let a = seed >>> 0;
    return () => {
        a = (a + 0x6d2b79f5) >>> 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

const f = (n) => Math.round(n * 10) / 10;

function grain(r, y, color, width, opacity, dashed) {
    let d = `M0 ${f(y)}`;
    let x = 0;
    let first = true;
    while (x < W) {
        x += 120;
        const yy = y + (r() * 2 - 1) * 1.6;
        d += first ? `Q${x - 60} ${f(y + (r() * 2 - 1) * 2)} ${x} ${f(yy)}` : `T${x} ${f(yy)}`;
        first = false;
    }
    const dash = dashed ? ` stroke-dasharray="${f(100 + r() * 200)} ${f(6 + r() * 14)} ${f(40 + r() * 100)} ${f(8 + r() * 16)}"` : '';
    return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" opacity="${opacity}"${dash}/>`;
}

function build() {
    const r = rng(20270101);
    const scallops = [];
    for (let i = 0; i < N; i++) {
        scallops.push({ x0: i * S, x1: (i + 1) * S, h: 22 * (1 + (r() * 2 - 1) * 0.16) });
    }
    const curve = (s) => `C${f(s.x1)} ${f(Y + 1.33 * s.h)} ${f(s.x0)} ${f(Y + 1.33 * s.h)} ${f(s.x0)} ${Y}`;
    const p = `M0 0H${W}V${Y}` + [...scallops].reverse().map(curve).join('') + 'Z';

    let o = '<defs><pattern id="pagatuAwnG" width="24" height="24" patternUnits="userSpaceOnUse">'
        + '<rect width="24" height="24" fill="#fffdf9"/>'
        + '<rect width="24" height="12" fill="rgba(111,78,55,.36)"/>'
        + '<rect width="12" height="24" fill="rgba(111,78,55,.36)"/></pattern></defs>';

    o += `<path d="${p}" transform="translate(3 7)" fill="rgba(62,44,32,.2)"/>`;
    o += `<path d="${p}" fill="url(#pagatuAwnG)"/>`;

    for (const s of scallops) {
        const ws = s.x1 - s.x0;
        o += `<path d="M${f(s.x0)} ${Y}C${f(s.x0)} ${f(Y + 1.33 * s.h)} ${f(s.x1)} ${f(Y + 1.33 * s.h)} ${f(s.x1)} ${Y}`
            + `C${f(s.x1)} ${f(Y + 0.82 * s.h)} ${f(s.x0)} ${f(Y + 0.82 * s.h)} ${f(s.x0)} ${Y}Z" fill="rgba(62,44,32,.24)"/>`;
        for (const t of [0.22, 0.36, 0.5, 0.64, 0.78]) {
            const X = s.x0 + ws * (3 * t * t - 2 * t * t * t);
            const YY = Y + 1.33 * s.h * 3 * t * (1 - t);
            o += `<path d="M${f(X - 2.5)} ${f(YY - 9)}L${f(X + 1)} ${f(YY - 2)}" stroke="${INK}" stroke-width="1.1" stroke-linecap="round" opacity=".55"/>`;
        }
        o += `<path d="M${f(s.x0 + 0.16 * ws)} ${f(Y + 0.28 * s.h)}Q${f(s.x0 + 0.2 * ws)} ${f(Y + 0.7 * s.h)} ${f(s.x0 + 0.36 * ws)} ${f(Y + 0.86 * s.h)}" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>`;
    }
    for (let i = 0; i <= N; i++) {
        const x = f(i * S);
        o += `<path d="M${x} ${RH + 1}V${Y}" stroke="${INK}" stroke-width="1.1" opacity=".4"/>`;
    }
    o += `<path d="${p}" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
    o += `<path d="${p}" transform="translate(1.4 1.6)" fill="none" stroke="${INK}" stroke-width=".9" opacity=".35"/>`;

    // Trave di legno: semplice, un unico pezzo
    o += `<rect width="${W}" height="${RH}" fill="#b98d5f"/>`;
    o += grain(r, 7, '#dfbf8f', 1.4, 0.8, true);
    o += grain(r, 12, '#8f6a47', 1.4, 0.75, true);
    o += grain(r, 17, '#8f6a47', 1.2, 0.6, true);
    o += `<path d="M0 1H${W}M0 ${RH - 0.5}H${W}" stroke="${INK}" stroke-width="3"/>`;
    return o;
}

export const AWNING_ART = build();