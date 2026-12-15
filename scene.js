/* ============================================================
   PINTURA DE VANCOUVER - compartilhada por todas as paginas.
   Edite aqui; toda pagina com <div id="scene-slot"> recebe.
   ============================================================ */
const SCENE_HTML = `
<!-- filtros "pintura" compartilhados por todos os SVGs -->
<svg width="0" height="0" style="position:absolute">
  <defs>
    <filter id="paint" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="3" seed="7" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="14" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <filter id="paint-soft" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="3" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="26" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.05 0"/>
    </filter>
    <filter id="brush" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.004 0.22" numOctaves="4" seed="11" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.62  0 0 0 0 0.68  0 0 0 0.07 0"/>
    </filter>
  </defs>
</svg>

<!-- ── pintura: montanhas nevadas de Vancouver ── -->
<div class="scene" id="scene">

  <!-- ceu: nuvens, sol, lua, estrelas -->
  <div class="layer" data-depth="4">
    <svg viewBox="0 0 1440 480" preserveAspectRatio="none">
      <g filter="url(#paint-soft)">
        <ellipse class="cloud" cx="260" cy="80" rx="130" ry="26"/>
        <ellipse class="cloud" cx="330" cy="100" rx="100" ry="20"/>
        <ellipse class="cloud" cx="820" cy="60" rx="150" ry="24"/>
        <ellipse class="cloud" cx="1180" cy="105" rx="110" ry="20"/>
        <ellipse class="cloud" cx="600" cy="120" rx="80" ry="14"/>
      </g>
      <!-- sol baixo (entardecer) -->
      <circle class="sun-halo" cx="500" cy="252" r="52"/>
      <circle class="sun" cx="500" cy="252" r="30"/>
      <!-- redemoinhos de pincel no ceu (estilo van gogh) -->
      <g class="swirls" filter="url(#paint-soft)" fill="none" stroke-linecap="round">
        <path d="M1022 62 a68 40 0 0 1 136 8"   stroke-width="7" opacity=".9"/>
        <path d="M1038 88 a42 26 0 0 0 84 -4"   stroke-width="5" opacity=".7"/>
        <path d="M1056 46 a34 24 0 0 1 58 -18"  stroke-width="5" opacity=".6"/>
        <path d="M420 52 a58 34 0 0 1 116 10"   stroke-width="6" opacity=".8"/>
        <path d="M436 76 a34 20 0 0 0 68 -6"    stroke-width="4.5" opacity=".6"/>
        <path d="M120 160 Q420 108 760 146 T1420 130" stroke-width="6" opacity=".55"/>
        <path d="M60 190 Q480 150 900 182 T1400 168"   stroke-width="4.5" opacity=".4"/>
      </g>
      <!-- lua + estrelas (noite) -->
      <circle class="moon" cx="1090" cy="70" r="22"/>
      <circle class="moon-halo" cx="1090" cy="70" r="34"/>
      <g class="stars">
        <circle cx="150" cy="50" r="1.2"/><circle cx="300" cy="30" r="1"/>
        <circle cx="480" cy="70" r="1.3"/><circle cx="700" cy="40" r="1"/>
        <circle cx="880" cy="60" r="1.2"/><circle cx="1180" cy="40" r="1"/>
        <circle cx="90" cy="110" r="1"/><circle cx="580" cy="20" r="1.1"/>
        <circle cx="990" cy="30" r="1"/><circle cx="380" cy="90" r="1"/>
        <circle cx="1330" cy="80" r="1.2"/><circle cx="1260" cy="140" r="1"/>
      </g>
    </svg>
  </div>

  <!-- macico nevado -->
  <div class="layer" data-depth="8">
    <svg viewBox="0 0 1440 480" preserveAspectRatio="none">
      <g filter="url(#paint)">
        <path class="peak" d="M-40 330 L100 250 L190 280 L290 170 L360 210 L470 90 L560 150 L640 60 L720 140 L820 90 L920 180 L1020 140 L1120 200 L1240 160 L1340 220 L1480 190 L1480 335 L1300 340 L1100 330 L900 342 L700 330 L500 340 L300 332 L120 340 L-40 332 Z"/>
        <!-- faces de sombra -->
        <path class="peak-sh" d="M640 60 L720 140 L680 190 L652 120 Z"/>
        <path class="peak-sh" d="M470 90 L530 170 L496 200 L478 140 Z"/>
        <path class="peak-sh" d="M820 90 L880 160 L848 195 L830 140 Z"/>
        <path class="peak-sh" d="M290 170 L340 230 L314 252 L300 210 Z"/>
        <!-- neve nos picos -->
        <path class="snow" d="M598 118 L640 58 L684 122 L664 108 L650 138 L636 104 L620 130 Z"/>
        <path class="snow-sh" d="M640 58 L684 122 L664 108 L652 132 Z"/>
        <path class="snow" d="M428 142 L470 88 L514 144 L496 134 L480 162 L466 130 L448 154 Z"/>
        <path class="snow-sh" d="M470 88 L514 144 L496 134 L480 158 Z"/>
        <path class="snow" d="M782 148 L820 88 L860 150 L843 138 L828 166 L814 136 L798 154 Z"/>
        <path class="snow" d="M252 210 L290 168 L330 212 L312 202 L298 226 L286 200 L270 220 Z"/>
        <path class="snow" d="M988 180 L1020 138 L1054 182 L1038 172 L1026 194 L1014 170 L1000 186 Z"/>
        <path class="snow" d="M1214 194 L1240 158 L1268 196 L1252 188 L1242 206 L1230 188 Z"/>
        <!-- veios de neve descendo -->
        <path class="snow-sh" d="M626 150 L640 138 L628 210 Z" opacity=".7"/>
        <path class="snow-sh" d="M458 170 L470 156 L460 230 Z" opacity=".7"/>
        <path class="snow-sh" d="M812 175 L824 160 L812 235 Z" opacity=".7"/>
      </g>
    </svg>
  </div>

  <!-- cristas de floresta + escaladores -->
  <div class="layer" data-depth="15">
    <svg viewBox="0 0 1440 480" preserveAspectRatio="none">
      <g filter="url(#paint)">
        <path class="forest-f" d="M-40 350 L140 300 L300 338 L460 308 L660 344 L860 306 L1060 342 L1260 312 L1480 344 L1480 358 L1300 364 L1080 356 L880 366 L660 356 L440 364 L220 356 L-40 360 Z"/>
        <path class="forest-n" d="M-40 375 L120 340 L160 350 L230 335 L330 365 L430 340 L520 368 L640 342 L760 372 L880 345 L980 370 L1120 342 L1200 360 L1280 340 L1380 368 L1480 350 L1480 480 L-40 480 Z"/>
      </g>
      <!-- escaladores subindo a crista -->
      <g>
        <g class="climber">
          <circle r="2.6"/><circle class="peak-sh" cy="-4.5" r="1.4"/>
          <animateMotion dur="90s" repeatCount="indefinite"
            path="M1240 342 L1270 328 L1310 334 L1350 322 L1400 330"/>
        </g>
        <g class="climber">
          <circle r="2.6"/><circle class="peak-sh" cy="-4.5" r="1.4"/>
          <animateMotion dur="90s" begin="-30s" repeatCount="indefinite"
            path="M1240 342 L1270 328 L1310 334 L1350 322 L1400 330"/>
        </g>
        <g class="climber">
          <circle r="2.6"/><circle class="peak-sh" cy="-4.5" r="1.4"/>
          <animateMotion dur="90s" begin="-60s" repeatCount="indefinite"
            path="M1240 342 L1270 328 L1310 334 L1350 322 L1400 330"/>
        </g>
      </g>
    </svg>
  </div>

  <!-- lago + reflexos + trapiche + seabus -->
  <div class="layer" data-depth="24">
    <svg viewBox="0 0 1440 480" preserveAspectRatio="none">
      <rect class="water-l" x="-40" y="352" width="1560" height="128"/>
      <!-- caminho do sol na agua (entardecer) -->
      <g class="sunpath">
        <line x1="450" y1="378" x2="550" y2="378"/>
        <line x1="465" y1="392" x2="535" y2="392"/>
        <line x1="455" y1="408" x2="545" y2="408"/>
        <line x1="470" y1="428" x2="530" y2="428"/>
        <line x1="478" y1="450" x2="522" y2="450"/>
      </g>
      <!-- caminho da lua na agua (noite) -->
      <g class="moonpath">
        <line x1="1050" y1="380" x2="1130" y2="380"/>
        <line x1="1060" y1="395" x2="1120" y2="395"/>
        <line x1="1055" y1="412" x2="1125" y2="412"/>
        <line x1="1065" y1="432" x2="1115" y2="432"/>
        <line x1="1070" y1="452" x2="1110" y2="452"/>
      </g>
      <!-- ondulacoes da chuva -->
      <g class="ripples">
        <ellipse class="rip" cx="380" cy="420" rx="4" ry="1.6"/>
        <ellipse class="rip" cx="700" cy="400" rx="4" ry="1.6" style="animation-delay:-1.1s"/>
        <ellipse class="rip" cx="950" cy="430" rx="4" ry="1.6" style="animation-delay:-2.2s"/>
        <ellipse class="rip" cx="240" cy="445" rx="4" ry="1.6" style="animation-delay:-.6s"/>
        <ellipse class="rip" cx="1150" cy="415" rx="4" ry="1.6" style="animation-delay:-1.7s"/>
      </g>
      <!-- brilhos na agua -->
      <g class="shimmer">
        <line x1="180" y1="395" x2="330" y2="395"/>
        <line x1="520" y1="415" x2="640" y2="415"/>
        <line x1="760" y1="400" x2="905" y2="400"/>
        <line x1="960" y1="440" x2="1120" y2="440"/>
        <line x1="60"  y1="430" x2="170" y2="430"/>
        <line x1="1200" y1="410" x2="1330" y2="410"/>
      </g>
      <!-- seabus: casco azul, faixa amarela, cabine branca com janelas -->
      <g class="seabus">
        <rect class="bmast" x="30" y="384" width="1.5" height="9"/>
        <rect class="bmast" x="25" y="383" width="11" height="1.8" rx=".9"/>
        <rect class="bcab" x="8" y="391" width="46" height="3"/>
        <rect class="bcab" x="10" y="394" width="42" height="6" rx="1.5"/>
        <g class="bwin">
          <rect x="13"   y="395.5" width="4" height="3.4" rx=".6"/>
          <rect x="19.5" y="395.5" width="4" height="3.4" rx=".6"/>
          <rect x="26"   y="395.5" width="4" height="3.4" rx=".6"/>
          <rect x="32.5" y="395.5" width="4" height="3.4" rx=".6"/>
          <rect x="39"   y="395.5" width="4" height="3.4" rx=".6"/>
          <rect x="45.5" y="395.5" width="4" height="3.4" rx=".6"/>
        </g>
        <rect class="bband" x="6" y="400" width="50" height="2.6"/>
        <path class="bhull" d="M4 402.5 L9 413 L53 413 L58 402.5 Z"/>
        <line class="refl" x1="-34" y1="410" x2="-6" y2="410" opacity=".5"/>
        <line class="refl" x1="-24" y1="414" x2="-6" y2="414" opacity=".35"/>
      </g>
      <!-- trapiche com telhado verde -->
      <g filter="url(#paint)">
        <rect class="dock-w" x="140" y="368" width="70" height="8"/>
        <rect class="dock-w" x="148" y="376" width="5" height="18"/>
        <rect class="dock-w" x="198" y="376" width="5" height="18"/>
        <rect class="dock-w" x="152" y="342" width="46" height="28"/>
        <path class="dock-r" d="M146 344 L175 326 L204 344 Z"/>
        <rect class="win" x="168" y="350" width="10" height="9"/>
      </g>
      <!-- canto inferior: rochas e pinheiros -->
      <g filter="url(#paint)">
        <path class="forest-n" d="M1180 480 L1230 430 L1310 445 L1390 425 L1480 440 L1480 480 Z"/>
        <path class="forest-n" d="M1280 430 L1296 396 L1312 430 Z"/>
        <path class="forest-n" d="M1320 438 L1340 396 L1360 438 Z"/>
        <path class="forest-n" d="M1250 445 L1264 418 L1278 445 Z"/>
        <path class="forest-n" d="M-40 480 L40 445 L120 458 L160 448 L160 480 Z"/>
        <path class="forest-n" d="M60 452 L74 420 L88 452 Z"/>
        <path class="forest-n" d="M20 458 L34 428 L48 458 Z"/>
      </g>
      <!-- pinceladas direcionais + textura de tela por cima de tudo -->
      <rect width="1440" height="480" filter="url(#brush)"/>
      <rect width="1440" height="480" filter="url(#grain)"/>
    </svg>
  </div>

  <!-- hidroaviao -->
  <div class="plane">
    <svg width="42" height="16" viewBox="0 0 42 16">
      <rect class="plane-part" x="8" y="6" width="24" height="4" rx="2"/>
      <path class="plane-part" d="M32 6 L40 2 L40 8 L32 9 Z"/>
      <rect class="plane-part" x="16" y="0" width="12" height="3" rx="1.5"/>
      <rect class="plane-part" x="14" y="11" width="16" height="2" rx="1"/>
      <rect class="plane-part" x="16" y="10" width="2" height="2"/>
      <rect class="plane-part" x="26" y="10" width="2" height="2"/>
    </svg>
  </div>

  <canvas id="night"></canvas>
  <canvas id="snow"></canvas>

  <div class="click-hint" id="click-hint">✦ <span data-i18n="clickHint"></span></div>

  <div class="scene-caption">
    <span data-i18n="caption"></span>
    <span id="van-time"></span>
  </div>
</div>
`;
