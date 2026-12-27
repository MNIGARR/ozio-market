import type { CSSProperties, ReactNode } from "react";
import css from "./Services.module.css";

/* Ana səhifədəki dörd xidmətin səhnəsi. Hər əşya öz (0,0) nöqtəsinin ətrafında çəkilib,
   ona görə CSS-dəki fırlanma və böyümə əlavə ayar istəmir. Hərəkətlər Services.module.css-dədir. */

const ink = "#231942";
const brand = "#c9004d";
const vars = (v: Record<string, string | number>) => v as CSSProperties;

const Ink = ({ children }: { children: ReactNode }) => <g fill="none" stroke={ink} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">{children}</g>;
const Scene = ({ children }: { children: ReactNode }) => <svg className={css.art} viewBox="0 0 520 420" aria-hidden="true"><Ink>{children}</Ink></svg>;
const At = ({ x, y, r, s, children }: { x: number; y: number; r?: number; s?: number; children: ReactNode }) => (
  <g transform={`translate(${x} ${y})${r ? ` rotate(${r})` : ""}${s ? ` scale(${s})` : ""}`}>{children}</g>
);
/** Qol, ayaq, şlanq: konturlu qalın xətt */
const Limb = ({ d, w, fill }: { d: string; w: number; fill: string }) => (
  <><path d={d} strokeWidth={w + 6} /><path d={d} stroke={fill} strokeWidth={w} /></>
);
const Shadow = ({ rx, y = 0 }: { rx: number; y?: number }) => <ellipse cy={y} rx={rx} ry={rx * 0.16} fill="#160b30" fillOpacity=".2" stroke="none" />;
const Star = ({ x, y, i, size = 1 }: { x: number; y: number; i: number; size?: number }) => (
  <At x={x} y={y} s={size}><path className={css.twinkle} style={vars({ "--i": i })} d="M0-13Q2-2 13 0 2 2 0 13-2 2-13 0-2-2 0-13Z" fill="#fff3b0" stroke="none" /></At>
);

/* 1. E-ticarət ------------------------------------------------------------- */

const goods: { x: number; y: number; art: ReactNode }[] = [
  { x: 96, y: -152, art: <><rect x="-36" y="-32" width="72" height="46" rx="5" fill="#343a63" /><rect x="-29" y="-25" width="58" height="32" rx="2" fill="#7fe3ff" stroke="none" /><path d="M-29 7L4-25H24L-9 7Z" fill="#fff" fillOpacity=".4" stroke="none" /><path d="M-40 14H40L50 27H-50Z" fill="#dfe4f3" /><path d="M-10 20H10" /></> },
  { x: 196, y: 68, art: <><path d="M-40-4C-30-4-24-11-20-22L-4-15C3 0 20 2 36 7 46 11 45 20 41 22H-40Z" fill="#46c9f5" /><path d="M-42 15H43Q46 27 38 27H-37Q-44 27-42 15Z" fill="#fff" /><path d="M-10-9L-1-15M-3-1L6-7M6 4L14-2" stroke="#fff" /></> },
  { x: 206, y: -124, art: <><path d="M-28 8V-4A28 30 0 0 1 28-4V8" strokeWidth="13" /><path d="M-28 8V-4A28 30 0 0 1 28-4V8" stroke="#f3f5ff" strokeWidth="7" /><rect x="-39" y="0" width="19" height="32" rx="9" fill="#ff5c93" /><rect x="20" y="0" width="19" height="32" rx="9" fill="#ff5c93" /></> },
  { x: 118, y: -64, art: <><path d="M-13-30Q0-19 13-30L39-17 30 6 21 1V33H-21V1L-30 6-39-17Z" fill="#ffd23f" /><path d="M-8 8Q0 17 8 8" /></> },
  { x: 208, y: -26, art: <><rect x="-21" y="-38" width="42" height="76" rx="9" fill="#2c2752" /><rect x="-15" y="-29" width="30" height="55" rx="3" fill="#8df0c4" stroke="none" /><path d="M-8-6H8L10 12H-10ZM-4-6V-9A4 4 0 0 1 4-9V-6" fill="#fff" strokeWidth="2.5" /><path d="M-3 32H3" stroke="#fff" /></> },
  { x: 104, y: 106, art: <><path d="M-9-13V-20A9 9 0 0 1 9-20V-13" strokeWidth="4" /><path d="M-24-14H24L29 32H-29Z" fill="#ff8a3d" /><path d="M-10 4Q0 17 10 4" stroke="#fff" strokeWidth="4" /></> },
  { x: 136, y: 20, art: <><path d="M-8-8V-25L8-36V-8Z" fill="#ff3d6e" /><rect x="-10" y="-10" width="20" height="14" fill="#ffd879" /><rect x="-13" y="4" width="26" height="32" rx="4" fill="#3d3568" /></> },
];

