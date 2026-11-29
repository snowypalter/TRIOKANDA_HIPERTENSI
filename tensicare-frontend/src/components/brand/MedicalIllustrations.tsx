import React from 'react';

interface IllustrationProps {
  className?: string;
  title?: string;
}

/**
 * 1. Ilustrasi Jantung Anatomis & Pembuluh Darah (Hipertensi)
 */
export const HypertensionHeartIllustration: React.FC<IllustrationProps> = ({
  className = 'w-full h-auto',
  title = 'Ilustrasi anatomi jantung dan aliran pembuluh darah pada hipertensi',
}) => (
  <svg
    viewBox="0 0 360 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label={title}
  >
    <rect width="360" height="260" rx="24" fill="#EAF5F0" />
    <circle cx="294" cy="56" r="40" fill="#DCECE5" />
    <circle cx="62" cy="206" r="46" fill="#DCECE5" />

    {/* Vascular pathway */}
    <path
      d="M28 164C76 164 88 112 132 112C176 112 190 170 236 170C278 170 296 124 332 124"
      stroke="#CFE3DA"
      strokeWidth="22"
      strokeLinecap="round"
    />
    <path
      d="M28 164C76 164 88 112 132 112C176 112 190 170 236 170C278 170 296 124 332 124"
      stroke="#2A7B76"
      strokeWidth="6"
      strokeLinecap="round"
      strokeDasharray="10 10"
    />

    {/* Central Anatomical Heart Frame */}
    <rect x="114" y="34" width="132" height="140" rx="30" fill="#FFFFFF" stroke="#DCECE5" strokeWidth="2" />
    {/* Superior Vena Cava & Pulmonary Artery */}
    <path d="M161 52V78" stroke="#538EA6" strokeWidth="10" strokeLinecap="round" />
    <path d="M188 76H212" stroke="#5E9FB7" strokeWidth="9" strokeLinecap="round" />
    {/* Aortic Arch + 3 Branches */}
    <path d="M174 58V48M185 55V46M196 58V49" stroke="#D95E54" strokeWidth="4.5" strokeLinecap="round" />
    <path
      d="M176 80V64C176 55 198 55 198 66C198 73 192 78 186 80"
      stroke="#D95E54"
      strokeWidth="12"
      strokeLinecap="round"
    />
    {/* Myocardium */}
    <path
      d="M178 152C154 146 140 124 143 102C146 84 162 74 178 82C194 78 210 88 211 108C212 130 198 148 178 152Z"
      fill="#DE665C"
    />
    {/* Coronary arteries */}
    <path d="M179 90C178 108 173 125 164 142" stroke="#FCE5E2" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M176 106C187 112 194 122 198 134" stroke="#FCE5E2" strokeWidth="2" strokeLinecap="round" />
    <path d="M175 112C164 116 157 123 153 130" stroke="#FCE5E2" strokeWidth="1.8" strokeLinecap="round" />

    {/* Reference callout card */}
    <rect x="52" y="188" width="256" height="44" rx="14" fill="#FFFFFF" stroke="#E4E9E5" strokeWidth="1.5" />
    <circle cx="78" cy="210" r="9" fill="#E7F5EC" />
    <path d="M74 210L77 213L83 207" stroke="#18794E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <text x="96" y="206" fill="#1B4D4A" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
      Target Normal &lt; 120/80 mmHg
    </text>
    <text x="96" y="220" fill="#6B7476" fontSize="9.5" fontWeight="500" fontFamily="Plus Jakarta Sans, sans-serif">
      Jaga pembuluh &amp; kesehatan jantung
    </text>
    <circle cx="284" cy="210" r="10" fill="#EAF5F0" />
    <path d="M284 205V211" stroke="#2A7B76" strokeWidth="2" strokeLinecap="round" />
    <circle cx="284" cy="215" r="1.2" fill="#2A7B76" />
  </svg>
);

/**
 * 2. Ilustrasi Pembuluh Darah Normal vs Menyempit
 */
