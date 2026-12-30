/* 카페 스티커 모음. <i class="st" data-s="이름" style="위치·크기·기울기"> 자리에 그려 넣는다 */
(() => {
  const INK = "#161616", RED = "#ff4a1c", BLUE = "#2743ff", YEL = "#ffd22e", PAPER = "#fffdf6";
  const FAT = 'font-family="Bagel Fat One, Jua, sans-serif"', MONO = 'font-family="IBM Plex Mono, Consolas, monospace" font-weight="600"';
  const cat = (x, y, s, c = INK) => `<g transform="translate(${x} ${y}) scale(${s})"><path fill="${c}" d="M34 100C32 82 38 68 45 58 46 36 54 8 65 8 74 8 84 28 90 40Q100 38 110 40C116 28 126 8 135 8 146 8 154 36 155 58 162 68 168 82 166 100 163 132 136 144 100 144S37 132 34 100Z"/><g fill="none" stroke="${PAPER}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M72 84v4M128 84v4M91 101l9 9 9-9M100 110v6"/></g></g>`;
  const bars = (x, y, h, n = 24) => { let o = "", p = x; for (let i = 0; i < n; i++) { const w = [2, 4, 2, 6, 3][(i * 7) % 5]; o += `<path d="M${p} ${y}h${w}v${h}h-${w}Z"/>`; p += w + [3, 2, 5][i % 3]; } return o; };
  const burst = (n, r1, r2) => { let d = ""; for (let i = 0; i < n * 2; i++) { const a = Math.PI * i / n, r = i % 2 ? r2 : r1; d += (i ? "L" : "M") + (100 + r * Math.cos(a)).toFixed(1) + " " + (100 + r * Math.sin(a)).toFixed(1); } return d + "Z"; };
  const petals = [0, 60, 120, 180, 240, 300].map(a => `<circle cx="100" cy="52" r="34" transform="rotate(${a} 100 100)"/>`).join("");
  const ART = {
    stamp: [200, 200, `<circle cx="100" cy="100" r="96" fill="${BLUE}"/><circle cx="100" cy="100" r="58" fill="${PAPER}"/><path id="ring" fill="none" d="M100 100m-70 0a70 70 0 1 1 140 0a70 70 0 1 1 -140 0"/><text ${FAT} font-size="24" fill="${PAPER}"><textPath href="#ring" textLength="432">KKAMNYANG COFFEE CLUB ★ </textPath></text>${cat(47, 58, .53)}`],
    cup: [150, 240, `<path fill="${INK}" d="M84 0h14L88 62H74Z"/><path fill="${PAPER}" d="M22 52h106l-14 180H36Z"/><path fill="#b8713a" d="M27 112h96l-9 120H36Z"/><path fill="#fff1dc" d="M27 112h96l-3 42q-20 20-44 4t-45 6Z"/><g fill="#fff" opacity=".75"><rect x="38" y="92" width="30" height="30" rx="6" transform="rotate(-12 53 107)"/><rect x="78" y="88" width="30" height="30" rx="6" transform="rotate(14 93 103)"/></g><path fill="${INK}" d="M14 40h122v18H14Z"/><circle cx="75" cy="186" r="28" fill="${RED}"/>${cat(50, 163, .25, PAPER).replace(/#fffdf6"  ?stroke/g, '"')}`],
    flower: [200, 200, `<g fill="${RED}">${petals}<circle cx="100" cy="100" r="50"/></g><circle cx="100" cy="100" r="37" fill="${YEL}"/><g fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"><path d="M88 90v7M112 90v7M83 109q17 17 34 0"/></g>`],
    barcode: [230, 120, `<rect width="230" height="120" rx="6" fill="${PAPER}"/><g fill="${INK}">${bars(18, 16, 60, 28)}</g><text ${MONO} x="18" y="101" font-size="17" fill="${INK}">NO.0422 / INTP</text>`],
    open: [240, 130, `<ellipse cx="120" cy="65" rx="118" ry="62" fill="${RED}"/><ellipse cx="120" cy="65" rx="104" ry="50" fill="none" stroke="${PAPER}" stroke-width="4"/><text ${FAT} x="120" y="88" font-size="66" text-anchor="middle" fill="${PAPER}">OPEN</text>`],
    label: [290, 84, `<rect width="290" height="84" rx="10" fill="${INK}"/><text ${FAT} x="145" y="57" font-size="44" text-anchor="middle" fill="${YEL}">오늘도 라떼</text>`],
    meow: [200, 200, `<path fill="${YEL}" d="${burst(14, 98, 76)}"/><text ${FAT} x="100" y="117" font-size="48" text-anchor="middle" fill="${INK}" transform="rotate(-10 100 100)">MEOW</text>`],
    bread: [220, 140, `<path fill="#e0994a" d="M8 96C10 50 60 10 112 10S212 52 212 98C212 126 184 128 172 112 150 132 70 132 48 112 34 128 8 124 8 96Z"/><g fill="none" stroke="#a9602a" stroke-width="7" stroke-linecap="round"><path d="M62 28q-22 34-14 82M112 12q-14 48-4 112M160 28q20 34 12 82"/></g><g fill="${PAPER}"><path d="M84 34h9v9h-9ZM132 30h9v9h-9ZM124 58h8v8h-8ZM74 62h8v8h-8ZM142 72h8v8h-8Z"/></g>`],
    ticket: [280, 120, `<path fill="${BLUE}" d="M0 0h280v44a16 16 0 0 0 0 32v44H0V76a16 16 0 0 0 0-32Z"/><path stroke="${PAPER}" stroke-width="4" stroke-dasharray="7 8" d="M204 8v104"/><text ${FAT} x="104" y="54" font-size="28" text-anchor="middle" fill="${PAPER}">FREE LATTE</text><text ${MONO} x="104" y="88" font-size="18" text-anchor="middle" fill="${PAPER}">친구 한정 1잔</text><text ${FAT} x="241" y="78" font-size="52" text-anchor="middle" fill="${YEL}">1</text>`],
    face: [210, 156, `<rect x="0" y="0" width="210" height="156" rx="26" fill="${YEL}"/>${cat(5, 2, 1)}`],
    bean: [120, 150, `<g transform="rotate(18 60 75)"><ellipse cx="60" cy="75" rx="46" ry="66" fill="#5b3420"/><path fill="none" stroke="#e6c29a" stroke-width="8" stroke-linecap="round" d="M62 18c-26 34 24 72-4 114"/></g>`]
  };
  // 컵의 작은 고양이는 빨간 동그라미 위라서 눈을 빨갛게
  ART.cup[2] = ART.cup[2].replace(/(scale\(0?\.25\)[\s\S]*?stroke=")#fffdf6/, `$1${RED}`);
  const css = document.createElement("style");
  css.textContent = `
    .st { position: absolute; display: block; pointer-events: none; z-index: 0; transform: rotate(var(--r, 0deg));
      filter: drop-shadow(3px 0 #fff) drop-shadow(-3px 0 #fff) drop-shadow(0 3px #fff) drop-shadow(0 -3px #fff) drop-shadow(0 3px 3px rgba(0, 0, 0, .28)); }
    .st svg { display: block; width: 100%; height: auto; }`;
  document.head.append(css);
  document.querySelectorAll(".st").forEach((s, i) => {
    const [w, h, art] = ART[s.dataset.s];
    s.setAttribute("aria-hidden", "true");
    s.innerHTML = `<svg viewBox="0 0 ${w} ${h}">${art.replace(/ring(?=")/g, "ring" + i)}</svg>`;
  });
})();
