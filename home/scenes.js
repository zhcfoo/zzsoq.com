/* 每一层的场景。每年新画一个，在 YEAR_SCENE 里登记；没登记的年份从已有的里面轮流用。
   画布 480×480，地面从 y=360 开始，展品站在 y≈430。手机上只看得到中间约 380 宽。 */
const YEAR_SCENE = { 2026: 'ballroom', 2027: 'seaside', 2028: 'greenhouse', 2029: 'observatory', 2030: 'moongate' };

const SCENES = {
  // 2026 花厅：拱窗、纱帘、水晶灯、落花
  ballroom: () => `
    <defs>
      <linearGradient id="bw" x2="0" y2="1"><stop stop-color="#f7d9d8"/><stop offset="1" stop-color="#efbfc2"/></linearGradient>
      <linearGradient id="bs" x2="0" y2="1"><stop stop-color="#a9d5ea"/><stop offset=".6" stop-color="#fbe7da"/><stop offset="1" stop-color="#ffd9c4"/></linearGradient>
      <linearGradient id="bf" x2="0" y2="1"><stop stop-color="#dcae86"/><stop offset="1" stop-color="#b57d58"/></linearGradient>
      <linearGradient id="bc"><stop stop-color="#b65f78"/><stop offset=".25" stop-color="#e8a6b4"/><stop offset=".45" stop-color="#c06c84"/><stop offset=".7" stop-color="#f0bac4"/><stop offset="1" stop-color="#a9546c"/></linearGradient>
    </defs>
    <path fill="url(#bw)" d="M0 0h480v364H0z"/>
    <g fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2"><path d="M14 70h76v226H14zM390 70h76v226h-76zM22 78h60v210H22zM398 78h60v210h-60z"/></g>
    <path fill="#fff6f0" d="M132 364V166a108 108 0 0 1 216 0v198z"/><path fill="url(#bs)" d="M142 364V166a98 98 0 0 1 196 0v198z"/>
    <g class="drift"><path fill="#fff" opacity=".9" d="M168 150c5-14 24-16 31-5 11-7 25 0 24 12 12 1 15 13 4 15h-64c-14-2-10-21 5-22z"/><path fill="#fff" opacity=".7" d="M262 196c4-11 19-12 25-4 9-6 20 0 19 10 9 0 12 10 3 12h-50c-11-2-8-17 3-18z"/></g>
    <path fill="#b9cf9f" d="M142 318q50-42 98-14t98-22v82H142z"/><path fill="#8fb27e" d="M142 342q60-34 110-10t86-14v46H142z"/>
    <path stroke="#fff6f0" stroke-width="6" fill="none" d="M240 68v296M142 166h196M142 266h196"/><path stroke="#fff6f0" stroke-width="4" fill="none" d="M240 166L171 97M240 166l69-69"/>
    <g class="sway l"><path fill="url(#bc)" d="M96 44h66c10 90-4 150-36 196 14 40 16 84 12 124H92z"/><path fill="none" stroke="#8f4159" stroke-opacity=".35" stroke-width="2" d="M112 46q6 160-6 316M130 46q8 130-16 200M148 46q6 90-22 176"/></g>
    <g class="sway r"><path fill="url(#bc)" d="M384 44h-66c-10 90 4 150 36 196-14 40-16 84-12 124h46z"/><path fill="none" stroke="#8f4159" stroke-opacity=".35" stroke-width="2" d="M368 46q-6 160 6 316M350 46q-8 130 16 200M332 46q-6 90 22 176"/></g>
    <path fill="url(#foil)" d="M88 236h42v8H88zM350 236h42v8h-42zM84 36h312v10H84z"/>
    <path fill="#fff6f0" d="M0 0h480v20H0z"/><path fill="url(#foil)" d="M0 20h480v3H0z"/><path fill="#fff6f0" d="M0 348h480v16H0z"/>
    <path fill="url(#bf)" d="M0 364h480v116H0z"/>
    <g stroke="#8d5b3b" stroke-opacity=".4" stroke-width="1.500">${times(17, i => `<path d="M${240 + (i - 8) * 34} 364L${240 + (i - 8) * 96} 480"/>`)}<path d="M0 384h480M0 410h480M0 446h480"/></g>
    <path fill="#fff" opacity=".32" d="M150 364h180l70 116H80z"/>
    <g transform="translate(100.800 0) scale(.58)"><g class="swing" style="transform-origin:240px 0"><path stroke="url(#foil)" stroke-width="3" d="M240 0v54"/><path fill="none" stroke="url(#foil)" stroke-width="4" d="M184 86q6 30 56 30t56-30M208 78q4 26 32 26t32-26M240 50v72"/>
      <g fill="#fffaf0">${[184, 208, 272, 296].map(x => `<path d="M${x - 3} ${x % 3 ? 66 : 66}h6v18h-6z"/>`).join('')}</g>
      ${[184, 208, 272, 296].map(x => `<circle cx="${x}" cy="60" r="16" fill="url(#glow)"/><path class="flame" fill="#ffcf6b" d="M${x} 50q6 8 0 15q-6-7 0-15z"/>`).join('')}
      <g fill="#fff" stroke="#d9b877" stroke-width=".8">${[[196, 108], [214, 118], [240, 128], [266, 118], [284, 108], [226, 124], [254, 124]].map(([x, y]) => `<path d="M${x} ${y}l4 7-4 9-4-9z"/>`).join('')}</g></g></g>
    <g class="fall" fill="#e58fa0">${times(9, i => `<ellipse style="--x:${40 + i * 50}px;--d:${-i * 1.3}s;--t:${8 + (i % 4)}s" rx="5" ry="3"/>`)}</g>`,

  // 2027 海边露台：阳光、海浪、帆船
  seaside: () => `
    <defs>
      <linearGradient id="ss" x2="0" y2="1"><stop stop-color="#5fb7d6"/><stop offset=".7" stop-color="#d7eee9"/><stop offset="1" stop-color="#fff0cf"/></linearGradient>
      <linearGradient id="sm" x2="0" y2="1"><stop stop-color="#3aa3b8"/><stop offset="1" stop-color="#157489"/></linearGradient>
      <linearGradient id="sc"><stop stop-color="#fff"/><stop offset=".6" stop-color="#f1ebe2"/><stop offset="1" stop-color="#cfc6ba"/></linearGradient>
    </defs>
    <path fill="url(#ss)" d="M0 0h480v250H0z"/><circle cx="330" cy="150" r="90" fill="url(#glow)"/><circle cx="330" cy="150" r="30" fill="#fff8df"/>
    <g class="drift" fill="#fff"><path opacity=".9" d="M90 130c6-18 32-20 40-6 14-8 32 0 30 16 16 0 20 16 6 19H84c-18-3-13-27 6-29z"/><path opacity=".7" d="M214 96c4-12 21-13 27-4 10-6 22 0 20 11 11 0 14 11 4 13h-55c-12-2-9-18 4-20z"/></g>
    <path fill="#8fb8b0" d="M0 236q60-34 120-10t90 24H0z"/><path fill="url(#sm)" d="M0 244h480v126H0z"/><path fill="#fff3c9" opacity=".6" d="M300 246h60l-10 12h28l-20 14h34l-60 50-50-46h24l-18-16h22z"/>
    <g class="sail"><path fill="#fff" d="M196 178v66h-40q8-44 40-66z"/><path fill="#ef7f6a" d="M201 190v54h28q-4-34-28-54z"/><path fill="#7b4a34" d="M150 248h86l-12 14h-62z"/></g>
    <g class="sail b"><path fill="#fff" d="M392 214v34h-22q4-24 22-34z"/><path fill="#f6cf6d" d="M395 220v28h14q-2-18-14-28z"/><path fill="#7b4a34" d="M366 250h48l-7 8h-34z"/></g>
    <g fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round">${times(4, i => `<path class="wave" style="--d:${-i * .9}s" d="M-40 ${280 + i * 20}${times(15, () => 'q10-8 20 0t20 0')}"/>`)}</g>
    <g class="gull" fill="none" stroke="#4d5b66" stroke-width="2.500" stroke-linecap="round"><path d="M110 88q8-9 14 0q7-9 15 0M150 108q6-7 11 0q5-7 11 0"/></g>
    <path fill="#e9d9bf" d="M0 370h480v110H0z"/><g stroke="#c9b08c" stroke-width="1.500">${times(13, i => `<path d="M${240 + (i - 6) * 44} 370L${240 + (i - 6) * 116} 480"/>`)}<path d="M0 392h480M0 424h480"/></g>
    <path fill="url(#sc)" d="M0 318h480v12H0zM0 362h480v12H0z"/>${times(16, i => `<path fill="url(#sc)" d="M${10 + i * 31} 330q-7 14 0 20t-2 12h14q-7-6-2-12t0-20z"/>`)}
    ${[52, 400].map(x => `<path fill="url(#sc)" d="M${x} 60h28v314h-28z"/><path fill="#fff" d="M${x - 8} 50h44v12h-44zM${x - 8} 366h44v12h-44z"/><path stroke="#cfc6ba" d="M${x + 9} 64v300M${x + 18} 64v300"/>`).join('')}
    ${times(12, i => `<path fill="${i % 2 ? '#fff6e8' : '#ef7f6a'}" d="M${i * 40} 0h40v46a20 14 0 0 1-40 0z"/>`)}<path fill="#000" opacity=".08" d="M0 0h480v14H0z"/>`,

  // 还没做好的年份：一道拉着的幕布，前面立着“敬请期待”
  soon: year => { const fold = (x, w, i) => `<path fill="url(#cf${i % 2})" d="M${x} 40h${w}q${i % 2 ? 5 : -5} 170 0 336h${-w}q${i % 2 ? -5 : 5}-168 0-336z"/>`; return `
    <defs><linearGradient id="cf0"><stop stop-color="#cfa9a0"/><stop offset=".3" stop-color="#f7dcd3"/><stop offset=".62" stop-color="#ecc6bc"/><stop offset="1" stop-color="#b98a82"/></linearGradient><linearGradient id="cf1"><stop stop-color="#c49a91"/><stop offset=".42" stop-color="#fbe6de"/><stop offset="1" stop-color="#bf9189"/></linearGradient>
      <linearGradient id="cv" x2="0" y2="1"><stop stop-color="#f4d6cc"/><stop offset="1" stop-color="#cda298"/></linearGradient><radialGradient id="cs" cx=".5" cy=".5" r=".5"><stop stop-color="#fff6dc" stop-opacity=".85"/><stop offset="1" stop-color="#fff2cc" stop-opacity="0"/></radialGradient></defs>
    <path fill="#a87f78" d="M0 0h480v380H0z"/>${times(16, i => fold(i * 30, 31, i))}<path fill="#5a2a2a" opacity=".3" d="M239 40h3v336h-3z"/>
    <ellipse cx="240" cy="236" rx="170" ry="190" fill="url(#cs)"/>
    <path fill="none" stroke="#c99a4e" stroke-width="5" d="M0 370h480"/><path fill="none" stroke="#f0d08a" stroke-width="7" stroke-dasharray="2.500 3" d="M0 376h480"/>
    <path fill="url(#cv)" d="M0 0h480v42${times(8, () => 'q-30 44-60 0')}z"/><path fill="none" stroke="#c99a4e" stroke-width="4" d="M480 42${times(8, () => 'q-30 44-60 0')}"/>${times(7, i => `<path fill="#c99a4e" d="M${56 + i * 60} 44h8l3 24h-14z"/><circle cx="${60 + i * 60}" cy="42" r="6" fill="url(#foil)"/>`)}
    <path fill="#b57d58" d="M0 380h480v100H0z"/><path fill="#7a4a30" d="M0 378h480v8H0z"/><g stroke="#8a5639" stroke-width="2">${times(13, i => `<path d="M${240 + (i - 6) * 42} 386L${240 + (i - 6) * 112} 480"/>`)}</g><ellipse cx="240" cy="436" rx="150" ry="26" fill="#fff2cc" opacity=".28"/>
    <ellipse cx="240" cy="440" rx="104" ry="10" fill="#3a1a12" opacity=".3"/><g stroke="#8a5639" stroke-width="7" stroke-linecap="round"><path d="M184 300l-26 138M296 300l26 138M240 320v112"/></g>
    <path fill="#5e3a22" opacity=".3" d="M126 200h236v128H126z"/><path fill="url(#foil)" d="M120 192h240v128H120z"/><path fill="#fffaf0" d="M130 202h220v108H130z"/><path fill="none" stroke="#d9b877" stroke-width="1.500" d="M137 209h206v94H137z"/>
    <g text-anchor="middle"><text x="240" y="248" font-family="Limelight,serif" font-size="36" fill="#7a2b3f">${year}</text><text x="246" y="289" font-family="Site Serif,serif" font-weight="600" font-size="27" letter-spacing="6" fill="#3b302d">敬请期待</text></g>
    ${star(152, 224, 6, '#d9b877')}${star(328, 224, 6, '#d9b877')}`; },

  // 2028 玻璃花房：穹顶、吊篮、蝴蝶
  greenhouse: () => `
    <defs>
      <linearGradient id="gs" x2="0" y2="1"><stop stop-color="#bfe3e6"/><stop offset="1" stop-color="#f6f4d8"/></linearGradient>
      <linearGradient id="gl" x2="1" y2="1"><stop stop-color="#7fb86a"/><stop offset="1" stop-color="#2f7d55"/></linearGradient>
    </defs>
    <path fill="url(#gs)" d="M0 0h480v366H0z"/><path fill="#cfe2b4" d="M0 300q60-60 130-30t120-20 130 10 100-20v126H0z"/><path fill="#a9cf97" d="M0 330q80-40 160-14t160-6 160-8v64H0z"/>
    <path fill="#fff" opacity=".35" d="M70 0h50L20 366H-40zM250 0h26l-90 366h-40z"/>
    <g fill="none" stroke="#fff" stroke-width="7"><path d="M20 366V210Q20 20 240 20t220 190v156"/><path d="M130 366V190Q130 20 240 20t110 170v176M240 20v346" stroke-width="5"/><path d="M20 210h440M20 290h440M62 110h356" stroke-width="4"/></g>
    <circle cx="240" cy="20" r="11" fill="url(#foil)"/>
    ${[[96, 96, 5], [384, 104, 6]].map(([x, y, t]) => `<g class="swing" style="transform-origin:${x}px 30px;animation-duration:${t}s"><path stroke="#b08a4f" stroke-width="1.500" d="M${x} 30L${x - 18} ${y}M${x} 30l18 ${y - 30}"/><path fill="#d98a5f" d="M${x - 24} ${y}h48l-8 24h-32z"/>
      <path fill="url(#gl)" d="M${x - 26} ${y + 4}q-22 34-8 74q8-36 14-56q-4 40 6 66q6-40 6-66q4 38 16 50q0-40-6-56q14 16 22 40q2-34-20-56q-14-14-30 4z"/><g fill="#f2a7b4"><circle cx="${x - 16}" cy="${y - 4}" r="7"/><circle cx="${x}" cy="${y - 9}" r="8"/><circle cx="${x + 16}" cy="${y - 4}" r="7"/></g></g>`).join('')}
    <path fill="#ece3d2" d="M0 362h480v118H0z"/><g fill="#d9c6a8">${times(5, r => times(9, i => (i + r) % 2 ? '' : `<path d="M${240 + (i - 4.500) * (50 + r * 14)} ${362 + r * r * 5 + r * 6}h${50 + r * 14}l${(i - 4) * 5} ${11 + r * 10}h-${54 + r * 16}z"/>`))}</g>
    ${[[60, 1], [420, -1]].map(([x, f]) => `<g transform="translate(${x} 392) scale(${f} 1)"><g class="leaf"><path fill="url(#gl)" d="M0 0Q-60-60-54-150-10-110 0-10 6-120 56-168 62-80 4 0-14-70-74-86-60-20-2 0 30-60 80-70 60-10 6 2z"/><path fill="none" stroke="#dff0cf" stroke-opacity=".6" stroke-width="2" d="M0 0Q-40-70-52-144M2-4Q34-90 54-162M-4-2Q-40-50-70-84"/></g><path fill="#c9724a" d="M-26-6h52l-9 48h-34z"/><path fill="#e08e63" d="M-30-12h60v10h-60z"/></g>`).join('')}
    <g class="bfly"><g class="flap"><path fill="#f0a24a" d="M0 0q-16-20-22-6t22 10zM0 0q16-20 22-6T0 4zM0 4q-14 2-10 12T0 6zM0 4q14 2 10 12T0 6z"/></g></g><g class="bfly b"><g class="flap"><path fill="#7f8fd6" d="M0 0q-16-20-22-6t22 10zM0 0q16-20 22-6T0 4zM0 4q-14 2-10 12T0 6zM0 4q14 2 10 12T0 6z"/></g></g>`,

  // 2029 天文台：银河、星座、流星
  observatory: () => `
    <defs>
      <linearGradient id="os" x2="0" y2="1"><stop stop-color="#141a44"/><stop offset=".6" stop-color="#4b3f82"/><stop offset="1" stop-color="#e09a9d"/></linearGradient>
      <linearGradient id="ow"><stop stop-color="#1a1f4a"/><stop offset="1" stop-color="#2c2f68"/></linearGradient>
    </defs>
    <path fill="url(#os)" d="M0 0h480v366H0z"/>
    <g fill="#fff">${times(46, i => `<circle class="${i % 3 ? '' : 'tw'}" style="--d:${-(i % 7) * .6}s" cx="${(i * 97) % 470 + 5}" cy="${(i * 61) % 250 + 6}" r="${i % 5 ? 1.100 : 2.200}"/>`)}</g>
    <path fill="#c9b6f2" opacity=".16" d="M480 0Q330 120 250 250t-80 116h120q20-90 90-180t100-110z"/><path fill="#fff" opacity=".13" d="M470 20Q350 130 280 250t-70 116h40q20-80 90-180t130-130z"/><g fill="#fff">${times(40, i => { const k = i / 40; return `<circle cx="${(455 - k * 230 + Math.sin(i * 7.3) * 26).toFixed(1)}" cy="${(30 + k * 300 + Math.cos(i * 5.1) * 18).toFixed(1)}" r="${(.7 + (i % 4) * .35).toFixed(2)}"/>`; })}</g>
    <g stroke="#fff" stroke-opacity=".5" stroke-width="1.200" fill="none" stroke-dasharray="3 4"><path d="M92 82l44 30 38-14 34 34 48-8M136 112l-14 46"/></g><g fill="#ffe9a8">${[[92, 82], [136, 112], [174, 98], [208, 132], [256, 124], [122, 158]].map(([x, y], i) => `<path class="tw" style="--d:${-i * .5}s" d="M${x} ${y - 7}l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>`).join('')}</g>
    <path class="meteor" stroke="#fff" stroke-width="2.500" stroke-linecap="round" d="M0 0l46-22"/>
    <path fill="#2b2a5e" d="M0 330l70-50 50 34 80-70 70 60 60-40 80 60 70-30v72H0z"/><path fill="#1d1d49" d="M0 350q120-30 240-12t240-6v34H0z"/>
    <path fill="url(#ow)" fill-rule="evenodd" d="M0 0h480v366H0zM44 366h392V214Q436 24 240 24T44 214z"/><path fill="none" stroke="url(#foil)" stroke-width="5" d="M44 366V214Q44 24 240 24t196 190v152"/><g fill="url(#foil)">${times(11, i => { const a = Math.PI * (1 - i / 10); return `<circle cx="${(240 + Math.cos(a) * 214).toFixed(1)}" cy="${(216 - Math.sin(a) * 204).toFixed(1)}" r="3"/>`; })}</g>
    <path fill="#23255a" d="M0 362h480v118H0z"/><g fill="none" stroke="url(#foil)" stroke-width="2"><ellipse cx="240" cy="428" rx="190" ry="40"/><ellipse cx="240" cy="428" rx="172" ry="34"/><path d="M240 388v80M50 428h380M106 400l268 56M374 400l-268 56" stroke-opacity=".6"/></g><path fill="#f2d9a6" opacity=".1" d="M150 362h200l80 118H60z"/>`,

  // 2030 月洞门：远山、梅枝、灯笼
  moongate: () => `
    <defs>
      <linearGradient id="ms" x2="0" y2="1"><stop stop-color="#f7e3cf"/><stop offset="1" stop-color="#f9f1e4"/></linearGradient>
      <radialGradient id="ml" cx=".4" cy=".4"><stop stop-color="#ff8d62"/><stop offset="1" stop-color="#c0332e"/></radialGradient>
      <clipPath id="mc"><circle cx="240" cy="216" r="152"/></clipPath>
    </defs>
    <path fill="#e9e2d6" d="M0 0h480v366H0z"/>
    <circle cx="240" cy="216" r="166" fill="#8b8378"/><circle cx="240" cy="216" r="160" fill="#c9c0b2"/>
    <g clip-path="url(#mc)"><path fill="url(#ms)" d="M60 40h360v340H60z"/><circle cx="306" cy="138" r="32" fill="#e8604c"/>
      <path fill="#b7cad1" d="M80 260q40-90 74-60t44 30 50-70 60 60 40-20 60 60v80H80z"/><g class="drift"><path fill="#fff" opacity=".75" d="M70 236q60-20 130 0t160-6v18q-80 14-150 2T70 254z"/></g><path fill="#7fa0ae" d="M70 300q60-70 100-34t70 4 60-40 60 40 70-10v80H70z"/><path fill="#fff" opacity=".6" d="M70 286q90-14 180 4t180-8v16q-90 16-190 4T70 304z"/>
      <path fill="#5d8494" d="M70 330q80-30 170-10t180-10v80H70z"/><g stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"><path d="M150 344h60M260 352h80M190 362h44"/></g>
      <g class="sail"><path fill="#4a3a33" d="M196 330q26 14 56 0l-7 11h-42z"/><path fill="#4a3a33" d="M214 331v-15q8-7 16 0v15z"/></g></g>
    <g class="sway r" style="transform-origin:440px 60px"><path fill="none" stroke="#5a4138" stroke-linecap="round" stroke-width="7" d="M470 96Q400 84 356 110"/><path fill="none" stroke="#5a4138" stroke-linecap="round" stroke-width="3.500" d="M420 90q-14-34-40-40M392 94q-22 26-50 26M356 110q-26 4-42 24"/>
      ${[[380, 50], [398, 64], [414, 82], [366, 104], [342, 120], [352, 100], [316, 134], [332, 118], [436, 92], [388, 98]].map(([x, y], i) => `<g fill="${i % 3 ? '#ee7f8e' : '#fbc4c9'}">${times(5, k => `<circle cx="${(x + Math.cos(k * 1.257) * 5.500).toFixed(1)}" cy="${(y + Math.sin(k * 1.257) * 5.500).toFixed(1)}" r="4.200"/>`)}</g><circle cx="${x}" cy="${y}" r="2.200" fill="#ffd97a"/>`).join('')}</g>
    <g class="swing" style="transform-origin:86px 0"><path stroke="#6b4a2c" stroke-width="2" d="M86 0v64"/><path fill="url(#foil)" d="M72 62h28v7H72zM72 116h28v7H72z"/><ellipse cx="86" cy="92" rx="31" ry="25" fill="url(#ml)"/><path fill="none" stroke="#ffb48a" stroke-opacity=".6" stroke-width="1.500" d="M86 67v50M72 69q-14 23 0 46M100 69q14 23 0 46"/><path stroke="#c0332e" stroke-width="3" d="M86 123v26M81 123v20M91 123v20"/></g>
    <path fill="#565b62" d="M0 0h480v14H0z"/>${times(16, i => `<circle cx="${i * 32}" cy="16" r="11" fill="#6c727a"/><circle cx="${i * 32}" cy="16" r="6" fill="#565b62"/>`)}
    <path fill="#c9c3b8" d="M0 362h480v118H0z"/><g stroke="#a39c90" stroke-width="2">${times(9, i => `<path d="M${240 + (i - 4) * 62} 362L${240 + (i - 4) * 150} 480"/>`)}<path d="M0 384h480M0 416h480M0 454h480"/></g>
    <g class="fall" fill="#f09aa6">${times(7, i => `<ellipse style="--x:${70 + i * 56}px;--d:${-i * 1.700}s;--t:${10 + (i % 3)}s" rx="4" ry="3"/>`)}</g>`,

  // 顶楼：三角形阁楼，放常用功能。墙上的钟走真实时间
  attic: () => `
    <defs>
      <linearGradient id="aw" x2="0" y2="1"><stop stop-color="#e9c79b"/><stop offset="1" stop-color="#d3a273"/></linearGradient>
      <linearGradient id="ar" x2="0" y2="1"><stop stop-color="#6b3f2c"/><stop offset="1" stop-color="#8a5639"/></linearGradient>
      <linearGradient id="ak" x2="0" y2="1"><stop stop-color="#38478c"/><stop offset=".7" stop-color="#e88f8a"/><stop offset="1" stop-color="#ffd29a"/></linearGradient>
    </defs>
    <path fill="url(#aw)" d="M0 0h480v370H0z"/><g stroke="#b98455" stroke-opacity=".5" stroke-width="1.500">${times(17, i => `<path d="M${i * 30} 0v366"/>`)}</g>
    <circle cx="240" cy="134" r="60" fill="#8a5639"/><circle cx="240" cy="134" r="52" fill="url(#ak)"/><g fill="#fff"><circle class="tw" cx="216" cy="106" r="1.800"/><circle class="tw" style="--d:-1s" cx="262" cy="98" r="1.600"/><circle cx="240" cy="116" r="1.200"/></g><path fill="#5a4a7c" d="M189 146l18-14 14 12 18-22 20 20 16-10 16 16a52 52 0 0 1-102-2z"/><path stroke="#8a5639" stroke-width="6" d="M240 82v104M188 134h104"/>
    <path fill="url(#ar)" d="M0 0h226L-30 300V0zM480 0H254l256 300V0z"/><g stroke="#4f2c1e" stroke-width="2" stroke-opacity=".7">${times(5, i => `<path d="M${190 - i * 40} 0L-30 ${256 - i * 48}M${290 + i * 40} 0l${220 - i * 40} ${256 - i * 48}"/>`)}</g>
    <path fill="none" stroke="#a86d45" stroke-width="15" stroke-linejoin="round" d="M-24 306L240-6l264 312"/><path stroke="#a86d45" stroke-width="11" d="M118 146h50M312 146h50"/>
    <path fill="none" stroke="#4f2c1e" stroke-width="1.500" d="M76 196q50 60 104 24t120 0 104-24"/><g>${[[96, 215], [128, 231], [160, 229], [194, 215], [240, 210], [286, 215], [320, 229], [352, 231], [384, 215]].map(([x, y], i) => `<circle cx="${x}" cy="${y + 7}" r="15" fill="url(#glow)"/><circle class="tw" style="--d:${-i * .4}s" cx="${x}" cy="${y + 6}" r="4.500" fill="#fff0b8"/>`).join('')}</g>
    <g class="clock" transform="translate(98 282)"><circle r="30" fill="url(#foil)"/><circle r="25" fill="#fffaf0"/><g stroke="#6b4a2c" stroke-width="2">${times(12, i => `<path transform="rotate(${i * 30})" d="M0-22v4"/>`)}</g><path id="hh" stroke="#3b302d" stroke-width="3.500" stroke-linecap="round" d="M0 3v-15"/><path id="mm" stroke="#3b302d" stroke-width="2.500" stroke-linecap="round" d="M0 4v-22"/><circle r="2.500" fill="#b04a5c"/></g>
    {{board:240,290}}<path fill="#7a4a30" d="M0 356h480v14H0z"/><path fill="#b57d58" d="M0 370h480v110H0z"/><g stroke="#8a5639" stroke-width="2">${times(13, i => `<path d="M${240 + (i - 6) * 42} 370L${240 + (i - 6) * 112} 480"/>`)}</g><ellipse cx="240" cy="432" rx="176" ry="34" fill="#a04a5c"/><ellipse cx="240" cy="432" rx="158" ry="28" fill="none" stroke="#f2d9a6" stroke-width="3" stroke-dasharray="8 6"/>
    <g class="trunk" transform="translate(342 300)"><path fill="#8a5639" d="M0 16h70v58H0z"/><path fill="#a86d45" d="M0 16q0-20 35-20t35 20v8H0z"/><path fill="url(#foil)" d="M10 2h7v72h-7zM53 2h7v72h-7zM29 18h12v14H29z"/><g><path fill="#c25a6e" d="M6-26h34v24H6z"/><path fill="#8c3a4e" d="M3-32h40v9H3z"/><path fill="url(#foil)" d="M20-32h6v30h-6z"/><path fill="#fffaf3" d="M48-18h18l-3 16H51z"/><path fill="#6e9a68" d="M57-18q-16-8-14-24 14 4 14 20 0-20 14-26 4 20-14 30z"/></g></g>`,
};
