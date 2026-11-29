import React, { useState } from 'react';
import { askChatbot } from '../utils/api';

interface LandingProps {
  onPatientClick?: () => void;
  onAdminClick?: () => void;
  onLaunchApp?: () => void;
  onDesignSystemClick?: () => void;
}

// 6 Golongan Obat Antihipertensi Detail
interface DrugDetail {
  id: string;
  name: string;
  badge: string;
  subname: string;
  examples: string[];
  mechanism: string;
  indications: string;
  timing: string;
  sideEffects: string[];
  tips: string[];
  contraindications: string;
}

const DRUG_DETAILS: DrugDetail[] = [
  {
    id: 'acei',
    name: 'ACE Inhibitor (Angiotensin-Converting Enzyme Inhibitor)',
    badge: 'Golongan -pril',
    subname: 'Penghambat Enzim Konversi Angiotensin',
    examples: ['Captopril (Kaptopril)', 'Ramipril', 'Lisinopril', 'Enalapril'],
    mechanism: 'Menghambat enzim ACE yang mengubah angiotensin I menjadi angiotensin II (senyawa alami yang menyempitkan pembuluh darah). Hambatan ini menyebabkan dinding pembuluh darah melebar, relaks, dan beban kerja jantung menurun.',
    indications: 'Pilihan lini pertama pada pasien hipertensi dengan gagal jantung, pasca serangan jantung, atau diabetes melitus dengan komplikasi nefropati (kerusakan ginjal).',
    timing: 'Kaptopril wajib dikonsumsi dalam kondisi perut kosong (1 jam sebelum atau 2 jam setelah makan). Ramipril dan lisinopril dapat diminum bersama atau tanpa makanan, dianjurkan pada jam yang sama setiap hari.',
    sideEffects: [
      'Batuk kering tidak berdahak (terjadi pada 10-20% pasien akibat penumpukan bradikinin)',
      'Hipotensi ortostatik (pusing saat berdiri tiba-tiba)',
      'Peningkatan kadar kalium darah (hiperkalemia)',
      'Angioedema (bengkak bibir/wajah - jarang namun darurat)',
    ],
    tips: [
      'Jika batuk kering sangat mengganggu tidur dan aktivitas, jangan langsung berhenti minum obat; konsultasikan dengan dokter agar dialihkan ke golongan ARB.',
      'Hindari penggunaan suplemen kalium atau garam pengganti tinggi kalium tanpa anjuran dokter.',
      'Bangun secara perlahan dari posisi berbaring atau duduk untuk mencegah pusing.',
    ],
    contraindications: 'DILARANG KERAS untuk wanita hamil (teratogenik dapat merusak ginjal janin) dan pasien dengan riwayat angioedema.',
  },
  {
    id: 'arb',
    name: 'Angiotensin Receptor Blocker (ARB)',
    badge: 'Golongan -sartan',
    subname: 'Penyekat Reseptor Angiotensin II',
    examples: ['Candesartan (Kandesartan)', 'Valsartan', 'Losartan', 'Telmisartan'],
    mechanism: 'Memblokir secara selektif reseptor angiotensin II tipe 1 (AT1) pada otot polos dinding pembuluh darah. Dengan demikian, angiotensin II tidak dapat berikatan dan pembuluh darah tetap terbuka lebar.',
    indications: 'Sangat baik untuk pasien yang mengalami batuk kering akibat ACE Inhibitor, penderita hipertensi dengan diabetes, penyakit ginjal kronis, atau pembesaran jantung.',
    timing: 'Diminum 1 kali sehari pada jam yang sama (misalnya setiap pagi jam 07.00 atau malam jam 20.00), boleh sebelum atau sesudah makan.',
    sideEffects: [
      'Pusing ringan atau sakit kepala',
      'Rasa lemas sementara di awal pengobatan',
      'Peningkatan kalium darah (perlu cek lab berkala pada lansia)',
    ],
    tips: [
      'Merupakan pilihan pengganti terbaik jika pasien tidak toleran terhadap efek batuk dari Captopril.',
      'Jaga kecukupan hidrasi cairan harian kecuali ada pembatasan cairan dari dokter spesialis jantung/ginjal.',
    ],
    contraindications: 'Dilarang pada wanita hamil trimester ke-2 dan ke-3 serta pasien dengan stenosis arteri renalis bilateral.',
  },
  {
    id: 'ccb',
    name: 'Calcium Channel Blocker (CCB)',
    badge: 'Golongan -dipin & Non-Dihidropiridin',
    subname: 'Penyekat Kanal Kalsium',
    examples: ['Amlodipine (Amlodipin)', 'Nifedipine (Nifedipin)', 'Diltiazem', 'Verapamil'],
    mechanism: 'Menghambat ion kalsium masuk ke dalam sel-sel otot jantung dan dinding otot arteri. Tanpa kalsium, dinding arteri menjadi lemas dan rileks, sehingga diameter pembuluh darah membesar dan tekanan darah turun efektif.',
    indications: 'Sangat efektif untuk lansia dengan hipertensi sistolik terisolasi, pasien dengan angina (nyeri dada), dan penderita asma yang tidak boleh mengonsumsi Beta Blocker.',
    timing: 'Amlodipin umumnya diminum 1 kali sehari. Konsumsi pada malam hari sering dianjurkan untuk mengontrol lonjakan tensi pagi hari (morning surge). Telan tablet secara utuh dengan air putih, jangan dikunyah atau digerus.',
    sideEffects: [
      'Edema perifer (pembengkakan pada mata kaki dan tungkai bawah)',
      'Wajah kemerahan atau sensasi hangat (flushing)',
      'Sakit kepala berdenyut ringan di awal pengobatan',
      'Konstipasi (terutama pada verapamil)',
    ],
    tips: [
      'Bengkak pada kaki akibat Amlodipin bukan karena gagal ginjal, melainkan pelebaran pembuluh darah tepi. Tinggikan posisi kaki saat beristirahat.',
      'Hindari konsumsi buah grapefruit (jeruk bali merah) karena dapat meningkatkan kadar obat CCB di darah secara drastis.',
    ],
    contraindications: 'Hati-hati pada pasien dengan bradikardia berat atau blok atrioventrikular (untuk diltiazem dan verapamil).',
  },
  {
    id: 'diuretic',
    name: 'Diuretik Tiazid & Tiazid-like',
    badge: 'Pelancar Urine',
    subname: 'Diuretik Saluretik',
    examples: ['Hydrochlorothiazide / HCT', 'Indapamide (Indapamid)', 'Chlorthalidone'],
    mechanism: 'Bekerja pada tubulus ginjal untuk meningkatkan pengeluaran garam (natrium) dan cairan berlebih dari tubuh melalui urine. Berkurangnya volume cairan menurunkan volume darah sirkulasi dan resistensi perifer pembuluh darah.',
    indications: 'Lini pertama yang sangat terbukti mencegah komplikasi stroke pada lansia, serta efektif sebagai obat kombinasi untuk melipatgandakan efek obat lain.',
    timing: 'Wajib diminum pada PAGI HARI setelah sarapan (sekitar jam 07.00 - 08.00). Hindari minum pada sore atau malam hari agar Anda tidak bolak-balik terbangun buang air kecil di waktu tidur malam.',
    sideEffects: [
      'Frekuensi buang air kecil meningkat di 2-4 jam pertama setelah minum obat',
      'Mulut kering dan rasa haus',
      'Penurunan kadar kalium darah (hipokalemia)',
      'Peningkatan kadar asam urat dan gula darah pada dosis tinggi',
    ],
    tips: [
      'Perbanyak konsumsi makanan sumber kalium alami seperti pisang, pepaya, alpukat, dan sayuran hijau.',
      'Lakukan pemeriksaan elektrolit darah berkala sesuai instruksi dokter.',
    ],
    contraindications: 'Pasien dengan riwayat alergi sulfa, gagal ginjal anuria, dan gout artritis (asam urat) akut.',
  },
  {
    id: 'beta-blocker',
    name: 'Beta Blocker (Penyekat Reseptor Beta Adrenergik)',
    badge: 'Golongan -olol',
    subname: 'Penyekat Adrenoseptor Beta',
    examples: ['Bisoprolol', 'Atenolol', 'Metoprolol', 'Propranolol', 'Carvedilol'],
    mechanism: 'Menghalangi efek hormon adrenalin pada reseptor beta di jantung. Akibatnya, denyut jantung menjadi lebih lambat, kekuatan pompa jantung lebih rileks, dan sekresi renin di ginjal ditekan.',
    indications: 'Hipertensi yang disertai penyakit jantung koroner (angina), pasca serangan infark miokard, gagal jantung kronis stabil, aritmia, atau kecemasan dengan tremor.',
    timing: 'Diminum pagi atau malam hari pada jam yang sama. Sangat penting: telan dengan teratur, JANGAN PERNAH MENGHENTIKAN OBAT SECARA TIBA-TIBA.',
    sideEffects: [
      'Denyut jantung melambat (bradikardia)',
      'Rasa lelah atau penurunan toleransi latihan berat',
      'Ujung jari tangan dan kaki terasa dingin',
      'Bronkospasme (penyempitan saluran napas pada penderita asma)',
    ],
    tips: [
      'PERINGATAN KRUSIAL: Berhenti minum Beta Blocker secara mendadak dapat memicu rebound hypertension, nyeri dada hebat, atau aritmia fatal. Penghentian dosis harus bertahap (tapering off) di bawah pengawasan dokter.',
      'Rutin pantau denyut nadi mandiri. Jika nadi istirahat di bawah 50 kali per menit disertai pusing, hubungi dokter.',
    ],
    contraindications: 'Dilarang pada penderita asma bronkial berat, penyakit paru obstruktif kronis (PPOK) berat, dan blok jantung derajat 2 atau 3.',
  },
  {
    id: 'other',
    name: 'Golongan Lain (Agonis Alfa-2 Sentral & Vasodilator)',
    badge: 'Agonis Sentral & Alfa Blocker',
    subname: 'Obat Antihipertensi Khusus',
    examples: ['Clonidine (Klonidin)', 'Methyldopa (Metildopa)', 'Doxazosin'],
    mechanism: 'Metildopa dan Klonidin bekerja langsung pada pusat pengatur sirkulasi di otak untuk menurunkan aktivitas sistem saraf simpatis. Doxazosin bekerja melebarkan pembuluh darah arteri dan vena perifer.',
    indications: 'Metildopa adalah obat pilihan utama yang terbukti paling aman untuk ibu hamil dengan hipertensi gestasional atau preeklampsia. Klonidin digunakan pada krisis urgensi hipertensi.',
    timing: 'Biasanya diminum 2-3 kali sehari sesuai petunjuk dokter karena masa kerjanya yang lebih pendek.',
    sideEffects: [
      'Rasa kantuk berat (sedasi), mulut kering',
      'Pusing atau kepala terasa melayang saat berdiri',
      'Retensi cairan ringan',
    ],
    tips: [
      'Karena menyebabkan kantuk, hindari mengemudikan kendaraan bermotor segera setelah meminum obat golongan agonis sentral.',
      'Metildopa aman bagi janin dan tidak mengganggu suplai aliran darah plasenta.',
    ],
    contraindications: 'Hati-hati pada pasien dengan depresi berat atau penyakit hati aktif.',
  },
];