export const ShopScene = () => (
  <Scene>
    <path className={css.beam} d="M262 180L330-30 560-60 560 330 288 238Z" fill="#fff" fillOpacity=".13" stroke="none" />
    <path className={css.beam} style={vars({ "--i": 1 })} d="M268 192L420-30 560 20 560 230 286 226Z" fill="#fff" fillOpacity=".13" stroke="none" />
    <Star x={352} y={38} i={0} /><Star x={492} y={196} i={1} size={0.8} /><Star x={330} y={330} i={2} size={1.1} /><Star x={478} y={352} i={3} size={0.7} />
    {/* Mallar üfürənin ağzından çıxır */}
    <At x={262} y={214}>{goods.map((g, i) => <g key={i} className={css.fly} style={vars({ "--x": `${g.x}px`, "--y": `${g.y}px`, "--i": i })}>{g.art}</g>)}</At>

    <g className={css.recoil}>
      <Limb d="M98 316C50 340 34 390 40 540" w={20} fill="#8d95b8" />
      <path d="M98 316C50 340 34 390 40 540" stroke={ink} strokeOpacity=".35" strokeWidth="20" strokeDasharray="3 10" strokeLinecap="butt" />
      {/* uzaq qol */}
      <Limb d="M150 206Q186 218 204 246" w={24} fill="#eab389" />
      <Limb d="M148 204Q160 207 172 214" w={32} fill="#e23672" />
      {/* bədən */}
      <path d="M74 326H168L180 540H62Z" fill="#2f3a80" /><path d="M121 372V540" />
      <path d="M78 196C86 176 104 172 122 172S158 176 166 196L172 332Q122 344 68 332Z" fill="#ff4f87" />
      <path d="M150 336C158 290 158 250 152 214L166 196 172 332Q162 335 150 336Z" fill="#d9306a" stroke="none" />
      <path d="M100 232Q118 252 136 232" stroke="#fff" strokeWidth="5" /><path d="M108 219V223M128 219V223" stroke="#fff" strokeWidth="6" />
      {/* boyun, baş */}
      <path d="M106 150V176Q122 190 138 176V150Z" fill="#eab389" />
      <ellipse cx="86" cy="120" rx="9" ry="11" fill="#f8c9a0" />
      <path d="M90 104C90 78 158 76 162 108 166 140 150 162 128 162S88 140 90 104Z" fill="#f8c9a0" />
      <path d="M84 118C68 74 96 50 126 56 152 44 178 66 166 102 160 96 154 88 150 82 134 94 112 92 102 88 100 100 98 108 94 118Z" fill="#4a2c22" />
      <path d="M112 66Q130 60 146 70" stroke="#7a4b3a" />
      <path d="M118 106Q125 101 131 105M144 104Q150 100 156 105" />
      <g className={css.blink}><circle cx="126" cy="117" r="4.5" fill={ink} stroke="none" /><circle cx="149" cy="117" r="4.5" fill={ink} stroke="none" /></g>
      <path d="M139 118Q146 126 139 130" /><path d="M121 138Q138 158 152 136Z" fill="#fff" />
      <circle cx="112" cy="132" r="6" fill="#ff8f7a" fillOpacity=".55" stroke="none" />
      {/* üfürən */}
      <At x={96} y={318} r={-32}>
        <path d="M34 8V30Q34 40 44 40H56V8" fill="#5b628c" />
        <rect x="-4" y="-13" width="112" height="26" rx="8" fill="#c9d0e6" /><path d="M4-5H98" stroke="#fff" strokeWidth="4" />
        <rect x="104" y="-16" width="22" height="32" rx="5" fill="#ffb52e" />
        <path d="M126-12H150L196-38V38L150 12H126Z" fill="#5b628c" /><path d="M150-12V12" />
        <ellipse className={css.mouth} cx="196" cy="0" rx="11" ry="38" fill="#a7f3ff" />
      </At>
      {/* əllər */}
      <circle cx="206" cy="249" r="14" fill="#f8c9a0" /><path d="M200 258Q206 262 214 257" />
      <Limb d="M88 212Q46 268 72 294T126 300" w={26} fill="#f8c9a0" />
      <Limb d="M88 212Q72 232 66 250" w={34} fill="#ff4f87" />
      <circle cx="132" cy="297" r="15" fill="#f8c9a0" /><path d="M126 306Q133 311 141 305" />
    </g>
  </Scene>
);

