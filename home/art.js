/* 窗里的画。加新画：在 ART 里加一个函数，返回 220×190 的 SVG 内容，然后在目录里写 art:'名字' */
const FESTIVE = [
  ['#f7a3ae', '#e07d90', '#ef6a6a', '#2a8fb0', '#f59a4a'],
  ['#8fd0d0', '#5fb0b4', '#f59a4a', '#ef6a6a', '#2a8fb0'],
  ['#f9bf7e', '#e59a55', '#2a8fb0', '#a8558f', '#ef6a6a'],
  ['#c9a6dc', '#a47dbd', '#ef6a6a', '#f59a4a', '#2a8fb0'],
];
const pick = (list, n) => list[((n % list.length) + list.length) % list.length];

const ART = {
  // 生日：蛋糕上的数字蜡烛是年份后两位，配色每年轮换
  birthday(year) {
    const [cake, shade, a, b, c] = pick(FESTIVE, year - 2026), [d1, d2] = String(year).slice(-2);
    return `<path fill="#ffe59a" d="M0 0h220v190H0z"/><circle cx="110" cy="92" r="88" fill="#fff2c4"/>
      <path d="M-4 3q58 34 112 18T224 5" fill="none" stroke="#a33a3f" stroke-width="2"/>
      <path fill="${a}" d="M14 10l20 7-14 17zM150 16l20-3-6 21z"/><path fill="${b}" d="M48 20l20 3-12 18zM184 10l20-4-5 20z"/><path fill="${c}" d="M82 24l20-1-9 19zM116 21l20-3-7 20z"/>
      <path d="M34 124q4 22-2 46M54 112q-4 30 0 58" fill="none" stroke="#a33a3f" stroke-width="1.5"/>
      <ellipse cx="32" cy="100" rx="19" ry="24" fill="${a}"/><ellipse cx="56" cy="86" rx="17" ry="22" fill="${b}"/>
      <path d="M22 90q3-9 10-10M47 77q3-8 9-9" stroke="#fff" stroke-opacity=".55" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path fill="#c4554f" d="M0 166h220v24H0z"/><path fill="#e07a63" d="M0 160h220v9H0z"/>
      <ellipse cx="124" cy="161" rx="56" ry="6" fill="#a33a3f"/><ellipse cx="124" cy="157" rx="58" ry="6" fill="#fff"/>
      <path fill="${cake}" d="M80 122h88v34q-44 6-88 0z"/><path fill="${shade}" d="M146 122h22v34q-10 2-22 3z"/>
      <path fill="#fff" d="M80 118h88v10q-4 12-11 2-6 14-13 1-6 10-12 0-7 14-14 0-6 10-12 0-7 12-13-1-8 10-13-2z"/>
      <path fill="${cake}" d="M94 98h60v22H94z"/><path fill="${shade}" d="M138 98h16v22h-16z"/>
      <path fill="#fff" d="M94 94h60v9q-4 9-9 1-5 11-11 0-5 9-10 0-6 11-11 0-5 9-10 0-6 7-9-2z"/>
      <g font-family="Bungee,Arial Black,sans-serif" font-size="34" text-anchor="middle"><text x="111" y="95" fill="${b}">${d1}</text><text x="138" y="95" fill="${a}">${d2}</text></g>
      <path class="flame" fill="#ff8a3c" d="M111 47c7 8 7 18 0 18s-7-10 0-18z"/><path class="flame" fill="#ff8a3c" d="M138 47c7 8 7 18 0 18s-7-10 0-18z"/>
      <path d="M198 160V120M198 146l-9-18M199 142l9-16" stroke="#3f8f5a" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path fill="#fff" d="M188 140h20l-3 22h-14z"/><path fill="#ef6a6a" d="M190 108q8 5 8 0 0 5 8 0 2 16-8 16t-8-16z"/><path fill="${cake}" d="M180 118q6 4 7 0 1 4 7 0 1 13-7 13t-7-13z"/><path fill="${c}" d="M203 116q6 4 7 0 1 4 7 0 1 13-7 13t-7-13z"/>`;
  },
  // 没指定画的页面，从这几种房间里轮流挑
  room(year, n) {
    const [soft, shade, a, b, c] = pick(FESTIVE, year + n);
    const wall = pick(['#ffe59a', '#ffdcb0', '#fbe3c6'], n);
    return `<path fill="${wall}" d="M0 0h220v190H0z"/><path fill="#c4554f" d="M0 160h220v30H0z"/>` + pick([
      `<path stroke="#a33a3f" stroke-width="3" d="M110 0v34"/><path fill="${a}" d="M78 62q4-30 32-30t32 30z"/><path fill="#fff6d6" d="M78 62h64l24 98H54z" opacity=".7"/>
       <path fill="${shade}" d="M48 100q0-14 14-14h96q14 0 14 14v44H48z"/><path fill="${soft}" d="M36 116q14-6 20 6v14h108v-14q6-12 20-6v44H36z"/><path fill="${b}" d="M126 108l24-6 6 24-24 6z"/>`,
      `<path fill="#a8623c" d="M34 24h152v140H34z"/><path fill="#7d4429" d="M42 32h136v34H42zM42 74h136v36H42zM42 118h136v38H42z"/>
       <path fill="${a}" d="M50 40h12v26H50zM92 84h12v26H92zM140 128h14v28h-14z"/><path fill="${b}" d="M64 36h10v30H64zM106 80h14v30h-14zM52 124h12v32H52z"/><path fill="${soft}" d="M78 42h12v24H78zM150 40h16v26h-16zM66 128h12v28H66z"/><path fill="#fff3e8" d="M122 86h10v24h-10zM92 40h8v26h-8zM80 122h10v34H80z"/>
       <path fill="#3f8f5a" d="M156 110c-14-8-12-22-6-28 6 6 8 12 8 18 2-10 8-16 14-18 2 12-4 24-14 28z"/>`,
      `<path fill="#fff" d="M44 24h132v84H44z"/><path fill="${b}" d="M52 32h116v68H52z"/><circle cx="142" cy="52" r="11" fill="#ffe07a"/><path fill="${soft}" d="M52 100V82l30-26 26 24 18-14 42 30v4z"/>
       <path fill="#a8623c" d="M28 132h164v12H28zM40 144h10v30H40zM170 144h10v30h-10z"/><path fill="${a}" d="M62 112h24v20H62zM86 116h6a6 6 0 0 1 0 12h-6z"/><path fill="#fff3e8" d="M118 122h44v10h-44z"/><path fill="${shade}" d="M122 113h36v9h-36z"/>`,
    ], n);
  },
};