// 10 Soal Kuis Validasi Materi Hipertensi & Obat
interface QuestionItem {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

const EVALUATION_QUESTIONS: QuestionItem[] = [
  {
    id: 1,
    question: 'Berapakah batasan angka tekanan darah seseorang didiagnosis mengalami Hipertensi Derajat 1 menurut Konsensus InaSH / Kemenkes?',
    options: ['< 120/80 mmHg', '120 - 139 / 80 - 89 mmHg', '≥ 140/90 mmHg hingga 159/99 mmHg', '≥ 180/110 mmHg'],
    correct: 2,
    explanation: 'Tekanan darah normal adalah <120/80 mmHg. Kisaran 120-139/80-89 mmHg adalah Pra-hipertensi. Hipertensi Derajat 1 ditegakkan bila sistolik 140-159 mmHg dan/atau diastolik 90-99 mmHg pada pemeriksaan berulang.',
  },
  {
    id: 2,
    question: 'Mengapa hipertensi sering dijuluki sebagai "The Silent Killer" (Pembunuh Senyap)?',
    options: [
      'Karena obat antihipertensi bekerja tanpa suara',
      'Karena sebagian besar penderita tidak merasakan gejala nyata hingga terjadi komplikasi organ vital',
      'Karena hanya menyerang saat seseorang tertidur lelap',
      'Karena penyakit ini hanya dapat dideteksi lewat tes darah laboratorium',
    ],
    correct: 1,
    explanation: 'Hipertensi sering kali tidak menimbulkan tanda atau keluhan fisik yang jelas. Tanpa disadari, tekanan tinggi terus merusak dinding pembuluh darah otak, jantung, dan ginjal sampai timbul komplikasi fatal seperti stroke atau serangan jantung.',
  },
  {
    id: 3,
    question: 'Kapan waktu minum yang paling dianjurkan untuk obat antihipertensi golongan Diuretik (misal HCT / Furosemide)?',
    options: ['Malam hari sesaat sebelum tidur', 'Pagi hari setelah sarapan', 'Tengah hari bersama makan siang berlemak', 'Kapan saja saat timbul sakit kepala'],
    correct: 1,
    explanation: 'Diuretik bekerja membuang kelebihan cairan dan garam lewat urine. Meminumnya di pagi hari mencegah frekuensi buang air kecil berlebih mengganggu kualitas tidur malam pasien.',
  },
  {
    id: 4,
    question: 'Obat Kaptopril (golongan ACE Inhibitor) paling efektif diserap tubuh apabila diminum dengan cara:',
    options: [
      'Bersama susu kental manis',
      'Dalam kondisi perut kosong (1 jam sebelum atau 2 jam sesudah makan)',
      'Segera setelah mengonsumsi makanan berminyak',
      'Hanya bila tekanan darah diukur di atas 160 mmHg',
    ],
    correct: 1,
    explanation: 'Keberadaan makanan di lambung dapat mengurangi absorpsi (penyerapan) Kaptopril hingga 30-40%. Karena itu, dianjurkan diminum 1 jam sebelum atau 2 jam setelah makan.',
  },
  {
    id: 5,
    question: 'Efek samping khas yang paling sering dialami pasien yang mengonsumsi obat golongan ACE Inhibitor (seperti Kaptopril atau Ramipril) adalah:',
    options: ['Batuk kering persisten tanpa dahak', 'Rambut rontok berlebih', 'Warna urine berubah merah pekat', 'Nafsu makan meningkat drastis'],
    correct: 0,
    explanation: 'Penghambatan enzim ACE menyebabkan akumulasi zat bradikinin di saluran napas atas yang memicu refleks batuk kering pada 10-20% pasien. Jika mengganggu, dokter dapat menggantinya ke golongan ARB (seperti Candesartan).',
  },
  {
    id: 6,
    question: 'Jika hasil pengukuran tekanan darah mandiri sudah mencapai angka normal (misal 118/78 mmHg), tindakan apa yang wajib dilakukan?',
    options: [
      'Segera menghentikan semua obat antihipertensi karena sudah sembuh total',
      'Tetap meminum obat antihipertensi secara teratur sesuai resep dokter',
      'Mengurangi dosis obat menjadi setengahnya secara mandiri',
      'Meminum obat hanya 1 minggu sekali sebagai pencegahan',
    ],
    correct: 1,
    explanation: 'Hipertensi adalah kondisi kronis yang terkontrol oleh obat. Tekanan darah normal tercapai KARENA obat bekerja. Menghentikan obat tiba-tiba berisiko memicu lonjakan tekanan darah (rebound effect) yang dapat memicu stroke mendadak.',
  },
  {
    id: 7,
    question: 'Berapakah batasan asupan garam dapur (natrium) harian maksimal bagi penderita hipertensi sesuai rekomendasi WHO & Kemenkes RI?',
    options: ['1 sendok teh (sekitar 5 gram garam atau 2000 mg natrium) per hari', '3 sendok makan garam per hari', 'Tidak ada batasan selama rajin minum air putih', 'Bebas mengonsumsi makanan asin kalengan'],
    correct: 0,
    explanation: 'Pembatasan natrium maksimal 2000 mg (setara 1 sendok teh atau 5 gram garam dapur per hari) terbukti klinis mampu menurunkan tekanan darah sistolik 5-8 mmHg.',
  },
  {
    id: 8,
    question: 'Amlodipine (Amlodipin) bekerja menurunkan tekanan darah melalui mekanisme:',
    options: [
      'Mempercepat denyut pompa jantung',
      'Menghambat masuknya kalsium ke otot pembuluh darah sehingga arteri melebar rileks',
      'Mengentalkan cairan darah dalam pembuluh',
      'Menahan natrium agar tidak keluar melalui ginjal',
    ],
    correct: 1,
    explanation: 'Amlodipine adalah obat golongan Calcium Channel Blocker (CCB) dihidropiridin yang merelaksasi dinding otot pembuluh darah arteri perifer sehingga tahanan aliran darah berkurang.',
  },
  {
    id: 9,
    question: 'Sebelum melakukan pengukuran tekanan darah mandiri dengan tensimeter digital di rumah, hal apa yang harus dipersiapkan?',
    options: [
      'Berlari atau berolahraga berat 10 menit sebelumnya',
      'Duduk tenang dan beristirahat minimal 5 menit dengan kaki menapak rata di lantai',
      'Meminum kopi hitam panas saat manset dipasang',
      'Mengobrol aktif di telepon saat alat sedang memompa',
    ],
    correct: 1,
    explanation: 'Istirahat duduk tenang 5 menit, posisi punggung bersandar, kaki tidak menyilang, manset setinggi jantung, dan tidak berbicara selama pengukuran adalah syarat mutlak akurasi tensimeter digital.',
  },
  {
    id: 10,
    question: 'Mengapa pasien yang mengonsumsi obat golongan Beta Blocker (seperti Bisoprolol) DILARANG KERAS menghentikan obat secara mendadak?',
    options: [
      'Karena dapat memicu lonjakan denyut jantung cepat (takikardia), nyeri dada akut, atau krisis hipertensi rebound',
      'Karena obat tersebut akan kedaluwarsa di dalam tubuh',
      'Karena nafsu makan akan hilang permanen',
      'Karena tidak ada efek samping sama sekali bila dihentikan mendadak',
    ],
    correct: 0,
    explanation: 'Penghentian Beta Blocker secara mendadak menyebabkan reseptor beta yang tersensitisasi bereaksi berlebihan terhadap adrenalin (up-regulation), memicu takikardia, iskemia miokard, dan lonjakan tensi berbahaya. Penghentian harus bertahap (tapering off).',
  },
];

interface BloodPressureLog {
  id: string;
  date: string;
  systolic: number;
  diastolic: number;
  pulse?: number;
  conditionNote: string;
}

export const Landing: React.FC<LandingProps> = ({ onPatientClick, onAdminClick, onLaunchApp, onDesignSystemClick }) => {
  // Mobile Nav Drawer Toggle
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Modul 1: Mengenal Hipertensi Tabs State
  const [modul1Tab, setModul1Tab] = useState<'klasifikasi' | 'faktor' | 'gejala'>('klasifikasi');
  const [userRiskChecklist, setUserRiskChecklist] = useState<Record<string, boolean>>({});

  // Modul 2: Modal Detail Golongan Obat State
  const [selectedDrugModal, setSelectedDrugModal] = useState<DrugDetail | null>(null);

  // Modul 4: Blood Pressure Tracker State
  const [bpDate, setBpDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [systolicInput, setSystolicInput] = useState<number | ''>(125);
  const [diastolicInput, setDiastolicInput] = useState<number | ''>(82);
  const [pulseInput, setPulseInput] = useState<number | ''>(74);
  const [conditionNote, setConditionNote] = useState('Pagi hari sebelum sarapan');
  const [showMeasureGuide, setShowMeasureGuide] = useState(false);
  const [bpHistory, setBpHistory] = useState<BloodPressureLog[]>([
    { id: '1', date: '2026-11-28', systolic: 118, diastolic: 78, pulse: 72, conditionNote: 'Pagi hari sebelum minum amlodipin' },
    { id: '2', date: '2026-11-27', systolic: 132, diastolic: 84, pulse: 75, conditionNote: 'Sore hari setelah beraktivitas' },
    { id: '3', date: '2026-11-26', systolic: 144, diastolic: 92, pulse: 80, conditionNote: 'Pagi hari saat kurang tidur' },
  ]);

  // Modul 5: Chatbot AI State
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'bot' | 'user'; text: string; time: string }>>([
    {
      sender: 'bot',
      text: 'Halo! Saya asisten edukasi TensiCare. Silakan tanyakan hal apa pun mengenai obat antihipertensi Anda, cara minum yang tepat, atau efek samping yang sedang Anda rasakan.',
      time: 'Baru saja',
    },
  ]);

  // Modul 6: Kuis Evaluasi Pengetahuan State
  const [quizStep, setQuizStep] = useState<'profile' | 'quiz' | 'result'>('profile');
  const [respondentCode, setRespondentCode] = useState('RO-001');
  const [respondentAge, setRespondentAge] = useState(54);
  const [respondentGender, setRespondentGender] = useState<'M' | 'F'>('F');
  const [respondentEducation, setRespondentEducation] = useState('SMA / Sederajat');
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showExplanation, setShowExplanation] = useState(false);