/* 2. Restoranlar ----------------------------------------------------------- */

const Plate = ({ rx, ry, y = 0 }: { rx: number; ry: number; y?: number }) => (
  <g>
    <ellipse cy={y + 12} rx={rx * 1.02} ry={ry} fill="#4a0d17" fillOpacity=".25" stroke="none" />
    <ellipse cy={y + 5} rx={rx} ry={ry} fill="#ccd3e6" /><ellipse cy={y} rx={rx} ry={ry} fill="#fff" />
    <ellipse cy={y} rx={rx * 0.74} ry={ry * 0.72} stroke="#dde2f0" />
  </g>
);
const Glass = ({ x, y, wine, i }: { x: number; y: number; wine: string; i: number }) => (
  <At x={x} y={y}>
    <g className={css.hop} style={vars({ "--i": i })}>
      <ellipse cy="52" rx="24" ry="6" fill="#fff" fillOpacity=".8" /><path d="M0 8V50" strokeWidth="8" /><path d="M0 8V50" stroke="#fff" strokeWidth="3" />
      <path d="M-26-50H26C27-14 16 8 0 8S-27-14-26-50Z" fill="#fff" fillOpacity=".4" />
      <path d="M-25-24H25C21-4 13 4 0 4S-21-4-25-24Z" fill={wine} stroke="none" /><ellipse className={css.sip} cy="-24" rx="25" ry="5" fill={wine} strokeWidth="2" />
      <path d="M-17-40Q-18-26-14-16" stroke="#fff" strokeOpacity=".8" strokeWidth="4" />
    </g>
  </At>
);
const Nigiri = () => (
  <><rect x="-24" y="-6" width="48" height="21" rx="10" fill="#fff" /><path d="M-29 0C-27-19 27-21 29 0 21 8-21 8-29 0Z" fill="#ff8557" /><path d="M-14-11L-9 3M-1-14L4 4M12-12L16 3" stroke="#ffd2bd" /></>
);
const Maki = () => (
  <><path d="M-19 0V17A19 10 0 0 0 19 17V0" fill="#1f3a35" /><ellipse rx="19" ry="10" fill="#fff" /><ellipse rx="9" ry="4.5" fill="#ff8557" strokeWidth="2" /></>
);