// 阁楼里常用功能的图标，24×24
const ICON = {
  calendar: '<path fill="#fff" d="M3 6h18v15H3z"/><path fill="#ef6a6a" d="M3 5h18v5H3z"/><path stroke="#3d1230" stroke-width="2" stroke-linecap="round" d="M8 3v4M16 3v4"/><path fill="#2a8fb0" d="M7 13h4v4H7z"/>',
  photo: '<path fill="#fff" d="M2 4h20v16H2z"/><path fill="#2a8fb0" d="M4 6h16v12H4z"/><circle cx="16" cy="9.500" r="1.800" fill="#ffe07a"/><path fill="#ef6a6a" d="M4 18l6-7 4 4 2-2 4 5z"/>',
  music: '<path fill="none" stroke="#a33a3f" stroke-width="2.600" stroke-linejoin="round" d="M9 18V6l11-2v12"/><ellipse cx="6.500" cy="18" rx="3.500" ry="2.800" fill="#a33a3f"/><ellipse cx="17.500" cy="16" rx="3.500" ry="2.800" fill="#a33a3f"/>',
  message: '<path fill="#2a8fb0" d="M2 4h20v13H12l-6 5v-5H2z"/><path stroke="#fff" stroke-width="2" stroke-linecap="round" d="M6 8.500h12M6 12.500h8"/>',
  map: '<path fill="#8fd0d0" d="M2 5l7-2 6 2 7-2v16l-7 2-6-2-7 2z"/><path stroke="#fff" stroke-width="1.500" d="M9 3v16M15 5v16"/><path fill="#ef6a6a" d="M12 16c-4-5-4-9 0-9s4 4 0 9z"/>',
  heart: '<path fill="#ef6a6a" d="M12 21C-2 12 5 2 12 7c7-5 14 5 0 14z"/>',
  book: '<path fill="#1f7793" d="M2 4c5-1 8 0 10 2 2-2 5-3 10-2v15c-5-1-8 0-10 2-2-2-5-3-10-2z"/><path stroke="#fff" stroke-width="1.500" d="M12 6v15"/>',
  star: '<path fill="#ef6a6a" d="M12 2l3 6.500 7 .8-5.200 4.800L18.200 21 12 17.500 5.800 21l1.400-6.900L2 9.300l7-.8z"/>',
};