export const VascularFlowIllustration: React.FC<IllustrationProps> = ({
  className = 'w-full h-auto',
  title = 'Ilustrasi perbandingan pembuluh darah rileks dan menyempit',
}) => (
  <svg
    viewBox="0 0 360 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label={title}
  >
    <rect width="360" height="220" rx="20" fill="#FAF8F5" stroke="#E4E9E5" strokeWidth="1.5" />

    {/* Top tube: Normal vessel */}
    <rect x="24" y="28" width="312" height="72" rx="16" fill="#FFFFFF" stroke="#E4E9E5" strokeWidth="1.5" />
    <rect x="40" y="50" width="180" height="28" rx="14" fill="#EAF5F0" stroke="#2A7B76" strokeWidth="2" />
    <circle cx="72" cy="64" r="5" fill="#1B4D4A" />
    <circle cx="104" cy="64" r="5" fill="#2A7B76" />
    <circle cx="136" cy="64" r="5" fill="#1B4D4A" />
    <circle cx="168" cy="64" r="5" fill="#2A7B76" />
    <path d="M188 64H206M201 59L206 64L201 69" stroke="#18794E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <text x="234" y="61" fill="#1B4D4A" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
      Aliran Normal
    </text>
    <text x="234" y="75" fill="#2A7B76" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
      Dinding rileks
    </text>

    {/* Bottom tube: Constricted / elevated pressure */}
    <rect x="24" y="118" width="312" height="74" rx="16" fill="#FFFFFF" stroke="#E4E9E5" strokeWidth="1.5" />
    <path
      d="M40 141H90C106 141 114 148 130 148C146 148 154 141 170 141H220V169H170C154 169 146 162 130 162C114 162 106 169 90 169H40V141Z"
      fill="#FDECEF"
      stroke="#B4233C"
      strokeWidth="2"
    />
    <circle cx="68" cy="155" r="4.5" fill="#B4233C" />
    <circle cx="130" cy="155" r="4" fill="#D97E4D" />
    <circle cx="192" cy="155" r="4.5" fill="#B4233C" />
    <path d="M124 134L130 140L136 134" stroke="#B4233C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M124 176L130 170L136 176" stroke="#B4233C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <text x="234" y="151" fill="#B4233C" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
      Tekanan Tinggi
    </text>
    <text x="234" y="165" fill="#6B7476" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
      Pembuluh sempit
    </text>
  </svg>
);

/**
 * 3. Ilustrasi Penggunaan Obat Antihipertensi
 */
export const MedicationGuideIllustration: React.FC<IllustrationProps> = ({
  className = 'w-full h-auto',
  title = 'Ilustrasi jadwal dan kepatuhan penggunaan obat antihipertensi',
}) => (
  <svg
    viewBox="0 0 360 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label={title}
  >
    <rect width="360" height="240" rx="24" fill="#EAF5F0" />
    <circle cx="72" cy="64" r="34" fill="#DCECE5" />

    {/* Pill Bottle */}
    <rect x="64" y="88" width="84" height="106" rx="16" fill="#FFFFFF" stroke="#2A7B76" strokeWidth="2.5" />
    <rect x="74" y="64" width="64" height="24" rx="6" fill="#1B4D4A" />
    <rect x="78" y="114" width="56" height="44" rx="8" fill="#EAF5F0" stroke="#DCECE5" strokeWidth="1.5" />
    <path d="M106 125V147M95 136H117" stroke="#2A7B76" strokeWidth="3.2" strokeLinecap="round" />

    {/* Capsule */}
    <g transform="rotate(-24 196 154)">
      <rect x="166" y="138" width="68" height="30" rx="15" fill="#FFFFFF" stroke="#1B4D4A" strokeWidth="2.5" />
      <path d="M200 138H219C227.284 138 234 144.716 234 153C234 161.284 227.284 168 219 168H200V138Z" fill="#2A7B76" />
    </g>

    {/* Daily Clock Schedule Card */}
    <rect x="184" y="48" width="132" height="86" rx="18" fill="#FFFFFF" stroke="#E4E9E5" strokeWidth="2" />
    <circle cx="218" cy="91" r="20" fill="#EAF5F0" stroke="#2A7B76" strokeWidth="2.5" />
    <path d="M218 81V91L225 95" stroke="#1B4D4A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="247" y="79" fill="#1B4D4A" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
      Minum
    </text>
    <text x="247" y="94" fill="#2A7B76" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
      Teratur
    </text>
    <text x="247" y="109" fill="#6B7476" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
      Tiap Hari
    </text>
  </svg>
);

/**
 * 4. Ilustrasi Pengukuran Tekanan Darah (120/80 mmHg Referensi)
 */