export const FoodScene = () => (
  <Scene>
    <ellipse cx="262" cy="262" rx="286" ry="150" fill="#fff" fillOpacity=".12" stroke="none" />
    <ellipse cx="262" cy="262" rx="230" ry="118" stroke="#fff" strokeOpacity=".25" strokeDasharray="2 12" strokeWidth="4" />
    <Glass x={122} y={118} wine="#ffb52e" i={0} />
    <Glass x={404} y={118} wine="#a3123f" i={3} />

    {/* Milli mətbəx: buğlanan qab */}
    <At x={262} y={148}>
      {[-34, 0, 34].map((x, i) => <At key={x} x={x} y={-34}><path className={css.steam} style={vars({ "--i": i })} d="M0 0C-16-14 14-26 0-42S-10-66 2-78" stroke="#fff" strokeWidth="8" /></At>)}
      <g className={css.hop} style={vars({ "--i": 1 })}>
        <ellipse cy="88" rx="72" ry="13" fill="#4a0d17" fillOpacity=".25" stroke="none" />
        <path d="M-38 74H38L32 86H-32Z" fill="#ccd3e6" />
        <path d="M-98 0C-96 52-56 78-34 78H34C56 78 96 52 98 0Z" fill="#fff" />
        <path d="M-88 32L-70 48-54 34-36 54-18 38 0 58 18 38 36 54 54 34 70 48 88 32" stroke={brand} strokeWidth="6" />
        <ellipse rx="98" ry="26" fill="#eef1f9" /><ellipse cy="2" rx="86" ry="20" fill="#b5501f" />
        <circle cx="-50" cy="-3" r="17" fill="#f6c453" /><circle cx="50" cy="-2" r="18" fill="#7f3d20" /><circle cx="-22" cy="-12" r="20" fill="#8c4524" /><circle cx="18" cy="-13" r="19" fill="#f6c453" /><circle cx="0" cy="4" r="16" fill="#8c4524" /><circle cx="34" cy="8" r="12" fill="#f6c453" />
        <path d="M-29-18Q-22-24-14-20M43-8Q50-14 57-9" stroke="#fff" strokeOpacity=".5" />
        <path d="M-2-18C-24-20-26-38-20-42-6-42 0-32-2-18ZM-2-18C-4-38 8-48 16-46 20-32 14-22-2-18Z" fill="#53b545" />
      </g>
    </At>

    {/* Burger qat-qat qalxıb yerinə oturur */}
    <At x={104} y={252}>
      <g className={css.hop} style={vars({ "--i": 2 })}>
        <Plate rx={88} ry={25} y={34} />
        <path d="M-50 20H50Q52 39 38 39H-38Q-52 39-50 20Z" fill="#e79a43" />
        <g className={css.layer} style={vars({ "--up": "-5px" })}><rect x="-54" y="6" width="108" height="17" rx="8" fill="#6d3a24" /><path d="M-52 5H52L37 17 22 7 6 20-10 7-28 17Z" fill="#ffcb2e" /></g>
        <g className={css.layer} style={vars({ "--up": "-15px" })}><rect x="-48" y="-5" width="96" height="11" rx="5" fill="#ef4b3c" /><path d="M-55-6Q-46 6-37-5-28 6-18-5-9 6 0-5 9 6 18-5 28 6 37-5 46 6 55-6L46-14H-46Z" fill="#79ca49" /></g>
        <g className={css.layer} style={vars({ "--up": "-32px" })}><path d="M-52-12C-54-60 54-60 52-12Z" fill="#f2ac55" /><path d="M-38-26C-34-42-18-46-6-46" stroke="#ffd595" strokeWidth="5" /><path d="M-14-32L-10-33M6-38L10-37M24-28L28-26M-28-20L-25-22M4-22L8-22" stroke="#fff3cf" strokeWidth="5" /></g>
      </g>
    </At>

    {/* Pizzanın dilimi pendirlə uzanır */}
    <At x={420} y={262}>
      <g className={css.hop} style={vars({ "--i": 4 })}>
        <Plate rx={94} ry={36} />
        <ellipse cy="-6" rx="80" ry="29" fill="#e79a43" /><ellipse cy="-9" rx="69" ry="23" fill="#ffd257" />
        {[[-40, -10], [-16, -22], [22, -23], [46, -10], [-22, 2], [30, 3]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="11" ry="5.5" fill="#dc3f2c" />)}
        <path d="M-50-20Q-46-26-40-23M4-8Q10-14 16-9M-6 8Q0 4 5 8" stroke="#3f9a3a" strokeWidth="5" />
        <path d="M0-9L-26 13Q0 20 27 13Z" fill="#d88a37" />
        {[-14, 0, 14].map((x) => <At key={x} x={x} y={10}><path className={css.cheese} d="M0 0Q3-22 0-46" stroke="#ffe08a" strokeWidth="6" /></At>)}
        <g className={css.slice}><path d="M0-12L-29 12Q0 26 30 12Z" fill="#ffd257" /><path d="M-29 12Q0 26 30 12L30 19Q0 34-29 19Z" fill="#e79a43" /><ellipse cx="-3" cy="8" rx="11" ry="5.5" fill="#dc3f2c" /></g>
      </g>
    </At>

    {/* Suşi: çubuqlar birini götürür */}
    <At x={262} y={334}>
      <g className={css.hop} style={vars({ "--i": 3 })}>
        <Plate rx={116} ry={38} />
        <At x={-62} y={-10}><Nigiri /></At>
        <At x={56} y={-18}><Maki /></At><At x={80} y={-4}><Maki /></At><At x={38} y={0}><Maki /></At>
        <At x={-30} y={12}><Nigiri /></At>
        <path d="M2 14Q8 2 18 8 26 14 20 20H4Q-2 18 2 14Z" fill="#8ed081" />
        <At x={-6} y={-16}><g className={css.pinch}><Nigiri /><path d="M-16-6L92-92M8-10L108-80" strokeWidth="11" /><path d="M-16-6L92-92M8-10L108-80" stroke="#d99a5b" strokeWidth="5" /></g></At>
      </g>
    </At>
    <At x={104} y={362} r={16}><Limb d="M0-6V44" w={5} fill="#eef1f9" /><path d="M-11-44V-22Q-11-6 0-6T11-22V-44M0-44V-10" strokeWidth="10" /><path d="M-11-44V-22Q-11-6 0-6T11-22V-44M0-44V-10" stroke="#eef1f9" strokeWidth="4.5" /></At>
    <At x={422} y={360} r={-14}><Limb d="M0-4V44" w={5} fill="#eef1f9" /><ellipse cy="-24" rx="13" ry="20" fill="#eef1f9" /><path d="M-5-32Q-3-38 2-38" stroke="#fff" strokeWidth="4" /></At>
  </Scene>
);

/* 3. Orqanik və təbii -------------------------------------------------------- */