  // Helper Tekanan Darah
  const getBpCategory = (sys: number, dia: number) => {
    if (sys < 120 && dia < 80) {
      return {
        label: 'Normal (<120/80)',
        textColor: '#16A34A',
        bgColor: '#DCFCE7',
        badge: 'text-[#16A34A] bg-[#DCFCE7] border border-[#16A34A]/20',
        advice: 'Tekanan darah Anda sangat baik! Pertahankan pola makan gizi seimbang & olahraga rutin.',
      };
    }
    if ((sys >= 120 && sys <= 139) || (dia >= 80 && dia <= 89)) {
      return {
        label: 'Waspada / Pra-hipertensi',
        textColor: '#D97706',
        bgColor: '#FEF3C7',
        badge: 'text-[#D97706] bg-[#FEF3C7] border border-[#D97706]/20',
        advice: 'Peringatan dini: Segera batasi garam (<1 sdt/hari), kendalikan stres, dan perbanyak gerak fisik.',
      };
    }
    return {
      label: 'Tinggi / Peringatan',
      textColor: '#E11D48',
      bgColor: '#FFE4E6',
      badge: 'text-[#E11D48] bg-[#FFE4E6] border border-[#E11D48]/20',
      advice: 'Tekanan darah di atas batas normal. Patuhi jadwal minum obat dan segera konsultasikan ke dokter/faskes.',
    };
  };