export const BloodPressureMonitorIllustration: React.FC<IllustrationProps> = ({
  className = 'w-full h-auto',
  title = 'Ilustrasi alat pengukur tekanan darah digital dan posisi pengukuran benar',
}) => (
  <svg
    viewBox="0 0 360 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label={title}
  >
    <rect width="360" height="240" rx="24" fill="#EAF5F0" />

    {/* Digital Monitor Body */}
    <rect x="64" y="44" width="144" height="156" rx="22" fill="#FFFFFF" stroke="#2A7B76" strokeWidth="2.5" />
    {/* Screen */}
    <rect x="82" y="64" width="108" height="74" rx="12" fill="#1B4D4A" />
    <text x="100" y="92" fill="#FFFFFF" fontSize="18" fontWeight="700" fontFamily="DM Mono, monospace">
      120
    </text>
    <text x="148" y="92" fill="#DCECE5" fontSize="10" fontFamily="DM Mono, monospace">
      SYS
    </text>
    <text x="100" y="116" fill="#7AD3C7" fontSize="18" fontWeight="700" fontFamily="DM Mono, monospace">
      80
    </text>
    <text x="148" y="116" fill="#DCECE5" fontSize="10" fontFamily="DM Mono, monospace">
      DIA
    </text>
    <path d="M94 128H116L122 121L128 133L134 125L138 128H176" stroke="#7AD3C7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

    {/* Start Button */}
    <circle cx="136" cy="168" r="16" fill="#2A7B76" />
    <path d="M130 168L134 172L142 164" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

    {/* Air Tube to Cuff */}
    <path d="M208 148H232C242 148 248 142 248 132V110" stroke="#2A7B76" strokeWidth="5" strokeLinecap="round" />

    {/* Arm Cuff */}
    <rect x="228" y="60" width="84" height="58" rx="14" fill="#DCECE5" stroke="#2A7B76" strokeWidth="2.5" />
    <rect x="240" y="76" width="60" height="26" rx="6" fill="#FFFFFF" stroke="#DCECE5" strokeWidth="1.5" />
    <path d="M252 89H288" stroke="#1B4D4A" strokeWidth="2.5" strokeLinecap="round" />
    <rect x="232" y="138" width="88" height="44" rx="12" fill="#FFFFFF" stroke="#E4E9E5" strokeWidth="1.5" />
    <circle cx="250" cy="160" r="8" fill="#E7F5EC" />
    <path d="M247 160L249.5 162.5L254 157.5" stroke="#18794E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <text x="264" y="157" fill="#1B4D4A" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
      Normal
    </text>
    <text x="264" y="169" fill="#18794E" fontSize="8.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
      Terkontrol
    </text>
  </svg>
);

/**
 * 5. Ilustrasi Edukasi Pasien
 */
export const PatientEducationIllustration: React.FC<IllustrationProps> = ({
  className = 'w-full h-auto',
  title = 'Ilustrasi modul edukasi kesehatan pasien hipertensi',
}) => (
  <svg
    viewBox="0 0 360 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label={title}
  >
    <rect width="360" height="240" rx="24" fill="#EAF5F0" />
    <circle cx="294" cy="184" r="38" fill="#DCECE5" />

    {/* Open Handbook */}
    <path
      d="M66 64C66 57.3726 71.3726 52 78 52H172C176.418 52 180 55.5817 180 60V184C180 178.477 175.523 174 170 174H78C71.3726 174 66 168.627 66 162V64Z"
      fill="#FFFFFF"
      stroke="#2A7B76"
      strokeWidth="2.5"
    />
    <path
      d="M294 64C294 57.3726 288.627 52 282 52H188C183.582 52 180 55.5817 180 60V184C180 178.477 184.477 174 190 174H282C288.627 174 294 168.627 294 162V64Z"
      fill="#FFFFFF"
      stroke="#2A7B76"
      strokeWidth="2.5"
    />

    {/* Left Page Content */}
    <text x="82" y="82" fill="#1B4D4A" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
      Panduan
    </text>
    <text x="82" y="96" fill="#2A7B76" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
      Hipertensi
    </text>
    <text x="82" y="116" fill="#6B7476" fontSize="9" fontWeight="500" fontFamily="Plus Jakarta Sans, sans-serif">
      &bull; Cek Tensi Rutin
    </text>
    <text x="82" y="130" fill="#6B7476" fontSize="9" fontWeight="500" fontFamily="Plus Jakarta Sans, sans-serif">
      &bull; Pola Makan DASH
    </text>
    <rect x="82" y="143" width="76" height="17" rx="8.5" fill="#EAF5F0" />
    <text x="91" y="154.5" fill="#1B4D4A" fontSize="8.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
      Kemenkes RI
    </text>

    {/* Right Page Medical Checklist */}
    <circle cx="204" cy="84" r="9" fill="#E7F5EC" />
    <path d="M200.5 84L203 86.5L208.5 81" stroke="#18794E" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    <text x="219" y="87.5" fill="#1B4D4A" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
      Obat Rutin
    </text>

    <circle cx="204" cy="116" r="9" fill="#E7F5EC" />
    <path d="M200.5 116L203 118.5L208.5 113" stroke="#18794E" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    <text x="219" y="119.5" fill="#2A7B76" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
      Batasi Garam
    </text>

    <circle cx="204" cy="148" r="9" fill="#EAF5F0" />
    <circle cx="204" cy="148" r="3.5" fill="#2A7B76" />
    <text x="219" y="151.5" fill="#6B7476" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
      Aktif Gerak
    </text>
  </svg>
);