const produce: { x: number; y: number; r?: number; art: ReactNode }[] = [
  { x: 172, y: 262, r: -10, art: <><path d="M0 40C-46 0-54-52-40-86-14-66-2-30 0 40Z" fill="#3f9d3c" /><path d="M4 40C44 0 46-54 30-92 4-66-6-24 4 40Z" fill="#62c04e" /><path d="M0 40C-20-10-18-70 0-104 18-66 16-12 4 40Z" fill="#7ed464" /><path d="M1 30V-76M-24-40Q-14-16-4 8M26-44Q16-16 6 8" stroke="#2f7d2d" /></> },
  { x: 360, y: 258, r: 14, art: <><path d="M-6 40C-50 4-46-46-26-78-2-56 4-14-6 40Z" fill="#62c04e" /><path d="M0 40C34 8 48-40 32-84 2-62-10-20 0 40Z" fill="#3f9d3c" /><path d="M-22-46Q-14-16-6 14M24-48Q12-16 2 14" stroke="#2f7d2d" /></> },
  { x: 220, y: 236, r: -8, art: <><path d="M-4-60C-44-30-44 14-22 46L-8 40C-20 12-14-24 8-52Z" fill="#ffd23f" /><path d="M0-60C-16-24-16 14 2 44L18 38C6 12 4-24 12-54Z" fill="#ffdc5e" /><path d="M6-58C14-28 22 8 40 30L50 20C36 0 24-28 18-56Z" fill="#ffd23f" /><path d="M-6-62L4-76 14-72 18-56Q6-50-6-62Z" fill="#8a6a2a" /></> },
  { x: 302, y: 232, art: <><path d="M-10 44V6H12V44Z" fill="#b9dc8c" /><circle cx="-26" cy="0" r="19" fill="#46a43f" /><circle cx="28" cy="0" r="19" fill="#46a43f" /><circle cx="-13" cy="-23" r="20" fill="#57b84d" /><circle cx="16" cy="-24" r="20" fill="#57b84d" /><circle cx="1" cy="-3" r="20" fill="#4fae46" /><path d="M-20-30Q-14-36-7-33M10-32Q17-37 23-32M-7-8Q0-14 7-9" stroke="#a5e08c" /></> },
  { x: 262, y: 230, r: 4, art: <><path d="M-4-34C-20-46-18-62-12-70-2-64 0-50-2-36M0-36C-2-56 6-70 14-74 18-60 12-46 4-34M3-34C12-46 24-50 30-48 28-38 16-30 6-30" fill="#5cbd4a" /><path d="M-19-28C-15-38 17-38 21-28L8 50H-6Z" fill="#ff8a2b" /><path d="M-15-14H-2M16-4H4M-11 8H0" stroke="#c95d10" /></> },
  { x: 166, y: 256, art: <><circle r="31" fill="#8fd14f" /><path d="M0-27Q0-42 8-46" strokeWidth="4" /><path d="M6-38Q22-50 32-38 20-28 6-38Z" fill="#46a43f" /><path d="M-19-8Q-16-20-6-22" stroke="#e2ffc0" strokeWidth="5" /></> },
  { x: 352, y: 256, art: <><circle r="30" fill="#ff5a45" /><path d="M0-24L-14-32M0-24L-7-38M0-24L6-38M0-24L15-32M0-24V-40" stroke="#2f7d2d" strokeWidth="5" /><path d="M-18-6Q-16-16-8-19" stroke="#ffc2b4" strokeWidth="5" /></> },
  { x: 232, y: 262, art: <><path d="M0-46C20-46 34-14 34 8 34 30 18 40 0 40S-34 30-34 8C-34-14-20-46 0-46Z" fill="#33682f" /><path d="M0-37C15-37 26-12 26 8 26 24 14 32 0 32S-26 24-26 8C-26-12-15-37 0-37Z" fill="#dff08f" strokeWidth="2" /><circle cy="8" r="14" fill="#9a5a2e" /><path d="M-6 3Q-3-1 2-1" stroke="#d99a66" /></> },
  { x: 298, y: 264, art: <><circle r="28" fill="#ff4257" /><path d="M0-24Q-2-36-8-40" strokeWidth="4" /><path d="M0-30Q14-42 24-32 14-22 0-30Z" fill="#46a43f" /><path d="M-17-8Q-14-17-6-19" stroke="#ffc0c6" strokeWidth="5" /></> },
];

