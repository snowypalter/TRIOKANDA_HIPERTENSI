import React from 'react';

interface CharacterIllustrationProps {
  className?: string;
  title?: string;
}

/**
 * Smiling friendly teal AI assistant mascot avatar for chat header, bubbles, and loading indicator
 */
export const ChatbotMascotAvatar: React.FC<{ size?: number; className?: string }> = ({
  size = 36,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="48" height="48" rx="14" fill="#EAF5F0" />
    {/* Antenna */}
    <path d="M24 7V12" stroke="#2A7B76" strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="24" cy="6.5" r="2.5" fill="#2A7B76" />
    {/* Ear nodes */}
    <rect x="7" y="20" width="4" height="10" rx="2" fill="#2A7B76" />
    <rect x="37" y="20" width="4" height="10" rx="2" fill="#2A7B76" />
    {/* Head */}
    <rect x="10" y="12" width="28" height="24" rx="10" fill="#FFFFFF" stroke="#2A7B76" strokeWidth="2.2" />
    {/* Screen Face */}
    <rect x="13.5" y="16" width="21" height="14" rx="6" fill="#1B4D4A" />
    {/* Happy Eyes */}
    <path d="M18 22C18.6 20.6 20.4 20.6 21 22" stroke="#DCECE5" strokeWidth="2.1" strokeLinecap="round" />
    <path d="M27 22C27.6 20.6 29.4 20.6 30 22" stroke="#DCECE5" strokeWidth="2.1" strokeLinecap="round" />
    {/* Gentle Smile */}
    <path d="M21.5 25.5C22.8 27 25.2 27 26.5 25.5" stroke="#7AD3C7" strokeWidth="2" strokeLinecap="round" />
    {/* Medical Cross Badge */}
    <circle cx="24" cy="39.5" r="5.5" fill="#2A7B76" />
    <path d="M24 36.8V42.2M21.3 39.5H26.7" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

/**
 * Hero Editorial Composition:
 * Multi-generational Indonesian adults (young adult man & woman, middle-aged patient with cuff,
 * older woman & older man) paired with anatomical heart card, 120/80 mmHg reference monitor,
 * and friendly AI mascot — built as crisp bespoke SVG + vector shapes.
 */
export const HeroEditorialIllustration: React.FC<CharacterIllustrationProps> = ({
  className = 'w-full h-auto',
  title = 'Ilustrasi edukasi hipertensi lintas usia bersama jantung sehat, tensimeter referensi 120/80 mmHg, dan asisten AI TensiCare',
}) => (
  <svg
    viewBox="0 0 640 460"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label={title}
  >
    <defs>
      <linearGradient id="tcHeroMintBg" x1="40" y1="20" x2="600" y2="430" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#EAF5F0" />
        <stop offset="100%" stopColor="#DCECE5" />
      </linearGradient>
      <linearGradient id="tcHeartGrad" x1="418" y1="54" x2="474" y2="148" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E66C61" />
        <stop offset="100%" stopColor="#C94B43" />
      </linearGradient>
    </defs>

    {/* Organic curved soft-mint stage */}
    <rect x="20" y="18" width="600" height="414" rx="40" fill="url(#tcHeroMintBg)" />
    <circle cx="115" cy="96" r="56" fill="#FFFFFF" fillOpacity="0.48" />
    <circle cx="536" cy="118" r="68" fill="#FFFFFF" fillOpacity="0.4" />

    {/* Subtle medical plus & leaf motifs */}
    <path d="M62 66V80M55 73H69" stroke="#2A7B76" strokeOpacity="0.35" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M352 46V58M346 52H358" stroke="#2A7B76" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
    <path d="M578 52C564 56 558 69 560 82C573 80 584 68 578 52Z" fill="#2A7B76" fillOpacity="0.18" />

    {/* Translucent Anatomical Heart Card (Top Right) */}
    <g>
      <rect x="382" y="34" width="128" height="128" rx="24" fill="#FFFFFF" fillOpacity="0.72" stroke="#FFFFFF" strokeWidth="2" />
      {/* Aorta & Superior Vena Cava */}
      <path d="M446 66C446 52 462 48 468 56C472 62 469 72 462 76" stroke="#D95E54" strokeWidth="10" strokeLinecap="round" />
      <path d="M432 54V74" stroke="#538EA6" strokeWidth="8.5" strokeLinecap="round" />
      <path d="M452 72H472" stroke="#5E9FB7" strokeWidth="7.5" strokeLinecap="round" />
      {/* Heart myocardium */}
      <path
        d="M446 140C424 134 410 113 413 92C416 74 431 66 446 72C462 68 476 78 477 96C478 118 464 135 446 140Z"
        fill="url(#tcHeartGrad)"
      />
      {/* Coronary vessel hints */}
      <path d="M446 80C445 96 441 112 433 128" stroke="#FCE5E2" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M444 96C453 102 459 111 462 121" stroke="#FCE5E2" strokeWidth="1.8" strokeLinecap="round" />
    </g>

    {/* Educational Bubble next to Heart */}
    <g>
      <rect x="468" y="88" width="144" height="48" rx="16" fill="#FFFFFF" stroke="#DCECE5" strokeWidth="1.5" />
      <circle cx="487" cy="112" r="10" fill="#FDECEF" />
      <path
        d="M487 117C487 117 482 113.5 482 110C482 108.3 483.4 107 485 107C486 107 486.7 107.5 487 108.3C487.3 107.5 488 107 489 107C490.6 107 492 108.3 492 110C492 113.5 487 117 487 117Z"
        fill="#D95E54"
      />
      <text x="504" y="108" fill="#1B4D4A" fontSize="9.5" fontWeight="700" fontFamily="DM Sans, sans-serif">
        Jaga tekanan darah,
      </text>
      <text x="504" y="121" fill="#2A7B76" fontSize="9.5" fontWeight="700" fontFamily="DM Sans, sans-serif">
        rawat jantungmu!
      </text>
    </g>

    {/* Compact Digital Blood Pressure Reference Monitor (Right) */}
    <g>
      <rect x="506" y="156" width="96" height="114" rx="18" fill="#FFFFFF" stroke="#DCECE5" strokeWidth="2" />
      <rect x="516" y="166" width="76" height="58" rx="10" fill="#EAF5F0" stroke="#C5DFD5" strokeWidth="1.2" />
      <text x="554" y="186" textAnchor="middle" fill="#1B4D4A" fontSize="18" fontWeight="800" fontFamily="DM Mono, monospace">
        120
      </text>
      <text x="554" y="206" textAnchor="middle" fill="#2A7B76" fontSize="18" fontWeight="800" fontFamily="DM Mono, monospace">
        80
      </text>
      <text x="554" y="218" textAnchor="middle" fill="#6B7476" fontSize="8" fontWeight="600" fontFamily="DM Mono, monospace">
        mmHg · normal
      </text>
      <circle cx="554" cy="246" r="10" fill="#2A7B76" />
      <path d="M550 246L553 249L558.5 243" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </g>

    {/* Back Row Character 1: Young Adult Man (Teal Hoodie) */}
    <g>
      {/* Shoulders / Hoodie */}
      <path d="M126 248C126 218 150 198 184 198C218 198 242 218 242 248V340H126V248Z" fill="#2A7B76" />
      <path d="M164 200L184 224L204 200" stroke="#1B4D4A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {/* Raised cheerful arm */}
      <path d="M128 246L98 214C94 210 95 202 101 198C107 194 114 196 118 202L140 230" fill="#2A7B76" />
      <circle cx="103" cy="194" r="13" fill="#F6C8AD" />
      {/* Neck & Head */}
      <rect x="172" y="172" width="24" height="28" rx="10" fill="#F2BCA0" />
      <circle cx="184" cy="142" r="34" fill="#F6C8AD" />
      {/* Hair */}
      <path
        d="M148 138C148 112 164 98 186 98C208 98 222 114 220 138C212 126 200 122 184 124C170 126 158 130 148 138Z"
        fill="#24353B"
      />
      {/* Friendly face */}
      <circle cx="172" cy="144" r="3.2" fill="#24353B" />
      <circle cx="196" cy="144" r="3.2" fill="#24353B" />
      <path d="M174 156C178 162 190 162 194 156" stroke="#9C4D3B" strokeWidth="2.5" strokeLinecap="round" />
    </g>

    {/* Back Row Character 2: Young Adult Woman (Ivory Top) */}
    <g>
      {/* Long hair back */}
      <path d="M242 152C242 124 264 108 290 108C316 108 338 124 338 154L344 252H236L242 152Z" fill="#4A3730" />
      {/* Shoulders / Top */}
      <path d="M238 258C238 228 260 212 290 212C320 212 342 228 342 258V344H238V258Z" fill="#FFFFFF" stroke="#DCECE5" strokeWidth="2" />
      {/* Neck & Head */}
      <rect x="279" y="186" width="22" height="26" rx="10" fill="#F4C3A8" />
      <circle cx="290" cy="158" r="31" fill="#F8CCB3" />
      {/* Hair bangs */}
      <path d="M258 154C260 130 274 120 290 120C308 120 320 132 322 154C310 140 296 138 286 142C274 146 266 148 258 154Z" fill="#4A3730" />
      <circle cx="279" cy="160" r="3" fill="#24353B" />
      <circle cx="301" cy="160" r="3" fill="#24353B" />
      <path d="M281 171C285 176 295 176 299 171" stroke="#A64B42" strokeWidth="2.4" strokeLinecap="round" />
    </g>

    {/* Front Right Character 3: Senior Woman (Teal Cardigan & Glasses) */}
    <g>
      <path d="M388 308C388 280 410 264 440 264C470 264 492 280 492 308V378H388V308Z" fill="#2A7B76" />
      <path d="M424 266H456V378H424V266Z" fill="#FAF8F5" />
      <circle cx="440" cy="222" r="28" fill="#F4C5AA" />
      {/* Silver hair */}
      <path d="M410 218C410 198 424 186 440 186C456 186 470 198 470 218C460 206 420 206 410 218Z" fill="#CBD5D8" />
      {/* Glasses */}
      <circle cx="429" cy="223" r="8" stroke="#24353B" strokeWidth="2" fill="#FFFFFF" fillOpacity="0.25" />
      <circle cx="451" cy="223" r="8" stroke="#24353B" strokeWidth="2" fill="#FFFFFF" fillOpacity="0.25" />
      <path d="M437 223H443" stroke="#24353B" strokeWidth="2" />
      <circle cx="429" cy="223" r="2.2" fill="#24353B" />
      <circle cx="451" cy="223" r="2.2" fill="#24353B" />
      <path d="M432 236C436 240 444 240 448 236" stroke="#9C4D3B" strokeWidth="2.2" strokeLinecap="round" />
    </g>

    {/* Front Far Right Character 4: Senior Man (Warm Ivory Sweater) */}
    <g>
      <path d="M486 304C486 276 508 258 538 258C568 258 590 276 590 304V378H486V304Z" fill="#E8DFD1" stroke="#D3C7B6" strokeWidth="1.5" />
      <path d="M524 258L538 276L552 258" fill="#FFFFFF" />
      <circle cx="538" cy="216" r="29" fill="#F2C0A4" />
      {/* White hair & moustache */}
      <path d="M509 212C510 194 522 184 538 184C554 184 566 194 567 212C557 200 519 200 509 212Z" fill="#E2E7E9" />
      <circle cx="527" cy="216" r="8" stroke="#24353B" strokeWidth="2" fill="#FFFFFF" fillOpacity="0.2" />
      <circle cx="549" cy="216" r="8" stroke="#24353B" strokeWidth="2" fill="#FFFFFF" fillOpacity="0.2" />
      <path d="M535 216H541" stroke="#24353B" strokeWidth="2" />
      <circle cx="527" cy="216" r="2.2" fill="#24353B" />
      <circle cx="549" cy="216" r="2.2" fill="#24353B" />
      <path d="M528 228C534 225 542 225 548 228" stroke="#CBD5D8" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M531 232C535 236 541 236 545 232" stroke="#9C4D3B" strokeWidth="2.2" strokeLinecap="round" />
    </g>

    {/* Front Center Character 5: Middle-Aged Man (Dark Glasses & BP Cuff on Arm) */}
    <g>
      {/* Shirt */}
      <path d="M276 308C276 274 304 252 344 252C384 252 412 274 412 308V386H276V308Z" fill="#1B4D4A" />
      {/* Arm with BP Cuff */}
      <rect x="272" y="310" width="38" height="46" rx="14" fill="#24353B" />
      <rect x="276" y="320" width="30" height="8" rx="4" fill="#2A7B76" />
      <path d="M300 342L364 360" stroke="#F6C8AD" strokeWidth="22" strokeLinecap="round" />
      {/* Collar */}
      <path d="M326 254L344 274L362 254" stroke="#DCECE5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {/* Neck & Head */}
      <rect x="332" y="226" width="24" height="28" rx="10" fill="#F0BA9E" />
      <circle cx="344" cy="194" r="34" fill="#F6C8AD" />
      {/* Hair */}
      <path
        d="M310 190C310 164 324 152 344 152C364 152 378 164 378 190C366 178 354 174 344 176C332 178 320 182 310 190Z"
        fill="#24353B"
      />
      {/* Glasses */}
      <rect x="319" y="185" width="21" height="17" rx="7" stroke="#24353B" strokeWidth="2.4" fill="#FFFFFF" fillOpacity="0.22" />
      <rect x="348" y="185" width="21" height="17" rx="7" stroke="#24353B" strokeWidth="2.4" fill="#FFFFFF" fillOpacity="0.22" />
      <path d="M340 193H348" stroke="#24353B" strokeWidth="2.4" />
      <circle cx="329.5" cy="193.5" r="2.6" fill="#24353B" />
      <circle cx="358.5" cy="193.5" r="2.6" fill="#24353B" />
      <path d="M334 209C339 214 349 214 354 209" stroke="#9C4D3B" strokeWidth="2.6" strokeLinecap="round" />
    </g>

    {/* Front Left Character 6: Young Woman in Soft Sage Crewneck */}
    <g>
      <path d="M164 324C164 294 186 278 214 278C242 278 264 294 264 324V386H164V324Z" fill="#77B59D" />
      <circle cx="214" cy="242" r="28" fill="#F9D1B9" />
      <path d="M184 240C184 218 198 206 214 206C230 206 244 218 244 240L248 282H180L184 240Z" fill="#4E3A32" opacity="0.2" />
      <path d="M186 238C188 216 200 206 214 206C228 206 240 216 242 238C232 226 220 224 214 226C206 228 194 230 186 238Z" fill="#4E3A32" />
      <circle cx="204" cy="242" r="2.6" fill="#24353B" />
      <circle cx="224" cy="242" r="2.6" fill="#24353B" />
      <path d="M206 254C210 258 218 258 222 254" stroke="#A64B42" strokeWidth="2.3" strokeLinecap="round" />
    </g>

    {/* Front Far Left Character 7: Youth / Teen Health Literacy */}
    <g>
      <path d="M74 334C74 306 94 290 120 290C146 290 166 306 166 334V386H74V334Z" fill="#FAF8F5" stroke="#2A7B76" strokeWidth="2.5" />
      <path d="M74 334C74 306 88 294 102 292V386H74V334Z" fill="#2A7B76" />
      <circle cx="120" cy="258" r="26" fill="#F6C8AD" />
      <path d="M93 254C93 234 105 224 120 224C135 224 147 234 147 254C138 244 128 242 120 244C112 246 102 248 93 254Z" fill="#24353B" />
      <circle cx="111" cy="259" r="2.5" fill="#24353B" />
      <circle cx="129" cy="259" r="2.5" fill="#24353B" />
      <path d="M113 270C117 274 123 274 127 270" stroke="#9C4D3B" strokeWidth="2.2" strokeLinecap="round" />
    </g>

    {/* Soft Ground Wave */}
    <path
      d="M20 356C150 326 430 330 620 364V410C620 422 610 432 598 432H42C30 432 20 422 20 410V356Z"
      fill="#FFFFFF"
      fillOpacity="0.88"
    />

    {/* Left Foreground Heart Pulse Emblem */}
    <g>
      <path
        d="M84 404C84 404 42 378 42 348C42 332 54 322 68 322C76 322 81.5 326 84 332C86.5 326 92 322 100 322C114 322 126 332 126 348C126 378 84 404 84 404Z"
        fill="#E56F65"
      />
      <path
        d="M52 356H67L74 341L82 371L90 350L95 356H116"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>

    {/* Bottom Right Friendly Teal AI Chatbot Mascot */}
    <g transform="translate(506, 294)">
      {/* Body */}
      <rect x="20" y="68" width="60" height="44" rx="20" fill="#FFFFFF" stroke="#2A7B76" strokeWidth="2.5" />
      <circle cx="50" cy="90" r="14" fill="#EAF5F0" />
      <path d="M50 83V97M43 90H57" stroke="#2A7B76" strokeWidth="3.2" strokeLinecap="round" />
      {/* Wave Hand */}
      <path d="M20 82L8 70" stroke="#2A7B76" strokeWidth="6" strokeLinecap="round" />
      <circle cx="6" cy="68" r="6" fill="#DCECE5" stroke="#2A7B76" strokeWidth="2" />
      {/* Head */}
      <path d="M50 10V18" stroke="#2A7B76" strokeWidth="3" strokeLinecap="round" />
      <circle cx="50" cy="8" r="4" fill="#2A7B76" />
      <rect x="6" y="40" width="8" height="16" rx="4" fill="#2A7B76" />
      <rect x="86" y="40" width="8" height="16" rx="4" fill="#2A7B76" />
      <rect x="12" y="18" width="76" height="54" rx="22" fill="#FFFFFF" stroke="#2A7B76" strokeWidth="2.5" />
      <rect x="20" y="27" width="60" height="36" rx="14" fill="#1B4D4A" />
      <path d="M32 43C34 38.5 40 38.5 42 43" stroke="#7AD3C7" strokeWidth="3" strokeLinecap="round" />
      <path d="M58 43C60 38.5 66 38.5 68 43" stroke="#7AD3C7" strokeWidth="3" strokeLinecap="round" />
      <path d="M44 51C47.5 55 52.5 55 56 51" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  </svg>
);

/**
 * Young Adult Man & Woman: Representing early prevention & adult hypertension awareness
 */
export const YoungAdultPairIllustration: React.FC<CharacterIllustrationProps> = ({
  className = 'w-full h-auto',
  title = 'Ilustrasi pria dan wanita dewasa muda menjaga gaya hidup sehat',
}) => (
  <svg
    viewBox="0 0 320 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label={title}
  >
    <rect width="320" height="200" rx="24" fill="#EAF5F0" />
    <circle cx="256" cy="52" r="32" fill="#DCECE5" />
    {/* Woman */}
    <path d="M148 108C148 92 162 82 178 82C194 82 208 92 208 108V170H148V108Z" fill="#4A3730" />
    <path d="M146 154C146 132 160 120 178 120C196 120 210 132 210 154V186H146V154Z" fill="#FFFFFF" stroke="#DCECE5" strokeWidth="2" />
    <circle cx="178" cy="100" r="22" fill="#F8CCB3" />
    <path d="M156 96C158 82 168 74 178 74C190 74 198 82 200 96C190 88 166 88 156 96Z" fill="#4A3730" />
    <circle cx="171" cy="101" r="2.2" fill="#24353B" />
    <circle cx="185" cy="101" r="2.2" fill="#24353B" />
    <path d="M172 110C175 113 181 113 184 110" stroke="#A64B42" strokeWidth="2" strokeLinecap="round" />

    {/* Man */}
    <path d="M78 148C78 126 94 112 114 112C134 112 150 126 150 148V186H78V148Z" fill="#2A7B76" />
    <circle cx="114" cy="86" r="23" fill="#F6C8AD" />
    <path d="M90 82C90 64 101 54 114 54C128 54 138 64 138 82C128 72 100 72 90 82Z" fill="#24353B" />
    <circle cx="106" cy="87" r="2.3" fill="#24353B" />
    <circle cx="122" cy="87" r="2.3" fill="#24353B" />
    <path d="M108 96C111 100 117 100 120 96" stroke="#9C4D3B" strokeWidth="2" strokeLinecap="round" />

    {/* Healthy Check Card */}
    <rect x="220" y="102" width="76" height="62" rx="14" fill="#FFFFFF" stroke="#DCECE5" strokeWidth="1.5" />
    <circle cx="242" cy="124" r="10" fill="#E7F5EC" />
    <path d="M238 124L241 127L247 121" stroke="#18794E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="256" y="119" width="28" height="6" rx="3" fill="#1B4D4A" />
    <rect x="234" y="142" width="50" height="6" rx="3" fill="#DCECE5" />
    <rect x="234" y="152" width="36" height="6" rx="3" fill="#2A7B76" />
  </svg>
);

/**
 * Middle-Aged Patient with Blood Pressure Cuff: Representing working-age adult hypertension management
 */
export const MiddleAgedPatientIllustration: React.FC<CharacterIllustrationProps> = ({
  className = 'w-full h-auto',
  title = 'Ilustrasi pasien usia paruh baya memeriksa tekanan darah dengan manset lengan',
}) => (
  <svg
    viewBox="0 0 320 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label={title}
  >
    <rect width="320" height="200" rx="24" fill="#EAF5F0" />
    <circle cx="66" cy="54" r="28" fill="#DCECE5" />

    {/* Person */}
    <path d="M68 144C68 118 88 104 116 104C144 104 164 118 164 144V186H68V144Z" fill="#1B4D4A" />
    {/* Arm Cuff */}
    <rect x="66" y="142" width="28" height="34" rx="10" fill="#24353B" />
    <rect x="70" y="150" width="20" height="6" rx="3" fill="#2A7B76" />
    <path d="M66 164H52C44 164 40 158 40 150V136" stroke="#2A7B76" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="116" cy="76" r="24" fill="#F6C8AD" />
    <path d="M92 72C92 54 103 46 116 46C130 46 140 56 140 72C130 62 102 62 92 72Z" fill="#24353B" />
    {/* Glasses */}
    <rect x="98" y="70" width="15" height="12" rx="5" stroke="#24353B" strokeWidth="2" />
    <rect x="119" y="70" width="15" height="12" rx="5" stroke="#24353B" strokeWidth="2" />
    <path d="M113 76H119" stroke="#24353B" strokeWidth="2" />
    <circle cx="105.5" cy="76" r="2" fill="#24353B" />
    <circle cx="126.5" cy="76" r="2" fill="#24353B" />
    <path d="M109 88C113 92 119 92 123 88" stroke="#9C4D3B" strokeWidth="2" strokeLinecap="round" />

    {/* Reference Monitor */}
    <rect x="192" y="54" width="96" height="114" rx="18" fill="#FFFFFF" stroke="#DCECE5" strokeWidth="2" />
    <rect x="204" y="68" width="72" height="54" rx="10" fill="#1B4D4A" />
    <text x="240" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="700" fontFamily="DM Mono, monospace">
      120/80
    </text>
    <text x="240" y="109" textAnchor="middle" fill="#DCECE5" fontSize="9" fontFamily="DM Mono, monospace">
      mmHg
    </text>
    <circle cx="240" cy="144" r="11" fill="#2A7B76" />
    <path d="M236 144L239 147L245 141" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Senior Couple: Representing older adults staying adherent & healthy
 */
export const SeniorCoupleIllustration: React.FC<CharacterIllustrationProps> = ({
  className = 'w-full h-auto',
  title = 'Ilustrasi pasangan lansia sehat yang patuh minum obat dan memantau tekanan darah',
}) => (
  <svg
    viewBox="0 0 320 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label={title}
  >
    <rect width="320" height="200" rx="24" fill="#EAF5F0" />
    <circle cx="268" cy="148" r="34" fill="#DCECE5" />

    {/* Senior Woman */}
    <path d="M76 144C76 122 92 108 114 108C136 108 152 122 152 144V186H76V144Z" fill="#2A7B76" />
    <rect x="104" y="110" width="20" height="76" fill="#FAF8F5" />
    <circle cx="114" cy="80" r="22" fill="#F4C5AA" />
    <path d="M92 76C94 60 103 52 114 52C125 52 134 60 136 76C126 66 102 66 92 76Z" fill="#CBD5D8" />
    <circle cx="105" cy="81" r="6" stroke="#24353B" strokeWidth="1.8" />
    <circle cx="123" cy="81" r="6" stroke="#24353B" strokeWidth="1.8" />
    <path d="M111 81H117" stroke="#24353B" strokeWidth="1.8" />
    <circle cx="105" cy="81" r="1.8" fill="#24353B" />
    <circle cx="123" cy="81" r="1.8" fill="#24353B" />
    <path d="M108 92C111 95 117 95 120 92" stroke="#9C4D3B" strokeWidth="2" strokeLinecap="round" />

    {/* Senior Man */}
    <path d="M168 142C168 118 184 104 208 104C232 104 248 118 248 142V186H168V142Z" fill="#E8DFD1" stroke="#D2C6B5" strokeWidth="1.5" />
    <circle cx="208" cy="76" r="23" fill="#F2C0A4" />
    <path d="M185 72C186 56 196 48 208 48C220 48 230 56 231 72C220 62 196 62 185 72Z" fill="#E2E7E9" />
    <circle cx="199" cy="77" r="6" stroke="#24353B" strokeWidth="1.8" />
    <circle cx="217" cy="77" r="6" stroke="#24353B" strokeWidth="1.8" />
    <path d="M205 77H211" stroke="#24353B" strokeWidth="1.8" />
    <circle cx="199" cy="77" r="1.8" fill="#24353B" />
    <circle cx="217" cy="77" r="1.8" fill="#24353B" />
    <path d="M201 89C205 92 211 92 215 89" stroke="#9C4D3B" strokeWidth="2" strokeLinecap="round" />

    {/* Heart Badge */}
    <circle cx="160" cy="48" r="16" fill="#FFFFFF" stroke="#DCECE5" strokeWidth="1.5" />
    <path
      d="M160 56C160 56 151 50.5 151 45C151 42.2 153.2 40 156 40C157.8 40 159.3 41 160 42.3C160.7 41 162.2 40 164 40C166.8 40 169 42.2 169 45C169 50.5 160 56 160 56Z"
      fill="#2A7B76"
    />
  </svg>
);