/**
 * 6. Ilustrasi Chatbot AI Berbasis Pedoman Medis + Maskot Asisten Teal
 */
export const ChatbotMedicalIllustration: React.FC<IllustrationProps> = ({
  className = 'w-full h-auto',
  title = 'Ilustrasi asisten chatbot edukasi medis TensiCare',
}) => (
  <svg
    viewBox="0 0 360 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label={title}
  >
    <rect width="360" height="240" rx="24" fill="#EAF5F0" />
    <circle cx="296" cy="54" r="32" fill="#DCECE5" />

    {/* Friendly Mascot on Left */}
    <g transform="translate(26, 82)">
      <path d="M40 6V14" stroke="#2A7B76" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="40" cy="5" r="3.5" fill="#2A7B76" />
      <rect x="6" y="28" width="6" height="14" rx="3" fill="#2A7B76" />
      <rect x="68" y="28" width="6" height="14" rx="3" fill="#2A7B76" />
      <rect x="12" y="14" width="56" height="44" rx="18" fill="#FFFFFF" stroke="#2A7B76" strokeWidth="2.4" />
      <rect x="18" y="21" width="44" height="28" rx="11" fill="#1B4D4A" />
      <path d="M27 34C28.5 30.5 33.5 30.5 35 34" stroke="#7AD3C7" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M45 34C46.5 30.5 51.5 30.5 53 34" stroke="#7AD3C7" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M35 41C38 44 42 44 45 41" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      <rect x="20" y="62" width="40" height="34" rx="14" fill="#FFFFFF" stroke="#2A7B76" strokeWidth="2.4" />
      <circle cx="40" cy="79" r="9" fill="#EAF5F0" />
      <path d="M40 74.5V83.5M35.5 79H44.5" stroke="#2A7B76" strokeWidth="2.4" strokeLinecap="round" />
    </g>

    {/* Assistant Bubble */}
    <rect x="118" y="42" width="202" height="68" rx="20" fill="#FFFFFF" stroke="#2A7B76" strokeWidth="2" />
    <text x="136" y="64" fill="#1B4D4A" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
      Asisten TensiCare
    </text>
    <text x="136" y="80" fill="#6B7476" fontSize="9.5" fontWeight="500" fontFamily="Plus Jakarta Sans, sans-serif">
      Minum obat di jam yang sama
    </text>
    <text x="136" y="95" fill="#2A7B76" fontSize="9" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
      Referensi: Kemenkes RI &amp; InaSH
    </text>

    {/* Patient Bubble */}
    <rect x="134" y="130" width="186" height="64" rx="20" fill="#2A7B76" />
    <text x="150" y="157" fill="#FFFFFF" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
      Bagaimana aturan
    </text>
    <text x="150" y="172" fill="#DCECE5" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
      minum amlodipin?
    </text>
    <circle cx="294" cy="162" r="12" fill="#1B4D4A" />
    <circle cx="294" cy="158" r="4" fill="#FFFFFF" />
    <path d="M286 169C287.5 165.5 290.5 164 294 164C297.5 164 300.5 165.5 302 169" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