export const FarmScene = () => (
  <Scene>
    <At x={262} y={236}><g className={css.rays}>{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 0L-34-420H34Z" fill="#fff" fillOpacity=".07" stroke="none" />)}</g><circle r="172" fill="#fff" fillOpacity=".1" stroke="none" /></At>
    <At x={262} y={392}><Shadow rx={250} /></At>
    {/* yeşiyin arxası */}
    <path d="M130 246H394L384 292H140Z" fill="#7a4a26" />
    {produce.map((p, i) => <At key={i} x={p.x} y={p.y}><g className={css.jump} style={vars({ "--i": i })}><g transform={p.r ? `rotate(${p.r})` : undefined}><g className={css.sway} style={vars({ "--i": i })}>{p.art}</g></g></g></At>)}
    {/* yeşiyin önü */}
    {[270, 311, 352].map((y, i) => <g key={y}><rect x="126" y={y} width="272" height="38" rx="4" fill={i === 1 ? "#d99a5b" : "#e3a768"} /><path d={`M${162 + i * 22} ${y + 13}H${232 + i * 16}M${276 + i * 14} ${y + 25}H${344 + i * 6}`} stroke="#b37539" /></g>)}
    <rect x="118" y="262" width="26" height="134" rx="4" fill="#c98546" /><rect x="380" y="262" width="26" height="134" rx="4" fill="#c98546" />
    <path d="M131 288V289M131 330V331M131 371V372M393 288V289M393 330V331M393 371V372" strokeWidth="6" />
    <At x={262} y={331}><path d="M-46-17H46Q54-17 54-9V9Q54 17 46 17H-46Q-54 17-54 9V-9Q-54-17-46-17Z" fill="#fff" /><path d="M-36 6C-38-8-26-12-14-10-12 4-22 10-36 6ZM-36 8L-22-3" fill="#62c04e" /><path d="M0-4H38M0 6H26" stroke="#3f9d3c" strokeWidth="4" /></At>

    <At x={66} y={350}>
      <g className={css.jump} style={vars({ "--i": 2 })}><path d="M-14-60C8-62 26-26 26 4 26 28 10 40-10 40S-46 28-46 4C-46-24-34-58-14-60Z" fill="#3a7a35" /><path d="M-34-4Q-32-28-20-42" stroke="#8fd07a" strokeWidth="5" /></g>
      <At x={42} y={12} r={14}><g className={css.jump} style={vars({ "--i": 4 })}><path d="M0-42C17-42 30-14 30 6 30 24 16 32 0 32S-30 24-30 6C-30-14-17-42 0-42Z" fill="#33682f" /><path d="M0-34C13-34 23-12 23 6 23 19 12 25 0 25S-23 19-23 6C-23-12-13-34 0-34Z" fill="#dff08f" strokeWidth="2" /><circle cy="6" r="12" fill="#9a5a2e" /><path d="M-5 2Q-3-2 2-2" stroke="#d99a66" /></g></At>
    </At>
    <At x={476} y={318}>
      <g className={css.jump} style={vars({ "--i": 6 })}><path d="M-25 66V-8C-25-30-13-34-13-50V-68H13V-50C13-34 25-30 25-8V66Q25 74 17 74H-17Q-25 74-25 66Z" fill="#f4fbff" /><rect x="-16" y="-82" width="32" height="16" rx="5" fill="#4aa8ff" /><rect x="-25" y="6" width="50" height="34" fill="#4aa8ff" /><path d="M-12 23Q-6 15 0 23T12 23" stroke="#fff" strokeWidth="4" /><path d="M-15-6Q-14-18-8-26" stroke="#c6e2f3" strokeWidth="5" /></g>
    </At>
    <At x={424} y={352}>
      <g className={css.jump} style={vars({ "--i": 5 })}><path d="M-32-28H32Q38-28 38-20V32Q38 42 28 42H-28Q-38 42-38 32V-20Q-38-28-32-28Z" fill="#ffab1f" /><path d="M-27-16V26" stroke="#ffe19a" strokeWidth="6" /><rect x="-20" y="-10" width="46" height="34" rx="6" fill="#fff8e6" /><path d="M3-5L13 1V12L3 18-7 12V1Z" fill="#ffc53d" strokeWidth="2.5" /><path d="M-36-46H36L42-26H-42Z" fill="#e8474f" /><path d="M-20-46L-22-26M0-46V-26M20-46L22-26" stroke="#fff" /></g>
    </At>
    {/* arı balın başına dolanır */}
    <At x={420} y={206}><g className={css.beeX}><g className={css.beeY}>
      <g className={css.wing}><ellipse cx="-4" cy="-17" rx="9" ry="15" transform="rotate(-24 -4 -10)" fill="#fff" fillOpacity=".85" /><ellipse cx="8" cy="-17" rx="9" ry="15" transform="rotate(18 8 -10)" fill="#fff" fillOpacity=".85" /></g>
      <ellipse rx="21" ry="14" fill="#ffcf33" /><path d="M-6-13V13M5-13V13" strokeWidth="6" /><circle cx="-14" cy="-3" r="2.5" fill={ink} stroke="none" /><path d="M-18-10Q-24-18-28-16M21 0L28 1" />
    </g></g></At>
    {[[116, 0], [214, 2], [330, 1], [470, 3]].map(([x, i]) => <At key={x} x={x} y={-30}><g className={css.leaf} style={vars({ "--i": i })}><path d="M-14 0Q0-14 16 0 0 14-14 0ZM-14 0H6" fill="#b5ec84" strokeWidth="2.5" /></g></At>)}
  </Scene>
);

/* 4. Çatdırılma -------------------------------------------------------------- */

const Wheel = ({ x }: { x: number }) => (
  <At x={x} y={352}><g data-axle>
    <circle r="37" fill="#2b2647" /><circle r="23" fill="#e8ecf7" />
    <g className={css.spin} data-wheel><path d="M0-22V22M-19-11L19 11M-19 11L19-11" stroke="#8d95b8" /></g><circle r="7" fill="#fff" />
  </g></At>
);
/** Evlər 520 vahiddən bir təkrarlanır, ona görə dövrə tikişsizdir */
export const houses = "M0 392V290H56V252H112V392M112 392V310H168V230L204 204 240 230V392M240 392V276H306V392M306 392V322H352V246H420V392M420 392V300H470V270H520V392";

const Scooter = () => (
  <>
    <Wheel x={150} /><Wheel x={354} />
    <g className={css.bob}>
      {/* çanta */}
      <path d="M96 246H168V258H96Z" fill="#5b628c" />
      <g className={css.box}><rect x="52" y="136" width="118" height="112" rx="13" fill={brand} /><path d="M146 138H157Q170 138 170 150V234Q170 247 157 247H146Z" fill="#8f0a3c" stroke="none" /><path d="M54 164H168" /><rect x="96" y="156" width="30" height="16" rx="4" fill="#ffd23f" />
        <text x="100" y="217" textAnchor="middle" fill="#fff" stroke="none" fontSize="31" fontWeight="800" letterSpacing="-1">OZİO</text></g>
      {/* skuter */}
      <Limb d="M326 232L354 350" w={11} fill="#c9d0e6" />
      <path d="M212 326H306L318 306 330 340Q324 356 306 356H206Z" fill="#d9306a" />
      <path d="M92 320C86 278 116 254 168 254H236C244 272 238 302 226 326 214 348 206 354 194 354 194 326 174 308 150 308S108 324 106 346C96 342 93 332 92 320Z" fill="#ff4f87" />
      <path d="M112 282Q130 268 160 268" stroke="#ffb3cd" strokeWidth="6" /><path d="M208 278L196 316" stroke="#d9306a" strokeWidth="5" />
      <ellipse cx="96" cy="296" rx="7" ry="12" fill="#ffd23f" />
      <path d="M128 242H228Q242 244 236 260H118Q112 246 128 242Z" fill="#2b2647" />
      <path d="M298 338C306 296 302 250 310 216 324 204 342 210 344 226 350 268 344 312 328 350Z" fill="#ff4f87" /><path d="M322 226C328 262 324 300 316 326" stroke="#ffb3cd" strokeWidth="6" />
      <path d="M306 344C308 314 340 302 368 312 390 320 398 336 398 350H384C378 330 344 324 324 350Z" fill="#ff4f87" />
      <Limb d="M326 216L312 180" w={8} fill="#c9d0e6" /><Limb d="M318 180L296 186" w={9} fill="#2b2647" />
      <path d="M318 174L330 150" /><ellipse cx="334" cy="144" rx="9" ry="12" fill="#e8ecf7" />
      <path d="M336 212Q360 210 360 228T336 244Z" fill="#ffe27a" />
      {/* kuryer */}
      <g className={css.rider}>
        <Limb d="M194 236Q258 220 266 252L262 318" w={30} fill="#2f3a80" />
        <path d="M244 318H280Q300 322 302 338H244Z" fill="#fff" /><path d="M244 338H302" strokeWidth="6" />
        <path d="M168 248C160 206 174 170 204 160 230 154 246 172 242 196L230 248Q198 260 168 248Z" fill="#ffc42e" /><path d="M176 226Q204 236 234 226" stroke="#fff" strokeWidth="7" />
        <path d="M210 150H238V170Q222 178 210 166Z" fill="#eab389" />
        <path d="M206 116H262C270 130 266 156 240 160 218 160 206 144 206 116Z" fill="#f8c9a0" />
        <path d="M262 124Q272 132 262 136" fill="#f8c9a0" /><g className={css.blink}><circle cx="251" cy="125" r="4" fill={ink} stroke="none" /></g><path d="M242 143Q252 148 257 140" /><path d="M245 114Q251 110 256 113" />
        <path d="M194 122C188 78 222 62 246 70 270 76 276 98 274 112L236 114C230 124 232 140 224 148 206 150 196 140 194 122Z" fill="#fff" /><path d="M212 80C226 68 250 70 262 84L270 98 206 100Z" fill="#ff4f87" stroke="none" /><path d="M236 114L284 110 288 118 240 122Z" fill="#2b2647" />
        <path d="M226 148Q232 160 244 160" strokeWidth="4" />
        <Limb d="M212 190Q232 228 262 214L300 188" w={22} fill="#ffc42e" /><path d="M216 196Q234 226 260 214" stroke="#e09a10" strokeWidth="4" />
        <circle cx="303" cy="186" r="13" fill="#2b2647" />
      </g>
    </g>
  </>
);

/** Gözləmə oyunu üçün: kuryer tək */
export const Rider = ({ className }: { className: string }) => <svg className={className} viewBox="48 58 356 334" aria-hidden="true"><Ink><Scooter /></Ink></svg>;

export const RideScene = () => (
  <Scene>
    <g className={css.city} fill="#fff" fillOpacity=".16" stroke="none">{[-1, 0, 1, 2].map((k) => <path key={k} transform={`translate(${k * 520} 0)`} d={houses} />)}</g>
    {[[-6, 262, 0], [300, 28, 1], [500, 262, 2]].map(([x, y, i]) => <At key={i} x={x} y={y}><path className={css.cloud} style={vars({ "--i": i })} d="M-44 16Q-58 14-54 0-48-12-34-8-28-28-6-24 10-32 22-14 42-18 46 0 48 16 34 16Z" fill="#fff" fillOpacity=".55" stroke="none" /></At>)}
    <path d="M-700 392H1300V620H-700Z" fill="#0b2f66" fillOpacity=".38" stroke="none" />
    <g className={css.road}><path d="M-700 410H2900" stroke="#fff" strokeOpacity=".75" strokeWidth="6" strokeDasharray="44 36" /></g>

    {/* xəritə: marşrut çəkilir, nişan düşür */}
    <At x={424} y={126} r={5}>
      <rect x="-84" y="-96" width="168" height="196" rx="20" fill="#0b2f66" fillOpacity=".25" stroke="none" transform="translate(6 9)" />
      <rect x="-84" y="-96" width="168" height="196" rx="20" fill="#f3f8ff" />
      <path d="M-82-40H82M-82 22H82M-34-94V98M34-94V98M-82 78L82-78" stroke="#cddcf2" strokeWidth="9" strokeLinecap="butt" />
      <rect x="-70" y="-84" width="26" height="32" rx="5" fill="#c4ecc4" stroke="none" /><rect x="44" y="34" width="28" height="36" rx="5" fill="#c4ecc4" stroke="none" />
      {/* xətt dörd düz hissədən uzanır */}
      {[[-58, 78, "M0 0V-56", css.leg1], [-58, 22, "M0 0H24", css.leg2], [-34, 22, "M0 0V-62", css.leg3], [-34, -40, "M0 0H68", css.leg4]].map(([x, y, d, leg]) => <At key={d} x={+x} y={+y}><path className={`${css.leg} ${leg}`} d={`${d}`} stroke={brand} strokeWidth="8" /></At>)}
      <circle cx="-58" cy="78" r="8" fill="#fff" />
      <At x={34} y={-40}><ellipse className={css.pulse} rx="24" ry="12" stroke={brand} strokeWidth="5" /><g className={css.pin}><path d="M0 0C-8-14-24-24-24-42A24 24 0 0 1 24-42C24-24 8-14 0 0Z" fill="#ff3d7f" /><circle cy="-42" r="9" fill="#fff" /></g></At>
    </At>

    {[[268, 0], [300, 2], [334, 1]].map(([y, i]) => <At key={y} x={30} y={y}><path className={css.gust} style={vars({ "--i": i })} d="M-60 0H20" stroke="#fff" strokeWidth="6" /></At>)}
    {[0, 1, 2].map((i) => <At key={i} x={70} y={362}><circle className={css.puff} style={vars({ "--i": i })} r="13" fill="#fff" fillOpacity=".8" stroke="none" /></At>)}
    <At x={250} y={394}><Shadow rx={160} /></At>

    <At x={150} y={352}><g className={css.wheelie}><g transform="translate(-150 -352)">
      <Scooter />
    </g></g></At>
  </Scene>
);