  const handleSaveBpLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!systolicInput || !diastolicInput) return;
    const newLog: BloodPressureLog = {
      id: Date.now().toString(),
      date: bpDate,
      systolic: Number(systolicInput),
      diastolic: Number(diastolicInput),
      pulse: pulseInput ? Number(pulseInput) : undefined,
      conditionNote: conditionNote || 'Pencatatan mandiri',
    };
    setBpHistory([newLog, ...bpHistory]);
  };

  const handleSendChat = async (messageToSend?: string) => {
    const text = messageToSend || chatInput;
    if (!text.trim() || isChatLoading) return;

    const userMessage = {
      sender: 'user' as const,
      text: text.trim(),
      time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    };

    setChatMessages((prev) => [...prev, userMessage]);
    setChatInput('');
    setIsChatLoading(true);

    try {
      const response = await askChatbot(text.trim());
      const botMessage = {
        sender: 'bot' as const,
        text: response.answer || 'Informasi berhasil diterima.',
        time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      };
      setChatMessages((prev) => [...prev, botMessage]);
    } catch {
      // Validated Local Medical Fallback (based on InaSH Consensus & Clinical Pharmacy Guide)
      let reply = 'Obat antihipertensi harus dikonsumsi secara teratur sesuai resep dokter pada jam yang sama setiap hari. Jangan menghentikan obat secara mendadak meskipun tekanan darah Anda sudah terasa normal.';
      const q = text.toLowerCase();
      if (q.includes('amlodipin') || q.includes('amlodipine')) {
        reply = 'Amlodipine adalah obat golongan Calcium Channel Blocker (CCB) yang melebarkan pembuluh darah arteri. Umumnya diminum 1 kali sehari, sering disarankan pada malam hari. Efek samping umum yang tidak berbahaya adalah pembengkakan ringan pada mata kaki.';
      } else if (q.includes('captopril') || q.includes('kaptopril')) {
        reply = 'Captopril termasuk golongan ACE Inhibitor. Cara minum terbaik adalah dalam kondisi perut kosong (1 jam sebelum atau 2 jam sesudah makan). Efek samping khasnya adalah batuk kering tanpa dahak yang tidak berbahaya namun bila mengganggu dokter dapat menggantinya ke ARB.';
      } else if (q.includes('stop') || q.includes('berhenti') || q.includes('120/80')) {
        reply = 'Sangat TIDAK BOLEH menghentikan obat antihipertensi sendiri! Tekanan darah yang normal (120/80) tercapai KARENA obat sedang bekerja mengontrolnya. Menghentikan obat tiba-tiba dapat memicu rebound hypertension yang berbahaya bagi otak dan jantung.';
      } else if (q.includes('makanan') || q.includes('pantangan') || q.includes('garam') || q.includes('hindari')) {
        reply = 'Penderita hipertensi wajib membatasi asupan garam maksimal 1 sendok teh (2000 mg natrium) per hari. Hindari makanan kaleng, mi instan, ikan asin, jeroan, dan gorengan. Perbanyak sayuran hijau, pisang (kaya kalium), dan biji-bijian utuh (Diet DASH).';
      } else if (q.includes('diuretik') || q.includes('hct')) {
        reply = 'Obat diuretik seperti HCT membuang kelebihan garam dan air lewat urine. Wajib diminum pagi hari agar Anda tidak bolak-balik terbangun buang air kecil di malam hari.';
      }

      setChatMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: reply,
          time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const calculateQuizScore = () => {
    let correctCount = 0;
    EVALUATION_QUESTIONS.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correct) {
        correctCount++;
      }
    });
    return Math.round((correctCount / EVALUATION_QUESTIONS.length) * 100);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F4] text-[#27272A] font-sans antialiased selection:bg-[#ECFDF5] selection:text-[#2E5A44] relative pb-12">
      
      {/* =========================================================================
          NAVBAR: FLOATING PILL NAV (LIGHT MODE SAGE GREEN & SAND)
      ========================================================================== */}
      <div className="fixed top-4 inset-x-0 z-50 flex justify-center px-4">
        <nav className="w-full max-w-7xl backdrop-blur-md bg-white/90 border border-[#E2E8F0] rounded-full shadow-sm px-4 sm:px-6 py-2.5 flex items-center justify-between transition-all">
          
          {/* Logo TensiCare */}
          <div
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center space-x-2.5 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-full bg-[#ECFDF5] border border-[#2E5A44]/25 flex items-center justify-center text-[#2E5A44] transition-transform group-hover:scale-105">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                <path d="M12 9v4m-2-2h4" strokeWidth="2" />
              </svg>
            </div>
            <div>
              <span className="text-lg font-bold text-[#2E5A44] tracking-tight font-heading">TensiCare</span>
            </div>
          </div>

          {/* Desktop Navigation Menu Links */}
          <div className="hidden xl:flex items-center space-x-1 text-[13px] font-medium text-[#52525B]">
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="px-3 py-1.5 rounded-full hover:text-[#2E5A44] hover:bg-[#ECFDF5] transition">
              Beranda
            </button>
            <button onClick={() => scrollTo('modul-mengenal')} className="px-3 py-1.5 rounded-full hover:text-[#2E5A44] hover:bg-[#ECFDF5] transition">
              Mengenal Hipertensi
            </button>
            <button onClick={() => scrollTo('modul-golongan-obat')} className="px-3 py-1.5 rounded-full hover:text-[#2E5A44] hover:bg-[#ECFDF5] transition">
              Golongan Obat
            </button>
            <button onClick={() => scrollTo('modul-panduan-dash')} className="px-3 py-1.5 rounded-full hover:text-[#2E5A44] hover:bg-[#ECFDF5] transition">
              Panduan Obat
            </button>
            <button onClick={() => scrollTo('modul-pantau-tensi')} className="px-3 py-1.5 rounded-full hover:text-[#2E5A44] hover:bg-[#ECFDF5] transition">
              Pantau Tensi
            </button>
            <button onClick={() => scrollTo('modul-chatbot-ai')} className="px-3 py-1.5 rounded-full hover:text-[#2E5A44] hover:bg-[#ECFDF5] transition">
              Chatbot AI
            </button>
            <button onClick={() => scrollTo('modul-evaluasi')} className="px-3 py-1.5 rounded-full hover:text-[#2E5A44] hover:bg-[#ECFDF5] transition">
              Evaluasi
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {onDesignSystemClick && (
              <button
                onClick={onDesignSystemClick}
                className="hidden sm:inline-flex px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#2E5A44] bg-[#ECFDF5] hover:bg-[#D1FAE5] border border-[#2E5A44]/25 transition"
              >
                🎨 Desain UI/UX
              </button>
            )}

            {onAdminClick && (
              <button
                onClick={onAdminClick}
                className="hidden sm:inline-flex px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#52525B] hover:text-[#2E5A44] hover:bg-[#ECFDF5] border border-[#E2E8F0] transition"
              >
                Portal Admin
              </button>
            )}

            <button
              onClick={() => scrollTo('modul-mengenal')}
              className="px-4 sm:px-5 py-2 rounded-full bg-[#2E5A44] hover:bg-[#234534] text-white text-xs sm:text-sm font-semibold shadow-sm transition transform hover:-translate-y-0.5"
            >
              Mulai Belajar &rarr;
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-full hover:bg-neutral-100 text-[#52525B]"
              aria-label="Menu"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </nav>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed top-20 inset-x-4 z-40 xl:hidden bg-white/95 backdrop-blur-xl border border-[#E2E8F0] rounded-2xl p-4 shadow-lg space-y-1.5 text-sm font-medium text-[#27272A]">
          <button onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setMobileMenuOpen(false); }} className="block w-full text-left px-3 py-2 rounded-lg hover:bg-[#ECFDF5] hover:text-[#2E5A44]">
            Beranda
          </button>
          <button onClick={() => scrollTo('modul-mengenal')} className="block w-full text-left px-3 py-2 rounded-lg hover:bg-[#ECFDF5] hover:text-[#2E5A44]">
            Mengenal Hipertensi Secara Mendalam
          </button>
          <button onClick={() => scrollTo('modul-golongan-obat')} className="block w-full text-left px-3 py-2 rounded-lg hover:bg-[#ECFDF5] hover:text-[#2E5A44]">
            Ensiklopedia 6 Golongan Obat
          </button>
          <button onClick={() => scrollTo('modul-panduan-dash')} className="block w-full text-left px-3 py-2 rounded-lg hover:bg-[#ECFDF5] hover:text-[#2E5A44]">
            Panduan Kepatuhan & Diet DASH
          </button>
          <button onClick={() => scrollTo('modul-pantau-tensi')} className="block w-full text-left px-3 py-2 rounded-lg hover:bg-[#ECFDF5] hover:text-[#2E5A44]">
            Pantau Kesehatan (Tracker Tensi)
          </button>
          <button onClick={() => scrollTo('modul-chatbot-ai')} className="block w-full text-left px-3 py-2 rounded-lg hover:bg-[#ECFDF5] hover:text-[#2E5A44]">
            Chatbot Edukasi AI (RAG)
          </button>
          <button onClick={() => scrollTo('modul-evaluasi')} className="block w-full text-left px-3 py-2 rounded-lg hover:bg-[#ECFDF5] hover:text-[#2E5A44]">
            Evaluasi Pengetahuan (Pre-Test / Post-Test)
          </button>
          {onAdminClick && (
            <div className="pt-2 border-t border-[#E2E8F0]">
              <button onClick={() => { onAdminClick(); setMobileMenuOpen(false); }} className="block w-full text-left px-3 py-2 text-xs font-semibold text-[#2E5A44] hover:bg-[#ECFDF5] rounded-lg">
                Portal Admin & Peneliti &rarr;
              </button>
            </div>
          )}
        </div>
      )}

      {/* =========================================================================
          HERO SECTION INFORMATIF & SIMULASI TENSIMETER DIGITAL
      ========================================================================== */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading & Key Value Proposition */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] border border-[#2E5A44]/20 text-[#2E5A44] text-xs sm:text-sm font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse" />
              <span>Platform Edukasi Hipertensi Berbasis AI</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#27272A] leading-[1.12] mb-6 font-heading">
              Kenali Hipertensi, <br />
              <span className="text-[#2E5A44]">Pahami Obatnya.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#52525B] max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed mb-8">
              Kelola tekanan darah dengan panduan obat tervalidasi, pemantauan mandiri berkala, dan asisten edukasi cerdas berbasis pedoman klinis resmi.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-10">
              <button
                onClick={() => scrollTo('modul-mengenal')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#2E5A44] hover:bg-[#234534] text-white font-semibold text-sm sm:text-base shadow-sm hover:shadow-md transition transform hover:-translate-y-0.5"
              >
                Mulai Belajar &rarr;
              </button>
              <button
                onClick={() => scrollTo('modul-pantau-tensi')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white hover:bg-neutral-50 border border-[#E2E8F0] text-[#2E5A44] font-semibold text-sm sm:text-base shadow-xs transition"
              >
                Cek Tekanan Darah
              </button>
            </div>

            {/* 6 Quick Access Cards to Modules */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-w-xl mx-auto lg:mx-0 text-left">
              {[
                { title: '1. Mengenal Hipertensi', target: 'modul-mengenal', icon: '❤️' },
                { title: '2. Golongan Obat', target: 'modul-golongan-obat', icon: '💊' },
                { title: '3. Aturan Minum & DASH', target: 'modul-panduan-dash', icon: '🥗' },
                { title: '4. Tracker Mandiri', target: 'modul-pantau-tensi', icon: '📊' },
                { title: '5. Tanya Chatbot AI', target: 'modul-chatbot-ai', icon: '🤖' },
                { title: '6. Evaluasi Kuis', target: 'modul-evaluasi', icon: '📝' },
              ].map((mod, idx) => (
                <button
                  key={idx}
                  onClick={() => scrollTo(mod.target)}
                  className="p-2.5 rounded-xl bg-white hover:bg-[#ECFDF5] border border-[#E2E8F0] hover:border-[#2E5A44]/30 transition flex items-center space-x-2 text-xs font-semibold text-[#27272A] shadow-2xs group"
                >
                  <span className="text-sm">{mod.icon}</span>
                  <span className="truncate group-hover:text-[#2E5A44]">{mod.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Digital Sphygmomanometer & Silent Killer Key Points */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Tensimeter Card */}
            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 shadow-sm hover:shadow-md transition">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E2E8F0]">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A] animate-ping" />
                  <span className="text-xs font-bold uppercase tracking-wider text-[#2E5A44]">Tensimeter Digital Interaktif</span>
                </div>
                <span className="text-[11px] font-mono text-[#52525B]">Faskes & Mandiri</span>
              </div>

              <div className="text-center py-4 bg-[#F7F7F4] rounded-xl border border-[#E2E8F0] mb-4">
                <div className="text-4xl sm:text-5xl font-extrabold text-[#2E5A44] tracking-tight font-heading">
                  120<span className="text-2xl text-[#52525B]">/</span>80
                </div>
                <div className="text-xs text-[#52525B] font-medium mt-1">
                  mmHg &bull; Nadi: 72 bpm (Normal)
                </div>
                <div className="inline-block mt-3 px-3 py-1 rounded-full text-xs font-bold text-[#16A34A] bg-[#DCFCE7] border border-[#16A34A]/20">
                  &check; Batas Tekanan Darah Normal Ideal
                </div>
              </div>

              <p className="text-xs text-[#52525B] leading-relaxed">
                <strong className="text-[#27272A]">Catatan Medis:</strong> Sistolik (&lt;120) mengukur desakan darah saat jantung berkontraksi, Diastolik (&lt;80) saat jantung berelaksasi.
              </p>
            </div>

            {/* Silent Killer Key Point Card */}
            <div className="rounded-2xl bg-[#ECFDF5] border border-[#2E5A44]/20 p-5 shadow-2xs">
              <div className="flex items-start space-x-3">
                <div className="text-xl">⚠️</div>
                <div>
                  <h4 className="text-sm font-bold text-[#2E5A44] mb-1 font-heading">
                    Mengapa Hipertensi Disebut "The Silent Killer"?
                  </h4>
                  <p className="text-xs text-[#27272A] leading-relaxed">
                    Lebih dari <strong>70% penderita hipertensi tidak bergejala</strong> di stadium awal. Tanpa konsumsi obat dan pola hidup yang tepat, tekanan tinggi merusak pembuluh darah secara senyap dan dapat memicu stroke, serangan jantung, serta gagal ginjal secara mendadak.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          MODUL 1: MENGENAL HIPERTENSI SECARA MENDALAM (TABS & ACCORDION)
      ========================================================================== */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="modul-mengenal">
        
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2E5A44] bg-[#ECFDF5] px-3.5 py-1 rounded-full border border-[#2E5A44]/20">
            Modul Edukasi 1
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#27272A] tracking-tight mt-3 mb-3 font-heading">
            Mengenal Hipertensi Secara Mendalam
          </h2>
          <p className="text-sm sm:text-base text-[#52525B]">
            Pelajari klasifikasi tekanan darah resmi, faktor risiko yang perlu diwaspadai, dan tanda komplikasi organ.
          </p>
        </div>

        {/* Tab Navigation Controls */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1.5 rounded-full bg-white border border-[#E2E8F0] shadow-2xs space-x-1">
            {[
              { id: 'klasifikasi', label: '1. Klasifikasi Tekanan Darah' },
              { id: 'faktor', label: '2. Penyebab & Faktor Risiko' },
              { id: 'gejala', label: '3. Gejala & Komplikasi' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setModul1Tab(tab.id as any)}
                className={`px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-semibold transition ${
                  modul1Tab === tab.id
                    ? 'bg-[#2E5A44] text-white shadow-xs'
                    : 'text-[#52525B] hover:text-[#27272A] hover:bg-neutral-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Pengertian & Klasifikasi Tekanan Darah */}
        {modul1Tab === 'klasifikasi' && (
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-sm">
            <div className="max-w-3xl mb-6">
              <h3 className="text-xl font-bold text-[#27272A] mb-2 font-heading">
                Apa Sebenarnya Tekanan Darah Tinggi Itu?
              </h3>
              <p className="text-sm text-[#52525B] leading-relaxed">
                Hipertensi adalah kondisi saat tekanan darah di dalam pembuluh darah arteri menetap di atas batas normal. Bayangkan selang air yang dialiri air dengan tekanan terlampau kuat; lambat laun dinding selang akan meregang, menebal, dan berisiko bocor atau pecah.
              </p>
            </div>

            {/* Klasifikasi Table with Standard Color Codes */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-[#F7F7F4] border-b border-[#E2E8F0] text-[#52525B]">
                    <th className="py-3 px-4 font-bold">Kategori Tekanan Darah</th>
                    <th className="py-3 px-4 font-bold">Tekanan Sistolik</th>
                    <th className="py-3 px-4 font-bold">Tekanan Diastolik</th>
                    <th className="py-3 px-4 font-bold">Tindakan Klinis yang Dianjurkan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  <tr className="hover:bg-neutral-50">
                    <td className="py-3 px-4 font-bold text-[#16A34A] flex items-center space-x-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A]" />
                      <span>Normal</span>
                    </td>
                    <td className="py-3 px-4 font-mono">&lt; 120 mmHg</td>
                    <td className="py-3 px-4 font-mono">&lt; 80 mmHg</td>
                    <td className="py-3 px-4 text-[#52525B]">Pertahankan pola hidup sehat dan cek tensi minimal 1 kali setahun.</td>
                  </tr>
                  <tr className="hover:bg-neutral-50">
                    <td className="py-3 px-4 font-bold text-[#D97706] flex items-center space-x-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#D97706]" />
                      <span>Pra-hipertensi</span>
                    </td>
                    <td className="py-3 px-4 font-mono">120 - 139 mmHg</td>
                    <td className="py-3 px-4 font-mono">80 - 89 mmHg</td>
                    <td className="py-3 px-4 text-[#52525B]">Intervensi gaya hidup: kurangi garam, olahraga, dan cek tensi tiap 3 bulan.</td>
                  </tr>
                  <tr className="hover:bg-neutral-50">
                    <td className="py-3 px-4 font-bold text-[#E11D48] flex items-center space-x-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#E11D48]" />
                      <span>Hipertensi Stadium 1</span>
                    </td>
                    <td className="py-3 px-4 font-mono">140 - 159 mmHg</td>
                    <td className="py-3 px-4 font-mono">90 - 99 mmHg</td>
                    <td className="py-3 px-4 text-[#52525B]">Modifikasi gaya hidup + konsultasi dokter untuk memulai 1 jenis obat antihipertensi.</td>
                  </tr>
                  <tr className="hover:bg-neutral-50">
                    <td className="py-3 px-4 font-bold text-[#9F1239] flex items-center space-x-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#9F1239]" />
                      <span>Hipertensi Stadium 2</span>
                    </td>
                    <td className="py-3 px-4 font-mono">≥ 160 mmHg</td>
                    <td className="py-3 px-4 font-mono">≥ 100 mmHg</td>
                    <td className="py-3 px-4 text-[#52525B]">Kombinasi 2 macam obat antihipertensi sesuai resep dokter dan pengawasan ketat.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-4 p-3 rounded-xl bg-[#ECFDF5] border border-[#2E5A44]/20 text-xs text-[#2E5A44] flex items-center justify-between">
              <span>*Sumber: Konsensus Diagnosis & Penatalaksanaan Hipertensi InaSH (Perhimpunan Dokter Hipertensi Indonesia)</span>
              <button onClick={() => scrollTo('modul-pantau-tensi')} className="font-semibold underline">
                Catat Tekanan Darah Anda &rarr;
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: Penyebab & Faktor Risiko + Interactive Self-Check */}
        {modul1Tab === 'faktor' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-sm">
              <h3 className="text-xl font-bold text-[#27272A] mb-4 font-heading">
                Faktor Risiko Hipertensi
              </h3>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#F7F7F4] border border-[#E2E8F0]">
                  <h4 className="font-bold text-sm text-[#2E5A44] mb-2">1. Faktor yang Tidak Dapat Diubah:</h4>
                  <ul className="text-xs text-[#52525B] space-y-1.5 list-disc list-inside">
                    <li><strong>Usia:</strong> Risiko meningkat seiring usia &gt;40 tahun karena kekakuan alami pembuluh darah.</li>
                    <li><strong>Genetika:</strong> Memiliki orang tua atau saudara kandung dengan riwayat hipertensi.</li>
                    <li><strong>Jenis Kelamin:</strong> Pria lebih dini berisiko, wanita meningkat pasca-menopause.</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-[#F7F7F4] border border-[#E2E8F0]">
                  <h4 className="font-bold text-sm text-[#2E5A44] mb-2">2. Faktor Gaya Hidup (Dapat Dimodifikasi):</h4>
                  <ul className="text-xs text-[#52525B] space-y-1.5 list-disc list-inside">
                    <li><strong>Asupan Garam Berlebih:</strong> Mengonsumsi lebih dari 1 sendok teh garam (2000 mg natrium) per hari.</li>
                    <li><strong>Kelebihan Berat Badan (Obesitas):</strong> Menambah beban kerja pompa jantung ke seluruh jaringan.</li>
                    <li><strong>Kurang Gerak Fisik:</strong> Meningkatkan resistensi pembuluh darah tepi.</li>
                    <li><strong>Merokok & Alkohol:</strong> Nikotin memicu penyempitan arteri secara seketika.</li>
                    <li><strong>Stres Kronis:</strong> Memacu pelepasan hormon adrenalin yang menaikkan tensi.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Interactive Self-Checklist */}
            <div className="lg:col-span-5 rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 mb-3">
                  <span className="text-lg">📋</span>
                  <h4 className="font-bold text-base text-[#27272A] font-heading">Cek Risiko Mandiri Anda</h4>
                </div>
                <p className="text-xs text-[#52525B] mb-4">
                  Centang kondisi di bawah ini yang sesuai dengan keseharian Anda:
                </p>

                <div className="space-y-2 text-xs">
                  {[
                    'Berusia 40 tahun atau lebih',
                    'Ada anggota keluarga menderita hipertensi',
                    'Sering mengonsumsi mi instan, gorengan, atau makanan asin',
                    'Jarang berolahraga (kurang dari 150 menit/minggu)',
                    'Memiliki berat badan berlebih atau lingkar perut lebar',
                    'Sering mengalami stres kerja / kurang tidur (<6 jam)',
                  ].map((risk, idx) => (
                    <label
                      key={idx}
                      className="flex items-center space-x-2.5 p-2.5 rounded-xl bg-[#F7F7F4] border border-[#E2E8F0] cursor-pointer hover:bg-[#ECFDF5] transition"
                    >
                      <input
                        type="checkbox"
                        checked={!!userRiskChecklist[idx]}
                        onChange={(e) =>
                          setUserRiskChecklist({ ...userRiskChecklist, [idx]: e.target.checked })
                        }
                        className="rounded text-[#2E5A44] focus:ring-[#2E5A44]"
                      />
                      <span className="text-[#27272A]">{risk}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E2E8F0] text-xs">
                {Object.values(userRiskChecklist).filter(Boolean).length >= 3 ? (
                  <div className="p-2.5 rounded-xl bg-[#FEF3C7] text-[#D97706] font-semibold border border-[#D97706]/20">
                    ⚠️ Anda memiliki {Object.values(userRiskChecklist).filter(Boolean).length} faktor risiko. Dianjurkan rutin periksa tensi!
                  </div>
                ) : (
                  <div className="p-2.5 rounded-xl bg-[#DCFCE7] text-[#16A34A] font-semibold border border-[#16A34A]/20">
                    &check; Tetap jaga gaya hidup sehat dan batasi asupan garam dapur.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Gejala & Komplikasi Jangka Panjang */}
        {modul1Tab === 'gejala' && (
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Gejala Waspada */}
              <div>
                <h3 className="text-lg font-bold text-[#27272A] mb-3 font-heading flex items-center space-x-2">
                  <span>🚨</span>
                  <span>Tanda & Gejala yang Perlu Diwaspadai</span>
                </h3>
                <p className="text-xs text-[#52525B] mb-4">
                  Meskipun sering asimtomatik, jika tekanan darah melonjak tinggi, tubuh dapat memberikan sinyal berikut:
                </p>
                <div className="space-y-2.5 text-xs">
                  {[
                    { symptom: 'Sakit Kepala Menekan', desc: 'Terutama di tengkuk atau belakang kepala di pagi hari' },
                    { symptom: 'Pusing & Vertigo', desc: 'Sensasi melayang atau ruangan terasa berputar' },
                    { symptom: 'Penglihatan Kabur', desc: 'Akibat penyempitan pembuluh darah di retina mata' },
                    { symptom: 'Nyeri Dada & Sesak', desc: 'Tanda beban kerja pompa jantung terlampau berat' },
                    { symptom: 'Telinga Berdenging (Tinnitus)', desc: 'Suara mendenging akibat aliran darah bertekanan tinggi' },
                  ].map((s, i) => (
                    <div key={i} className="p-3 rounded-xl bg-[#F7F7F4] border border-[#E2E8F0]">
                      <div className="font-bold text-[#27272A]">{s.symptom}</div>
                      <div className="text-[11px] text-[#52525B]">{s.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Komplikasi Organ Target */}
              <div>
                <h3 className="text-lg font-bold text-[#27272A] mb-3 font-heading flex items-center space-x-2">
                  <span>💔</span>
                  <span>Komplikasi Organ Vital Jangka Panjang</span>
                </h3>
                <p className="text-xs text-[#52525B] mb-4">
                  Dampak fatal apabila tekanan darah tidak dikendalikan dengan obat teratur:
                </p>
                <div className="space-y-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-[#FFE4E6] border border-[#E11D48]/20">
                    <span className="font-bold text-[#E11D48] block">1. Otak: Stroke Iskemik & Perdarahan</span>
                    <span className="text-[11px] text-[#52525B]">Penyumbatan atau pecahnya pembuluh darah otak yang menyebabkan kelumpuhan hingga kematian.</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#FFE4E6] border border-[#E11D48]/20">
                    <span className="font-bold text-[#E11D48] block">2. Jantung: Penyakit Jantung Koroner & Gagal Jantung</span>
                    <span className="text-[11px] text-[#52525B]">Penebalan otot bilik jantung kiri dan penyumbatan arteri koroner.</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#FFE4E6] border border-[#E11D48]/20">
                    <span className="font-bold text-[#E11D48] block">3. Ginjal: Gagal Ginjal Kronis</span>
                    <span className="text-[11px] text-[#52525B]">Kerusakan saringan ginjal (glomerulus) yang berujung pada keharusan cuci darah (hemodialisis).</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#FFE4E6] border border-[#E11D48]/20">
                    <span className="font-bold text-[#E11D48] block">4. Mata: Retinopati Hipertensi</span>
                    <span className="text-[11px] text-[#52525B]">Kerusakan retina mata yang dapat memicu kebutaan permanen.</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

      </section>

      {/* =========================================================================
          MODUL 2: ENSIKLOPEDIA 6 GOLONGAN OBAT ANTIHIPERTENSI (DETAIL MODAL)
      ========================================================================== */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="modul-golongan-obat">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2E5A44] bg-[#ECFDF5] px-3.5 py-1 rounded-full border border-[#2E5A44]/20">
            Modul Edukasi 2
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#27272A] tracking-tight mt-3 mb-3 font-heading">
            Ensiklopedia 6 Golongan Obat Antihipertensi
          </h2>
          <p className="text-sm sm:text-base text-[#52525B]">
            Klik pada setiap golongan obat untuk membuka informasi klinis lengkap: mekanisme kerja, aturan waktu minum, dan efek samping.
          </p>
        </div>

        {/* 6 Drug Class Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DRUG_DETAILS.map((drug) => (
            <div
              key={drug.id}
              onClick={() => setSelectedDrugModal(drug)}
              className="rounded-2xl bg-white border border-[#E2E8F0] p-6 shadow-sm hover:shadow-md hover:border-[#2E5A44]/40 cursor-pointer transition flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold text-[#2E5A44] bg-[#ECFDF5] border border-[#2E5A44]/20">
                    {drug.badge}
                  </span>
                  <span className="text-xs text-[#52525B] group-hover:text-[#2E5A44] transition">&rarr; Buka Detail</span>
                </div>

                <h3 className="text-lg font-bold text-[#27272A] group-hover:text-[#2E5A44] transition mb-1 font-heading">
                  {drug.name.split(' (')[0]}
                </h3>
                <p className="text-xs text-[#52525B] mb-4">{drug.subname}</p>

                <div className="p-3 rounded-xl bg-[#F7F7F4] border border-[#E2E8F0] mb-3">
                  <span className="text-[11px] font-semibold text-[#52525B] block mb-1">Contoh Obat Resep:</span>
                  <span className="text-xs font-bold text-[#27272A]">{drug.examples.join(', ')}</span>
                </div>

                <p className="text-xs text-[#52525B] line-clamp-3 leading-relaxed mb-4">
                  {drug.mechanism}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#2E5A44] font-semibold">
                <span>Aturan Minum & Efek Samping</span>
                <span>Lihat Panduan &rarr;</span>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* =========================================================================
          MODAL DETAIL GOLONGAN OBAT (INTERAKTIF)
      ========================================================================== */}
      {selectedDrugModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-[#E2E8F0] max-h-[90vh] overflow-y-auto">
            
            {/* Header Modal */}
            <div className="flex items-start justify-between pb-4 mb-4 border-b border-[#E2E8F0]">
              <div>
                <span className="px-3 py-1 rounded-full text-xs font-bold text-[#2E5A44] bg-[#ECFDF5] border border-[#2E5A44]/20 mb-2 inline-block">
                  {selectedDrugModal.badge}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#27272A] font-heading">
                  {selectedDrugModal.name}
                </h3>
                <p className="text-xs text-[#52525B]">{selectedDrugModal.subname}</p>
              </div>
              <button
                onClick={() => setSelectedDrugModal(null)}
                className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-600 text-lg font-bold"
              >
                &times;
              </button>
            </div>

            {/* Modal Body Content */}
            <div className="space-y-4 text-xs sm:text-sm">
              
              {/* Contoh Obat */}
              <div className="p-3.5 rounded-xl bg-[#F7F7F4] border border-[#E2E8F0]">
                <strong className="text-[#2E5A44] block mb-1">Contoh Obat Generik Umum:</strong>
                <span className="text-[#27272A] font-semibold">{selectedDrugModal.examples.join(', ')}</span>
              </div>

              {/* Cara Kerja */}
              <div>
                <strong className="text-[#27272A] block mb-1">Bagaimana Obat Ini Bekerja?</strong>
                <p className="text-[#52525B] leading-relaxed text-xs sm:text-[13px]">
                  {selectedDrugModal.mechanism}
                </p>
              </div>

              {/* Aturan Waktu Minum */}
              <div className="p-3.5 rounded-xl bg-[#ECFDF5] border border-[#2E5A44]/20">
                <strong className="text-[#2E5A44] block mb-1">Aturan Waktu Minum yang Tepat:</strong>
                <p className="text-[#27272A] text-xs sm:text-[13px] leading-relaxed">
                  {selectedDrugModal.timing}
                </p>
              </div>

              {/* Efek Samping & Tips */}
              <div>
                <strong className="text-[#27272A] block mb-1">Efek Samping yang Perlu Diwaspadai:</strong>
                <ul className="list-disc list-inside space-y-1 text-xs text-[#52525B]">
                  {selectedDrugModal.sideEffects.map((ef, i) => (
                    <li key={i}>{ef}</li>
                  ))}
                </ul>
              </div>

              {/* Tips Khusus Pasien */}
              <div>
                <strong className="text-[#27272A] block mb-1">Tips Pasien:</strong>
                <ul className="list-disc list-inside space-y-1 text-xs text-[#52525B]">
                  {selectedDrugModal.tips.map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              </div>

              {/* Peringatan / Kontraindikasi */}
              <div className="p-3 rounded-xl bg-[#FFE4E6] border border-[#E11D48]/20 text-xs text-[#E11D48]">
                <strong>Peringatan Penting:</strong> {selectedDrugModal.contraindications}
              </div>

            </div>

            {/* Footer Modal */}
            <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex justify-end">
              <button
                onClick={() => setSelectedDrugModal(null)}
                className="px-6 py-2.5 rounded-xl bg-[#2E5A44] hover:bg-[#234534] text-white text-xs font-semibold transition"
              >
                Tutup Panduan
              </button>
            </div>

          </div>
        </div>
      )}

      {/* =========================================================================
          MODUL 3: PANDUAN PENGGUNAAN OBAT & POLA HIDUP SEHAT (DIET DASH)
      ========================================================================== */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="modul-panduan-dash">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2E5A44] bg-[#ECFDF5] px-3.5 py-1 rounded-full border border-[#2E5A44]/20">
            Modul Edukasi 3
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#27272A] tracking-tight mt-3 mb-3 font-heading">
            Panduan Kepatuhan Obat & Pola Hidup Sehat
          </h2>
          <p className="text-sm sm:text-base text-[#52525B]">
            Kombinasi obat yang tepat dan pola makan DASH terbukti secara klinis melipatgandakan kestabilan tekanan darah.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Left Column: 4 Pilar Kepatuhan Minum Obat */}
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-sm">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#2E5A44] flex items-center justify-center text-lg font-bold">
                🛡️
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#27272A] font-heading">4 Pilar Kepatuhan Minum Obat</h3>
                <p className="text-xs text-[#52525B]">Prinsip mutlak agar pengobatan efektif dan aman</p>
              </div>
            </div>

            <div className="space-y-4 text-xs">
              
              <div className="p-4 rounded-xl bg-[#F7F7F4] border border-[#E2E8F0] flex items-start space-x-3.5">
                <span className="w-7 h-7 rounded-full bg-[#2E5A44] text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
                  1
                </span>
                <div>
                  <h4 className="font-bold text-sm text-[#27272A] mb-1">Sesuai Resep Dokter</h4>
                  <p className="text-[#52525B] leading-relaxed">
                    Minum hanya obat yang diresepkan khusus untuk Anda. Jangan pernah meminjam atau meminum obat milik orang lain meskipun memiliki keluhan tensi yang sama.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F7F7F4] border border-[#E2E8F0] flex items-start space-x-3.5">
                <span className="w-7 h-7 rounded-full bg-[#2E5A44] text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
                  2
                </span>
                <div>
                  <h4 className="font-bold text-sm text-[#27272A] mb-1">Konsistensi Jam Minum Setiap Hari</h4>
                  <p className="text-[#52525B] leading-relaxed">
                    Pilih jam tertentu (misal: setiap jam 07.00 pagi atau jam 20.00 malam) agar kadar obat di pembuluh darah selalu stabil 24 jam. Pasang alarm harian di ponsel.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F7F7F4] border border-[#E2E8F0] flex items-start space-x-3.5">
                <span className="w-7 h-7 rounded-full bg-[#2E5A44] text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
                  3
                </span>
                <div>
                  <h4 className="font-bold text-sm text-[#27272A] mb-1">Dilarang Menghentikan Obat Sendiri</h4>
                  <p className="text-[#52525B] leading-relaxed">
                    Meskipun tensimeter menunjukkan angka 120/80 mmHg, obat tetap harus diminum. Menghentikan obat tiba-tiba memicu lonjakan tekanan darah berbahaya (rebound).
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F7F7F4] border border-[#E2E8F0] flex items-start space-x-3.5">
                <span className="w-7 h-7 rounded-full bg-[#2E5A44] text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
                  4
                </span>
                <div>
                  <h4 className="font-bold text-sm text-[#27272A] mb-1">Aturan Jika Lupa Minum Obat</h4>
                  <p className="text-[#52525B] leading-relaxed">
                    Segera minum begitu ingat. Namun jika waktu sudah dekat dengan jadwal dosis berikutnya, lewati dosis yang terlupa dan lanjutkan jadwal normal. <strong>JANGAN DOBEL DOSIS!</strong>
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Panduan Gaya Hidup Sehat & Diet DASH */}
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#2E5A44] flex items-center justify-center text-lg font-bold">
                🥗
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#27272A] font-heading">Pola Makan DASH & Gaya Hidup</h3>
                <p className="text-xs text-[#52525B]">Dietary Approaches to Stop Hypertension</p>
              </div>
            </div>

            {/* Batas Garam Banner */}
            <div className="p-4 rounded-xl bg-[#FEF3C7] border border-[#D97706]/30 text-xs text-[#27272A]">
              <strong className="text-[#D97706] block text-sm mb-1">Batas Konsumsi Garam Harian:</strong>
              Maksimal <strong>1 sendok teh (5 gram garam dapur atau 2000 mg natrium)</strong> per hari untuk seluruh makanan dan masakan Anda.
            </div>

            {/* Makanan Dianjurkan vs Dibatasi */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-[#DCFCE7] border border-[#16A34A]/20">
                <span className="font-bold text-[#16A34A] block mb-2">&check; Makanan Dianjurkan (DASH)</span>
                <ul className="space-y-1 text-[#27272A]">
                  <li>&bull; Sayuran hijau: bayam, brokoli</li>
                  <li>&bull; Buah tinggi kalium: pisang, melon</li>
                  <li>&bull; Biji-bijian utuh: nasi merah, oatmeal</li>
                  <li>&bull; Protein rendah lemak: ikan, tempe, tahu</li>
                </ul>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FFE4E6] border border-[#E11D48]/20">
                <span className="font-bold text-[#E11D48] block mb-2">&times; Makanan Dibatasi / Hindari</span>
                <ul className="space-y-1 text-[#27272A]">
                  <li>&bull; Makanan asin: ikan asin, kerupuk</li>
                  <li>&bull; Makanan olahan: mi instan, kalengan</li>
                  <li>&bull; Lemak jenuh: jeroan, santan kental</li>
                  <li>&bull; Makanan cepat saji (fast food)</li>
                </ul>
              </div>
            </div>

            {/* Aktivitas Fisik */}
            <div className="p-4 rounded-xl bg-[#F7F7F4] border border-[#E2E8F0] text-xs">
              <strong className="text-[#2E5A44] block mb-1">Aktivitas Fisik yang Dianjurkan:</strong>
              <p className="text-[#52525B] leading-relaxed">
                Olahraga aerobik intensitas sedang seperti jalan kaki santai, bersepeda, atau senam lansia minimal <strong>30 menit sehari, 5 hari per minggu</strong>. Hindari angkat beban yang terlalu berat.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          MODUL 4: PANTAU KESEHATAN (BLOOD PRESSURE TRACKER & RIWAYAT)
      ========================================================================== */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="modul-pantau-tensi">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2E5A44] bg-[#ECFDF5] px-3.5 py-1 rounded-full border border-[#2E5A44]/20">
            Modul Edukasi 4
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#27272A] tracking-tight mt-3 mb-3 font-heading">
            Pantau Kesehatan (Tracker Tekanan Darah Mandiri)
          </h2>
          <p className="text-sm sm:text-base text-[#52525B]">
            Catat hasil pengukuran harian Anda untuk melihat tren kestabilan tekanan darah dan deteksi dini lonjakan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Form Pencatatan Mandiri (Left Column) */}
          <div className="lg:col-span-5 rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-sm">
            <div className="flex items-center justify-between pb-3 mb-5 border-b border-[#E2E8F0]">
              <h3 className="text-lg font-bold text-[#27272A] font-heading">Form Catat Tensi</h3>
              <button
                onClick={() => setShowMeasureGuide(true)}
                className="text-xs font-semibold text-[#2E5A44] hover:underline"
              >
                Panduan Pengukuran &rarr;
              </button>
            </div>

            <form onSubmit={handleSaveBpLog} className="space-y-4 text-xs">
              <div>
                <label className="block font-medium text-[#52525B] mb-1">Tanggal Pengukuran</label>
                <input
                  type="date"
                  value={bpDate}
                  onChange={(e) => setBpDate(e.target.value)}
                  className="w-full bg-[#F7F7F4] border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs text-[#27272A] outline-none focus:border-[#2E5A44]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-[#52525B] mb-1">Sistolik (mmHg)</label>
                  <input
                    type="number"
                    value={systolicInput}
                    onChange={(e) => setSystolicInput(e.target.value ? Number(e.target.value) : '')}
                    placeholder="Contoh: 120"
                    className="w-full bg-[#F7F7F4] border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs text-[#27272A] outline-none focus:border-[#2E5A44]"
                    required
                  />
                </div>
                <div>
                  <label className="block font-medium text-[#52525B] mb-1">Diastolik (mmHg)</label>
                  <input
                    type="number"
                    value={diastolicInput}
                    onChange={(e) => setDiastolicInput(e.target.value ? Number(e.target.value) : '')}
                    placeholder="Contoh: 80"
                    className="w-full bg-[#F7F7F4] border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs text-[#27272A] outline-none focus:border-[#2E5A44]"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium text-[#52525B] mb-1">Denyut Nadi (bpm - opsional)</label>
                <input
                  type="number"
                  value={pulseInput}
                  onChange={(e) => setPulseInput(e.target.value ? Number(e.target.value) : '')}
                  placeholder="Contoh: 74"
                  className="w-full bg-[#F7F7F4] border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs text-[#27272A] outline-none focus:border-[#2E5A44]"
                />
              </div>

              <div>
                <label className="block font-medium text-[#52525B] mb-1">Catatan Kondisi</label>
                <input
                  type="text"
                  value={conditionNote}
                  onChange={(e) => setConditionNote(e.target.value)}
                  placeholder="Misal: Pagi hari sebelum minum obat / lelah setelah kerja"
                  className="w-full bg-[#F7F7F4] border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs text-[#27272A] outline-none focus:border-[#2E5A44]"
                />
              </div>

              {/* Status Preview */}
              {systolicInput && diastolicInput && (
                <div className={`p-3 rounded-xl ${getBpCategory(Number(systolicInput), Number(diastolicInput)).badge}`}>
                  <div className="font-bold">Status: {getBpCategory(Number(systolicInput), Number(diastolicInput)).label}</div>
                  <div className="text-[11px] mt-0.5">{getBpCategory(Number(systolicInput), Number(diastolicInput)).advice}</div>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-2.5 bg-[#2E5A44] hover:bg-[#234534] text-white font-semibold text-xs rounded-xl shadow-xs transition"
              >
                + Simpan Hasil Pengukuran
              </button>
            </form>
          </div>

          {/* Riwayat & Tren Grafik (Right Column) */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-sm">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E2E8F0]">
              <h3 className="text-lg font-bold text-[#27272A] font-heading">Riwayat & Tren Tekanan Darah</h3>
              <span className="text-xs text-[#52525B]">{bpHistory.length} catatan tersimpan</span>
            </div>

            {/* Simple Visual SVG Chart */}
            <div className="p-4 rounded-xl bg-[#F7F7F4] border border-[#E2E8F0] mb-5">
              <div className="text-[11px] font-bold text-[#52525B] mb-2">GRAFIK TREN SISTOLIK & DIASTOLIK TERAKHIR:</div>
              <div className="h-28 flex items-end justify-around gap-2 pt-4 border-b border-[#E2E8F0]">
                {bpHistory.slice(0, 6).reverse().map((rec, i) => {
                  const sysHeight = Math.min(100, Math.max(20, (rec.systolic / 200) * 100));
                  const diaHeight = Math.min(100, Math.max(15, (rec.diastolic / 200) * 100));
                  return (
                    <div key={i} className="flex flex-col items-center space-y-1">
                      <div className="flex items-end space-x-1 h-20">
                        {/* Sistolik Bar */}
                        <div
                          style={{ height: `${sysHeight}%` }}
                          className="w-3 rounded-t-sm bg-[#2E5A44] transition-all"
                          title={`Sistolik: ${rec.systolic} mmHg`}
                        />
                        {/* Diastolik Bar */}
                        <div
                          style={{ height: `${diaHeight}%` }}
                          className="w-3 rounded-t-sm bg-[#16A34A] transition-all"
                          title={`Diastolik: ${rec.diastolic} mmHg`}
                        />
                      </div>
                      <span className="text-[9px] font-mono text-[#52525B]">{rec.date.slice(5)}</span>
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center justify-center space-x-6 text-[10px] text-[#52525B] mt-2">
                <span className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded-xs bg-[#2E5A44]" /><span>Sistolik</span></span>
                <span className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded-xs bg-[#16A34A]" /><span>Diastolik</span></span>
              </div>
            </div>

            {/* History List */}
            <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
              {bpHistory.map((rec) => {
                const cat = getBpCategory(rec.systolic, rec.diastolic);
                return (
                  <div
                    key={rec.id}
                    className="p-3 rounded-xl bg-[#F7F7F4] border border-[#E2E8F0] flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-[11px] text-[#52525B]">{rec.date}</span>
                        <span className="text-[10px] text-[#52525B] italic">&bull; {rec.conditionNote}</span>
                      </div>
                      <div className="text-sm font-extrabold text-[#27272A] mt-0.5">
                        {rec.systolic} / {rec.diastolic} <span className="text-[10px] font-normal text-[#52525B]">mmHg</span>
                        {rec.pulse && <span className="text-[11px] text-[#52525B] font-normal ml-3">Nadi: {rec.pulse} bpm</span>}
                      </div>
                    </div>
                    <div>
                      <span className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-bold ${cat.badge}`}>
                        {cat.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          MODAL PANDUAN PENGUKURAN TEKANAN DARAH MANDIRI
      ========================================================================== */}
      {showMeasureGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#E2E8F0]">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E2E8F0]">
              <h4 className="text-lg font-bold text-[#27272A] font-heading">
                Panduan Pengukuran Tekanan Darah yang Benar
              </h4>
              <button
                onClick={() => setShowMeasureGuide(false)}
                className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-600 text-lg font-bold"
              >
                &times;
              </button>
            </div>
            <ul className="space-y-3 text-xs text-[#52525B] leading-relaxed mb-6">
              <li className="flex items-start space-x-2.5">
                <span className="w-5 h-5 rounded-full bg-[#ECFDF5] text-[#2E5A44] flex items-center justify-center font-bold text-xs flex-shrink-0">1</span>
                <span><strong>Istirahat 5 Menit:</strong> Duduk tenang sebelum pengukuran. Hindari rokok, kafein (kopi/teh), dan olahraga berat 30 menit sebelumnya.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="w-5 h-5 rounded-full bg-[#ECFDF5] text-[#2E5A44] flex items-center justify-center font-bold text-xs flex-shrink-0">2</span>
                <span><strong>Posisi Duduk:</strong> Punggung bersandar tegak di kursi, kedua kaki menapak rata di lantai (jangan menyilangkan kaki).</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="w-5 h-5 rounded-full bg-[#ECFDF5] text-[#2E5A44] flex items-center justify-center font-bold text-xs flex-shrink-0">3</span>
                <span><strong>Posisi Manset:</strong> Pasang manset di lengan atas tanpa terhalang baju tebal, dengan ketinggian sejajar posisi jantung Anda.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="w-5 h-5 rounded-full bg-[#ECFDF5] text-[#2E5A44] flex items-center justify-center font-bold text-xs flex-shrink-0">4</span>
                <span><strong>Jangan Bergerak atau Berbicara:</strong> Tetap rileks dan tenang selama alat tensimeter digital bekerja mengukur.</span>
              </li>
            </ul>
            <button
              onClick={() => setShowMeasureGuide(false)}
              className="w-full py-2.5 bg-[#2E5A44] hover:bg-[#234534] text-white font-semibold text-xs rounded-xl transition"
            >
              Saya Mengerti
            </button>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODUL 5: CHATBOT AI TENSICARE (TERHUBUNG KE BACKEND RAG)
      ========================================================================== */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto" id="modul-chatbot-ai">
        
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2E5A44] bg-[#ECFDF5] px-3.5 py-1 rounded-full border border-[#2E5A44]/20">
            Modul Edukasi 5
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#27272A] tracking-tight mt-3 mb-2 font-heading">
            Chatbot Edukasi AI TensiCare
          </h2>
          <p className="text-sm sm:text-base text-[#52525B]">
            Tanya jawab seputar obat antihipertensi, aturan minum, dan penanganan efek samping secara instan.
          </p>
        </div>

        {/* Chatbot Room Surface */}
        <div className="rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-sm">
          
          {/* Header Chat */}
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E2E8F0]">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-[#ECFDF5] text-[#2E5A44] border border-[#2E5A44]/25 flex items-center justify-center font-bold text-lg">
                🤖
              </div>
              <div>
                <h3 className="font-bold text-base text-[#27272A] font-heading">Asisten Edukasi TensiCare</h3>
                <p className="text-[11px] text-[#52525B]">Terhubung ke RAG Knowledge Base Pedoman Hipertensi</p>
              </div>
            </div>
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold text-[#16A34A] bg-[#DCFCE7] border border-[#16A34A]/20">
              <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse" />
              <span>Sistem Siap</span>
            </span>
          </div>

          {/* Chat Messages Log Area */}
          <div className="h-72 overflow-y-auto space-y-3.5 p-4 rounded-2xl bg-[#F7F7F4] border border-[#E2E8F0] mb-4 text-xs sm:text-sm">
            {chatMessages.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] sm:max-w-[75%] p-3.5 rounded-2xl leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#2E5A44] text-white rounded-br-xs'
                      : 'bg-white text-[#27272A] border border-[#E2E8F0] rounded-bl-xs shadow-2xs'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[10px] text-[#52525B] mt-1 px-1">{msg.time}</span>
              </div>
            ))}

            {isChatLoading && (
              <div className="flex items-center space-x-2 text-xs text-[#52525B] italic p-2 bg-white/70 rounded-xl max-w-xs">
                <span className="w-2 h-2 rounded-full bg-[#2E5A44] animate-bounce" />
                <span>Asisten TensiCare sedang menelusuri pedoman medis...</span>
              </div>
            )}
          </div>

          {/* Quick Question Chips */}
          <div className="mb-4">
            <span className="text-[11px] font-semibold text-[#52525B] block mb-2">Pertanyaan Cepat yang Sering Diajukan:</span>
            <div className="flex flex-wrap gap-1.5 text-xs">
              {[
                'Apa bedanya Amlodipine dan Captopril?',
                'Bolehkah berhenti minum obat jika tensi sudah 120/80?',
                'Makanan apa yang harus dihindari?',
                'Kapan waktu terbaik minum Diuretik HCT?',
                'Mengapa Kaptopril menyebabkan batuk kering?',
              ].map((chip) => (
                <button
                  key={chip}
                  onClick={() => handleSendChat(chip)}
                  className="px-3 py-1.5 rounded-full bg-[#F7F7F4] hover:bg-[#ECFDF5] text-[#2E5A44] border border-[#E2E8F0] transition font-medium"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Input Field */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendChat(chatInput);
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Tuliskan pertanyaan seputar obat, dosis, atau keluhan Anda..."
              className="flex-1 bg-[#F7F7F4] border border-[#E2E8F0] rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#27272A] outline-none focus:border-[#2E5A44] focus:ring-1 focus:ring-[#2E5A44]"
            />
            <button
              type="submit"
              disabled={isChatLoading || !chatInput.trim()}
              className="px-6 py-2.5 bg-[#2E5A44] hover:bg-[#234534] disabled:opacity-50 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-xs transition"
            >
              Kirim
            </button>
          </form>

          {/* Medical Disclaimer Note */}
          <div className="mt-4 pt-3 border-t border-[#E2E8F0] text-[11px] text-[#52525B] flex items-center space-x-2">
            <span>ℹ️</span>
            <span>Informasi edukasi berdasarkan sumber tervalidasi, bukan pengganti konsultasi dokter.</span>
          </div>

        </div>
      </section>

      {/* =========================================================================
          MODUL 6: EVALUASI PENGETAHUAN (PRE-TEST & POST-TEST INTERAKTIF)
      ========================================================================== */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto" id="modul-evaluasi">
        
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2E5A44] bg-[#ECFDF5] px-3.5 py-1 rounded-full border border-[#2E5A44]/20">
            Modul Evaluasi
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#27272A] tracking-tight mt-3 mb-2 font-heading">
            Uji Pengetahuan Hipertensi & Obat
          </h2>
          <p className="text-sm sm:text-base text-[#52525B]">
            Kuis evaluasi mandiri 10 soal untuk mengukur pemahaman Anda mengenai kepatuhan minum obat.
          </p>
        </div>

        {/* Quiz Container */}
        <div className="rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-10 shadow-sm">
          
          {/* STEP 1: PROFIL RESPONDEN (7 KOVARIAT ANCOVA) */}
          {quizStep === 'profile' && (
            <div className="max-w-xl mx-auto text-left space-y-4">
              <div className="text-center pb-4 border-b border-[#E2E8F0]">
                <h3 className="text-xl font-bold text-[#27272A] font-heading">Data Singkat Peserta Kuis</h3>
                <p className="text-xs text-[#52525B] mt-1">Data digunakan untuk merekam progres edukasi dan penelitian.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-medium text-[#52525B] mb-1">Kode Responden</label>
                  <input
                    type="text"
                    value={respondentCode}
                    onChange={(e) => setRespondentCode(e.target.value)}
                    className="w-full bg-[#F7F7F4] border border-[#E2E8F0] rounded-xl px-3 py-2 text-[#27272A] font-mono outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block font-medium text-[#52525B] mb-1">Usia (Tahun)</label>
                  <input
                    type="number"
                    value={respondentAge}
                    onChange={(e) => setRespondentAge(Number(e.target.value))}
                    className="w-full bg-[#F7F7F4] border border-[#E2E8F0] rounded-xl px-3 py-2 text-[#27272A] outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block font-medium text-[#52525B] mb-1">Jenis Kelamin</label>
                  <select
                    value={respondentGender}
                    onChange={(e) => setRespondentGender(e.target.value as any)}
                    className="w-full bg-[#F7F7F4] border border-[#E2E8F0] rounded-xl px-3 py-2 text-[#27272A] outline-none"
                  >
                    <option value="M">Laki-laki</option>
                    <option value="F">Perempuan</option>
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-[#52525B] mb-1">Pendidikan Terakhir</label>
                  <select
                    value={respondentEducation}
                    onChange={(e) => setRespondentEducation(e.target.value)}
                    className="w-full bg-[#F7F7F4] border border-[#E2E8F0] rounded-xl px-3 py-2 text-[#27272A] outline-none"
                  >
                    <option value="SD">SD</option>
                    <option value="SMP">SMP</option>
                    <option value="SMA / Sederajat">SMA / Sederajat</option>
                    <option value="Diploma / Sarjana">Diploma / Sarjana</option>
                  </select>
                </div>
              </div>

              <button
                onClick={() => setQuizStep('quiz')}
                className="w-full py-3 bg-[#2E5A44] hover:bg-[#234534] text-white font-bold text-xs sm:text-sm rounded-xl shadow-xs transition mt-4"
              >
                Mulai Kuis 10 Soal &rarr;
              </button>
            </div>
          )}

          {/* STEP 2: PERTANYAAN KUIS (1-10) */}
          {quizStep === 'quiz' && (
            <div>
              {/* Progress Indicator */}
              <div className="flex items-center justify-between text-xs font-bold text-[#52525B] mb-3">
                <span className="text-[#2E5A44]">Soal {quizIndex + 1} dari {EVALUATION_QUESTIONS.length}</span>
                <span>Progres: {Math.round(((quizIndex + 1) / EVALUATION_QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="h-2 w-full bg-[#E2E8F0] rounded-full overflow-hidden mb-6">
                <div
                  className="h-full bg-[#2E5A44] transition-all duration-300"
                  style={{ width: `${((quizIndex + 1) / EVALUATION_QUESTIONS.length) * 100}%` }}
                />
              </div>

              {/* Question Text */}
              <h3 className="text-base sm:text-lg font-bold text-[#27272A] leading-snug mb-5 font-heading">
                {quizIndex + 1}. {EVALUATION_QUESTIONS[quizIndex].question}
              </h3>

              {/* Multiple Choice Options */}
              <div className="space-y-2.5 mb-6">
                {EVALUATION_QUESTIONS[quizIndex].options.map((opt, optIdx) => {
                  const isSelected = selectedAnswers[quizIndex] === optIdx;
                  return (
                    <button
                      key={optIdx}
                      onClick={() => {
                        setSelectedAnswers({ ...selectedAnswers, [quizIndex]: optIdx });
                        setShowExplanation(true);
                      }}
                      className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm font-medium transition flex items-center justify-between ${
                        isSelected
                          ? 'border-[#2E5A44] bg-[#ECFDF5] text-[#2E5A44] shadow-2xs'
                          : 'border-[#E2E8F0] bg-[#F7F7F4] hover:bg-neutral-100 text-[#27272A]'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                            isSelected ? 'bg-[#2E5A44] text-white' : 'bg-white text-[#52525B] border border-[#E2E8F0]'
                          }`}
                        >
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span>{opt}</span>
                      </div>
                      {isSelected && <span className="text-[#2E5A44] font-bold">&check;</span>}
                    </button>
                  );
                })}
              </div>

              {/* Explanation Box */}
              {selectedAnswers[quizIndex] !== undefined && showExplanation && (
                <div className="p-3.5 rounded-xl bg-[#ECFDF5] border border-[#2E5A44]/20 text-xs text-[#27272A] mb-6 leading-relaxed">
                  <div className="font-bold text-[#2E5A44] mb-1">
                    {selectedAnswers[quizIndex] === EVALUATION_QUESTIONS[quizIndex].correct
                      ? '✓ Jawaban Anda Benar!'
                      : 'ℹ️ Pembahasan Jawaban Benar:'}
                  </div>
                  {EVALUATION_QUESTIONS[quizIndex].explanation}
                </div>
              )}

              {/* Navigation Prev / Next */}
              <div className="flex items-center justify-between pt-4 border-t border-[#E2E8F0]">
                <button
                  onClick={() => {
                    if (quizIndex > 0) {
                      setQuizIndex(quizIndex - 1);
                    }
                  }}
                  disabled={quizIndex === 0}
                  className="px-4 py-2 rounded-xl border border-[#E2E8F0] text-xs font-semibold text-[#52525B] disabled:opacity-40 hover:bg-neutral-50 transition"
                >
                  &larr; Sebelumnya
                </button>

                {quizIndex < EVALUATION_QUESTIONS.length - 1 ? (
                  <button
                    onClick={() => {
                      setQuizIndex(quizIndex + 1);
                    }}
                    className="px-5 py-2 rounded-xl bg-[#2E5A44] hover:bg-[#234534] text-xs font-semibold text-white shadow-xs transition"
                  >
                    Selanjutnya &rarr;
                  </button>
                ) : (
                  <button
                    onClick={() => setQuizStep('result')}
                    className="px-6 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-xs font-bold text-white shadow-xs transition"
                  >
                    Selesai & Lihat Skor
                  </button>
                )}
              </div>
            </div>
          )}

          {/* STEP 3: HASIL & PEMBAHASAN AKHIR */}
          {quizStep === 'result' && (
            <div className="text-center py-6">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#ECFDF5] border border-[#2E5A44]/25 flex items-center justify-center text-3xl mb-4">
                🏆
              </div>
              <h3 className="text-2xl font-bold text-[#27272A] mb-1 font-heading">Evaluasi Selesai!</h3>
              <p className="text-xs text-[#52525B] mb-6">Kode Responden: {respondentCode}</p>

              <div className="inline-block p-6 rounded-2xl bg-[#F7F7F4] border border-[#E2E8F0] mb-6 min-w-[240px]">
                <div className="text-4xl sm:text-5xl font-extrabold text-[#2E5A44] mb-1 font-heading">
                  {calculateQuizScore()} <span className="text-2xl text-[#52525B]">/ 100</span>
                </div>
                <div className="text-xs font-semibold text-[#27272A] mt-1">
                  {calculateQuizScore() >= 80 ? 'Tingkat Pengetahuan Sangat Baik!' : 'Tingkat Pengetahuan Cukup Baik, Terus Belajar!'}
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => {
                    setSelectedAnswers({});
                    setQuizIndex(0);
                    setQuizStep('quiz');
                  }}
                  className="px-5 py-2.5 rounded-full border border-[#E2E8F0] bg-white text-xs font-semibold text-[#27272A] hover:bg-neutral-50 transition"
                >
                  Ulangi Kuis
                </button>
                {onLaunchApp && (
                  <button
                    onClick={onLaunchApp}
                    className="px-6 py-2.5 rounded-full bg-[#2E5A44] hover:bg-[#234534] text-white text-xs font-semibold shadow-xs transition"
                  >
                    Lanjut Alur Kuesioner Riset Lengkap &rarr;
                  </button>
                )}
              </div>
            </div>
          )}

        </div>
      </section>

      {/* =========================================================================
          FOOTER MENENANGKAN & DISCLAIMER MEDIS
      ========================================================================== */}
      <footer className="border-t border-[#E2E8F0] bg-white pt-14 pb-12 px-4 sm:px-6 lg:px-8 mt-12">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row items-center justify-between pb-8 border-b border-[#E2E8F0] gap-6 text-center md:text-left">
            <div>
              <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                <div className="w-8 h-8 rounded-full bg-[#ECFDF5] border border-[#2E5A44]/25 flex items-center justify-center text-[#2E5A44]">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                  </svg>
                </div>
                <span className="text-xl font-bold text-[#2E5A44] font-heading">TensiCare</span>
              </div>
              <p className="text-sm font-semibold text-[#27272A]">TensiCare, Sahabat Sehat Anda</p>
              <p className="text-xs text-[#52525B] mt-0.5">Platform edukasi dan kepatuhan pengobatan antihipertensi tervalidasi.</p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-[#52525B] font-medium">
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-[#2E5A44]">Beranda</button>
              <button onClick={() => scrollTo('modul-mengenal')} className="hover:text-[#2E5A44]">Mengenal Hipertensi</button>
              <button onClick={() => scrollTo('modul-golongan-obat')} className="hover:text-[#2E5A44]">Golongan Obat</button>
              <button onClick={() => scrollTo('modul-panduan-dash')} className="hover:text-[#2E5A44]">Panduan Obat</button>
              <button onClick={() => scrollTo('modul-pantau-tensi')} className="hover:text-[#2E5A44]">Pantau Tensi</button>
              <button onClick={() => scrollTo('modul-chatbot-ai')} className="hover:text-[#2E5A44]">Chatbot AI</button>
              <button onClick={() => scrollTo('modul-evaluasi')} className="hover:text-[#2E5A44]">Evaluasi</button>
              {onAdminClick && (
                <button onClick={onAdminClick} className="font-bold text-[#2E5A44] hover:underline">
                  Portal Admin
                </button>
              )}
            </div>
          </div>

          <div className="pt-6 text-center text-xs text-[#52525B] space-y-2">
            <p className="max-w-3xl mx-auto leading-relaxed text-[11px] text-[#71717A]">
              <strong>Disclaimer Medis:</strong> Seluruh informasi yang disajikan di platform TensiCare bersumber dari Pedoman Pelayanan Kefarmasian pada Hipertensi (Kemenkes RI) dan Konsensus Penatalaksanaan Hipertensi (InaSH). Informasi ini ditujukan untuk tujuan edukasi pasien dan riset kesehatan, bukan sebagai pengganti saran, diagnosis langsung, maupun resep dokter.
            </p>
            <p className="text-[11px] text-[#71717A]">
              &copy; {new Date().getFullYear()} TensiCare &bull; TRIOKANDA HIPERTENSI. Hak Cipta Dilindungi.
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
};

export default Landing;
