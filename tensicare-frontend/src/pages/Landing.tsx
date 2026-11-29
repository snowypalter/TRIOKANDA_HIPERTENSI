import React, { useState, useEffect } from 'react';
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  Check,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  Database,
  FileSpreadsheet,
  HeartPulse,
  Info,
  Leaf,
  type LucideIcon,
  Menu,
  Microscope,
  Palette,
  Pill,
  Plus,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  User,
  Users,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import ChatBot from '../components/ChatBot';
import TensiCareLogo from '../components/brand/TensiCareLogo';
import ThemeToggle from '../components/ui/ThemeToggle';
import RevealSection from '../components/motion/RevealSection';
import {
  BloodPressureMonitorIllustration,
  MedicationGuideIllustration,
  PatientEducationIllustration,
  VascularFlowIllustration,
} from '../components/brand/MedicalIllustrations';
import {
  HeroEditorialIllustration,
  MiddleAgedPatientIllustration,
  SeniorCoupleIllustration,
  YoungAdultPairIllustration,
} from '../components/brand/InclusiveCharacters';

interface LandingProps {
  onPatientClick?: () => void;
  onAdminClick?: () => void;
  onLaunchApp?: () => void;
  onDesignSystemClick?: () => void;
}

type EduModuleId = 'mengenal' | 'obat' | 'dash' | 'tensi' | 'chatbot' | 'kuis';

const EDU_MODULES: {
  id: EduModuleId;
  step: string;
  shortTitle: string;
  title: string;
  Icon: LucideIcon;
}[] = [
  { id: 'mengenal', step: '01', shortTitle: 'Hipertensi', title: 'Mengenal Hipertensi', Icon: HeartPulse },
  { id: 'obat', step: '02', shortTitle: 'Golongan Obat', title: '6 Golongan Obat', Icon: Pill },
  { id: 'dash', step: '03', shortTitle: 'Diet DASH', title: 'Kepatuhan & Diet DASH', Icon: Leaf },
  { id: 'tensi', step: '04', shortTitle: 'Catat Tensi', title: 'Pantau Tensi Lokal', Icon: Activity },
  { id: 'chatbot', step: '05', shortTitle: 'Chatbot AI', title: 'Chatbot Edukasi AI', Icon: Bot },
  { id: 'kuis', step: '06', shortTitle: 'Kuis Latihan', title: 'Uji Pengetahuan', Icon: ClipboardCheck },
];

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
    options: ['< 120/80 mmHg', '120 - 139 / 80 - 89 mmHg', '>= 140/90 mmHg hingga 159/99 mmHg', '>= 180/110 mmHg'],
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
  isExample?: boolean;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const Landing: React.FC<LandingProps> = ({
  onPatientClick,
  onAdminClick,
  onLaunchApp,
  onDesignSystemClick,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('tentang-tensicare');
  const [activeEduModule, setActiveEduModule] = useState<EduModuleId>('mengenal');

  // Modul 1: Mengenal Hipertensi Tabs State
  const [modul1Tab, setModul1Tab] = useState<'klasifikasi' | 'faktor' | 'gejala'>('klasifikasi');
  const [userRiskChecklist, setUserRiskChecklist] = useState<Record<string, boolean>>({});

  // Modul 2: Modal Detail Golongan Obat State
  const [selectedDrugModal, setSelectedDrugModal] = useState<DrugDetail | null>(null);

  // Modul 4: Local Blood Pressure Tracker (client-session simulation)
  const [bpDate, setBpDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [systolicInput, setSystolicInput] = useState<number | ''>(122);
  const [diastolicInput, setDiastolicInput] = useState<number | ''>(80);
  const [pulseInput, setPulseInput] = useState<number | ''>(74);
  const [conditionNote, setConditionNote] = useState('Pagi hari sebelum sarapan');
  const [bpSavedNotice, setBpSavedNotice] = useState('');
  const [showMeasureGuide, setShowMeasureGuide] = useState(false);
  const [bpHistory, setBpHistory] = useState<BloodPressureLog[]>([
    {
      id: 'ex-1',
      date: '2026-11-28',
      systolic: 118,
      diastolic: 78,
      pulse: 72,
      conditionNote: 'Contoh catatan: pagi sebelum minum obat',
      isExample: true,
    },
    {
      id: 'ex-2',
      date: '2026-11-27',
      systolic: 132,
      diastolic: 84,
      pulse: 76,
      conditionNote: 'Contoh catatan: sore setelah aktivitas',
      isExample: true,
    },
  ]);

  // Modul 6: Kuis Evaluasi Pengetahuan State
  const [quizStep, setQuizStep] = useState<'profile' | 'quiz' | 'result'>('profile');
  const [respondentCode, setRespondentCode] = useState('RO-001');
  const [respondentAge, setRespondentAge] = useState(42);
  const [respondentGender, setRespondentGender] = useState<'M' | 'F'>('F');
  const [respondentEducation, setRespondentEducation] = useState('SMA / Sederajat');
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizDirection, setQuizDirection] = useState<'forward' | 'backward'>('forward');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showExplanation, setShowExplanation] = useState(false);

  // Active navigation scroll-spy across the 3 clear main sections
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    const sectionIds = ['tentang-tensicare', 'bagian-pasien', 'bagian-peneliti'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  // Close open modals on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedDrugModal(null);
        setShowMeasureGuide(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const getBpCategory = (sys: number, dia: number) => {
    if (sys < 120 && dia < 80) {
      return {
        label: 'Normal (<120/80)',
        badge: 'text-[#18794E] bg-[#E7F5EC] border border-[#18794E]/25',
        advice: 'Tekanan darah berada pada rentang normal. Pertahankan pola hidup sehat dan kepatuhan obat.',
        Icon: CheckCircle2,
      };
    }
    if ((sys >= 120 && sys <= 139) || (dia >= 80 && dia <= 89)) {
      return {
        label: 'Pra-hipertensi (Waspada)',
        badge: 'text-[#A15C07] bg-[#FFF4D6] border border-[#A15C07]/25',
        advice: 'Peringatan dini: Batasi garam (<1 sdt/hari), kelola stres, dan rutin pantau tekanan darah.',
        Icon: AlertTriangle,
      };
    }
    return {
      label: 'Tinggi / Peringatan',
      badge: 'text-[#B4233C] bg-[#FDECEF] border border-[#B4233C]/25',
      advice: 'Tekanan darah di atas batas normal. Patuhi jadwal obat resep dan konsultasikan ke dokter/Puskesmas.',
      Icon: AlertCircle,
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
      conditionNote: conditionNote.trim() || 'Pencatatan mandiri lokal',
      isExample: false,
    };
    setBpHistory((prev) => [newLog, ...prev]);
    setBpSavedNotice(`Catatan ${newLog.systolic}/${newLog.diastolic} mmHg tersimpan di riwayat lokal.`);
    setTimeout(() => setBpSavedNotice(''), 3000);
  };

  const handleRemoveBpLog = (id: string) => {
    setBpHistory((prev) => prev.filter((item) => item.id !== id));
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
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      setActiveSection(id);
      setMobileMenuOpen(false);
    }
  };

  const openEduModule = (moduleId: EduModuleId) => {
    setActiveEduModule(moduleId);
    scrollTo('bagian-pasien');
  };

  const currentModuleIndex = EDU_MODULES.findIndex((m) => m.id === activeEduModule);
  const selectedRiskCount = Object.values(userRiskChecklist).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#24353B] antialiased">
      {/* =========================================================================
          TOP NAVIGATION — JELAS: TENTANG · PASIEN · CHATBOT · PENELITI
      ========================================================================== */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E4E9E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between gap-3">
            {/* Zone 1: Brand Identity */}
            <button
              type="button"
              onClick={() => {
                const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
                setActiveSection('tentang-tensicare');
              }}
              className="tc-press text-left shrink-0"
              aria-label="Kembali ke atas halaman TensiCare"
            >
              <TensiCareLogo size="md" showTagline />
            </button>

            {/* Zone 2: Clear Primary Navigation (Tentang, Pasien, Chatbot, Peneliti) */}
            <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-1 text-sm font-medium text-[#6B7476]">
              <button
                type="button"
                aria-current={activeSection === 'tentang-tensicare' ? 'location' : undefined}
                onClick={() => scrollTo('tentang-tensicare')}
                className={`tc-press px-3.5 py-2 rounded-full whitespace-nowrap shrink-0 ${
                  activeSection === 'tentang-tensicare'
                    ? 'bg-[#EAF5F0] text-[#1B4D4A] font-semibold'
                    : 'hover:text-[#1B4D4A] hover:bg-[#EAF5F0]/70'
                }`}
              >
                Tentang
              </button>

              <button
                type="button"
                aria-current={
                  activeSection === 'bagian-pasien' && activeEduModule !== 'chatbot'
                    ? 'location'
                    : undefined
                }
                onClick={() => scrollTo('bagian-pasien')}
                className={`tc-press px-3.5 py-2 rounded-full whitespace-nowrap shrink-0 ${
                  activeSection === 'bagian-pasien' && activeEduModule !== 'chatbot'
                    ? 'bg-[#EAF5F0] text-[#1B4D4A] font-semibold'
                    : 'hover:text-[#1B4D4A] hover:bg-[#EAF5F0]/70'
                }`}
              >
                Bagian Pasien
              </button>

              <button
                type="button"
                aria-current={
                  activeSection === 'bagian-pasien' && activeEduModule === 'chatbot'
                    ? 'location'
                    : undefined
                }
                onClick={() => openEduModule('chatbot')}
                className={`tc-press px-3.5 py-2 rounded-full whitespace-nowrap shrink-0 ${
                  activeSection === 'bagian-pasien' && activeEduModule === 'chatbot'
                    ? 'bg-[#EAF5F0] text-[#1B4D4A] font-semibold'
                    : 'hover:text-[#1B4D4A] hover:bg-[#EAF5F0]/70'
                }`}
              >
                Chatbot AI
              </button>

              <button
                type="button"
                aria-current={activeSection === 'bagian-peneliti' ? 'location' : undefined}
                onClick={() => scrollTo('bagian-peneliti')}
                className={`tc-press px-3.5 py-2 rounded-full whitespace-nowrap shrink-0 ${
                  activeSection === 'bagian-peneliti'
                    ? 'bg-[#EAF5F0] text-[#1B4D4A] font-semibold'
                    : 'hover:text-[#1B4D4A] hover:bg-[#EAF5F0]/70'
                }`}
              >
                Bagian Peneliti
              </button>
            </nav>

            {/* Zone 3: Direct Portal Links + Theme Toggle + Primary CTA */}
            <div className="flex items-center gap-2 shrink-0">
              {onPatientClick && (
                <button
                  type="button"
                  onClick={onPatientClick}
                  className="tc-press hidden md:inline-flex min-h-[40px] items-center px-3.5 py-2 rounded-full text-xs font-semibold text-[#1B4D4A] border border-[#E4E9E5] bg-white hover:bg-[#EAF5F0] whitespace-nowrap shrink-0"
                >
                  Portal Pasien
                </button>
              )}

              {onAdminClick && (
                <button
                  type="button"
                  onClick={onAdminClick}
                  className="tc-press hidden md:inline-flex min-h-[40px] items-center px-3.5 py-2 rounded-full text-xs font-semibold text-[#1B4D4A] border border-[#E4E9E5] bg-white hover:bg-[#EAF5F0] whitespace-nowrap shrink-0"
                >
                  Portal Peneliti
                </button>
              )}

              <ThemeToggle compactOnMobile />

              {onLaunchApp ? (
                <button
                  type="button"
                  onClick={onLaunchApp}
                  className="tc-btn-primary text-xs sm:text-sm px-4 sm:px-5 py-2 whitespace-nowrap shrink-0"
                >
                  <span>Mulai Penelitian</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => scrollTo('bagian-pasien')}
                  className="tc-btn-primary text-xs sm:text-sm px-4 sm:px-5 py-2 whitespace-nowrap shrink-0"
                >
                  <span>Mulai Belajar</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
                aria-expanded={mobileMenuOpen}
                className="tc-press lg:hidden w-11 h-11 rounded-full border border-[#E4E9E5] flex items-center justify-center text-[#1B4D4A]"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="tc-panel-enter lg:hidden max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-[#E4E9E5] bg-white px-4 py-4 space-y-3 shadow-md">
            <div className="space-y-1">
              <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-[#6B7476]">
                Bagian Halaman
              </p>
              <button
                type="button"
                onClick={() => scrollTo('tentang-tensicare')}
                className="block w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#1B4D4A] hover:bg-[#EAF5F0]"
              >
                1. Tentang TensiCare
              </button>
              <button
                type="button"
                onClick={() => scrollTo('bagian-pasien')}
                className="block w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#1B4D4A] hover:bg-[#EAF5F0]"
              >
                2. Bagian Pasien &amp; 6 Modul Edukasi
              </button>
              <button
                type="button"
                onClick={() => openEduModule('chatbot')}
                className="block w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#1B4D4A] hover:bg-[#EAF5F0]"
              >
                3. Chatbot Edukasi AI
              </button>
              <button
                type="button"
                onClick={() => scrollTo('bagian-peneliti')}
                className="block w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#1B4D4A] hover:bg-[#EAF5F0]"
              >
                4. Bagian Peneliti &amp; Alur Riset
              </button>
            </div>

            <div className="pt-3 border-t border-[#E4E9E5] grid grid-cols-1 sm:grid-cols-3 gap-2">
              {onPatientClick && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onPatientClick();
                  }}
                  className="tc-btn-secondary text-xs w-full"
                >
                  Portal Pasien
                </button>
              )}
              {onAdminClick && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onAdminClick();
                  }}
                  className="tc-btn-secondary text-xs w-full"
                >
                  Portal Peneliti
                </button>
              )}
              {onDesignSystemClick && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onDesignSystemClick();
                  }}
                  className="tc-btn-secondary text-xs w-full"
                >
                  <Palette size={14} aria-hidden="true" />
                  <span>UI Kit TensiCare</span>
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* =========================================================================
          HERO SECTION — TENANG, RINGKAS, DAN LANGSUNG MENUNJUKKAN 3 AREA UTAMA
      ========================================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FAF8F5] via-[#FAF8F5] to-[#EAF5F0] pt-10 sm:pt-14 pb-14 border-b border-[#E4E9E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Editorial Column */}
            <div className="tc-hero-enter lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF5F0] border border-[#DCECE5] text-[#1B4D4A] text-xs font-semibold">
                <HeartPulse size={15} className="text-[#2A7B76]" aria-hidden="true" />
                <span>Pahami. Peduli. Kendalikan.</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1B4D4A] leading-[1.12] font-heading">
                Edukasi Hipertensi Lebih Mudah, untuk{' '}
                <span className="inline-block px-2.5 py-0.5 rounded-2xl bg-[#DCECE5] text-[#1B4D4A]">
                  Semua Usia
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#6B7476] leading-relaxed">
                Platform terpadu untuk pasien memahami hipertensi dan cara minum obat antihipertensi secara aman, sekaligus mendukung pengumpulan data penelitian terstruktur.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => scrollTo('bagian-pasien')}
                  className="tc-btn-primary px-7 py-3.5 text-sm sm:text-base"
                >
                  <span>Mulai Belajar (Pasien)</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </button>

                {onLaunchApp && (
                  <button
                    type="button"
                    onClick={onLaunchApp}
                    className="tc-btn-secondary px-6 py-3.5 text-sm sm:text-base"
                  >
                    <ClipboardCheck size={17} className="text-[#2A7B76]" aria-hidden="true" />
                    <span>Mulai Program Penelitian</span>
                  </button>
                )}
              </div>

              <div className="rounded-2xl bg-white/95 border border-[#E4E9E5] p-4 flex items-center gap-3">
                <div className="px-3 py-1.5 rounded-xl bg-[#EAF5F0] border border-[#DCECE5] text-center shrink-0">
                  <span className="block text-sm font-extrabold font-mono text-[#1B4D4A] tabular-nums">
                    &lt;120/80
                  </span>
                  <span className="block text-[10px] font-mono text-[#2A7B76]">mmHg</span>
                </div>
                <p className="text-xs text-[#6B7476] leading-relaxed">
                  <strong className="text-[#1B4D4A]">Acuan Normal Umum:</strong> Contoh referensi klinis Kemenkes RI &amp; InaSH, bukan hasil pemeriksaan pribadi Anda.
                </p>
              </div>
            </div>

            {/* Right Editorial Composition */}
            <div className="tc-hero-enter-delay lg:col-span-6">
              <div className="rounded-3xl bg-white border border-[#E4E9E5] p-3 sm:p-4 shadow-[0_14px_34px_rgb(27_77_74/8%)]">
                <HeroEditorialIllustration />
              </div>
            </div>
          </div>

          {/* 3-Door Clear Role & Section Navigator (Tentang · Pasien · Peneliti) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              type="button"
              onClick={() => scrollTo('tentang-tensicare')}
              className="tc-interactive-card text-left rounded-3xl bg-white border border-[#E4E9E5] hover:border-[#2A7B76]/50 p-5 shadow-2xs flex items-start gap-4 group"
            >
              <span className="w-11 h-11 rounded-2xl bg-[#EAF5F0] border border-[#DCECE5] text-[#2A7B76] flex items-center justify-center shrink-0 group-hover:bg-[#2A7B76] group-hover:text-white transition-colors">
                <Info size={20} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-bold font-mono uppercase tracking-wider text-[#2A7B76]">
                  01 · Tentang
                </p>
                <h2 className="text-base font-bold text-[#1B4D4A] font-heading mt-0.5">
                  Tentang TensiCare
                </h2>
                <p className="text-xs text-[#6B7476] mt-1 leading-relaxed">
                  Misi platform, landasan pedoman Kemenkes RI &amp; InaSH, serta kelompok usia sasaran.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => scrollTo('bagian-pasien')}
              className="tc-interactive-card text-left rounded-3xl bg-white border border-[#E4E9E5] hover:border-[#2A7B76]/50 p-5 shadow-2xs flex items-start gap-4 group"
            >
              <span className="w-11 h-11 rounded-2xl bg-[#EAF5F0] border border-[#DCECE5] text-[#2A7B76] flex items-center justify-center shrink-0 group-hover:bg-[#2A7B76] group-hover:text-white transition-colors">
                <BookOpen size={20} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-bold font-mono uppercase tracking-wider text-[#2A7B76]">
                  02 · Untuk Pasien
                </p>
                <h2 className="text-base font-bold text-[#1B4D4A] font-heading mt-0.5">
                  Bagian Pasien &amp; Edukasi
                </h2>
                <p className="text-xs text-[#6B7476] mt-1 leading-relaxed">
                  6 modul ringkas (hipertensi, obat, DASH, catat tensi, Chatbot AI &amp; kuis) dalam 1 ruang rapi.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => scrollTo('bagian-peneliti')}
              className="tc-interactive-card text-left rounded-3xl bg-white border border-[#E4E9E5] hover:border-[#2A7B76]/50 p-5 shadow-2xs flex items-start gap-4 group"
            >
              <span className="w-11 h-11 rounded-2xl bg-[#EAF5F0] border border-[#DCECE5] text-[#2A7B76] flex items-center justify-center shrink-0 group-hover:bg-[#2A7B76] group-hover:text-white transition-colors">
                <Microscope size={20} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-bold font-mono uppercase tracking-wider text-[#2A7B76]">
                  03 · Untuk Peneliti
                </p>
                <h2 className="text-base font-bold text-[#1B4D4A] font-heading mt-0.5">
                  Bagian Peneliti &amp; Riset
                </h2>
                <p className="text-xs text-[#6B7476] mt-1 leading-relaxed">
                  Alur pengumpulan data 6 tahap (Consent RO-XXX hingga SUS) serta Portal Peneliti &amp; ekspor CSV.
                </p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          BAGIAN 1: TENTANG TENSICARE
      ========================================================================== */}
      <section
        id="tentang-tensicare"
        className="scroll-mt-24 py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12"
      >
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EAF5F0] border border-[#DCECE5] text-xs font-bold font-mono uppercase tracking-wider text-[#2A7B76]">
            <Info size={14} aria-hidden="true" />
            <span>Tentang TensiCare</span>
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1B4D4A] font-heading">
            Mengenal Platform Edukasi &amp; Riset Hipertensi TensiCare
          </h2>
          <p className="text-sm sm:text-base text-[#6B7476] leading-relaxed">
            TensiCare dirancang sebagai jembatan informasi antara pasien hipertensi, keluarga pendamping, dan tim peneliti kefarmasian—dengan tampilan tenang, mudah dibaca, dan dapat dipertanggungjawabkan secara ilmiah.
          </p>
        </div>

        <RevealSection stagger className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="tc-interactive-card rounded-3xl bg-white border border-[#E4E9E5] p-6 shadow-2xs space-y-3">
            <div className="w-11 h-11 rounded-2xl bg-[#EAF5F0] text-[#2A7B76] flex items-center justify-center">
              <Users size={21} aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-[#1B4D4A] font-heading">
              Ramah Lintas Usia
            </h3>
            <p className="text-sm text-[#6B7476] leading-relaxed">
              Bahasa disusun jelas untuk dewasa muda yang mencegah risiko sejak dini, pekerja aktif, hingga lansia dan keluarga yang mendampingi minum obat harian.
            </p>
          </article>

          <article className="tc-interactive-card rounded-3xl bg-white border border-[#E4E9E5] p-6 shadow-2xs space-y-3">
            <div className="w-11 h-11 rounded-2xl bg-[#EAF5F0] text-[#2A7B76] flex items-center justify-center">
              <ShieldCheck size={21} aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-[#1B4D4A] font-heading">
              Mengacu Pedoman Resmi
            </h3>
            <p className="text-sm text-[#6B7476] leading-relaxed">
              Seluruh klasifikasi tekanan darah, pola makan DASH, dan informasi 6 golongan obat mengacu pada Pedoman Kemenkes RI serta Konsensus InaSH.
            </p>
          </article>

          <article className="tc-interactive-card rounded-3xl bg-white border border-[#E4E9E5] p-6 shadow-2xs space-y-3">
            <div className="w-11 h-11 rounded-2xl bg-[#EAF5F0] text-[#2A7B76] flex items-center justify-center">
              <Bot size={21} aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-[#1B4D4A] font-heading">
              Chatbot AI Transparan
            </h3>
            <p className="text-sm text-[#6B7476] leading-relaxed">
              Asisten tanya-jawab RAG hanya aktif bila backend AI tersambung untuk menjaga integritas medis—tanpa jawaban buatan jika server sedang offline.
            </p>
          </article>
        </RevealSection>

        {/* Audience Showcase */}
        <div className="rounded-3xl bg-white border border-[#E4E9E5] p-6 sm:p-8 shadow-2xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-bold font-mono uppercase tracking-wider text-[#2A7B76]">
                Siapa yang Menggunakan TensiCare?
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1B4D4A] font-heading">
                Dirancang untuk Setiap Tahap Kehidupan Dewasa
              </h3>
            </div>
            {onPatientClick && (
              <button
                type="button"
                onClick={onPatientClick}
                className="tc-btn-secondary text-xs px-4 py-2 self-start sm:self-auto"
              >
                <span>Lihat Halaman Khusus Pasien</span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            )}
          </div>

          <RevealSection stagger className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="tc-interactive-card rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5] p-4 space-y-3">
              <YoungAdultPairIllustration />
              <div>
                <h4 className="text-sm font-bold text-[#1B4D4A]">Dewasa Muda</h4>
                <p className="text-xs text-[#6B7476] mt-0.5 leading-relaxed">
                  Deteksi dini faktor risiko gaya hidup dan batasan natrium harian sebelum muncul komplikasi.
                </p>
              </div>
            </div>

            <div className="tc-interactive-card rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5] p-4 space-y-3">
              <MiddleAgedPatientIllustration />
              <div>
                <h4 className="text-sm font-bold text-[#1B4D4A]">Usia Produktif</h4>
                <p className="text-xs text-[#6B7476] mt-0.5 leading-relaxed">
                  Panduan pengukuran tekanan darah mandiri yang benar dan pemahaman obat di sela aktivitas kerja.
                </p>
              </div>
            </div>

            <div className="tc-interactive-card rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5] p-4 space-y-3">
              <SeniorCoupleIllustration />
              <div>
                <h4 className="text-sm font-bold text-[#1B4D4A]">Lansia &amp; Keluarga Pendamping</h4>
                <p className="text-xs text-[#6B7476] mt-0.5 leading-relaxed">
                  Menjaga keteraturan jadwal minum obat antihipertensi agar tekanan darah tetap stabil jangka panjang.
                </p>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* =========================================================================
          BAGIAN 2: UNTUK PASIEN — PUSAT EDUKASI 6 MODUL (1 MODUL AKTIF PER TAMPILAN)
      ========================================================================== */}
      <section
        id="bagian-pasien"
        className="scroll-mt-24 py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#EAF5F0]/55 border-y border-[#E4E9E5]"
      >
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header Bagian Pasien */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="max-w-2xl space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-[#DCECE5] text-xs font-bold font-mono uppercase tracking-wider text-[#2A7B76]">
                <HeartPulse size={14} aria-hidden="true" />
                <span>Bagian Pasien &amp; Pusat Edukasi</span>
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1B4D4A] font-heading">
                Materi Edukasi Pasien Hipertensi
              </h2>
              <p className="text-sm sm:text-base text-[#6B7476] leading-relaxed">
                Pilih satu modul di bawah ini untuk dibaca secara fokus tanpa perlu menggulir halaman yang panjang dan bertumpuk.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {onPatientClick && (
                <button
                  type="button"
                  onClick={onPatientClick}
                  className="tc-btn-secondary text-xs sm:text-sm px-5 py-2.5"
                >
                  <BookOpen size={16} className="text-[#2A7B76]" aria-hidden="true" />
                  <span>Buka Portal Pasien</span>
                </button>
              )}
              {onLaunchApp && (
                <button
                  type="button"
                  onClick={onLaunchApp}
                  className="tc-btn-primary text-xs sm:text-sm px-5 py-2.5"
                >
                  <span>Mulai Program Penelitian</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Sticky Module Selector Sub-Navigation (6 Modules in 1 Clean Workspace) */}
          <div
            role="tablist"
            aria-label="Pilih Modul Edukasi Pasien"
            className="sticky top-[72px] z-30 flex lg:grid lg:grid-cols-6 gap-2 p-2 rounded-2xl sm:rounded-3xl bg-white/95 backdrop-blur-md border border-[#DCECE5] shadow-[0_10px_28px_rgb(27_77_74/8%)] overflow-x-auto"
          >
            {EDU_MODULES.map((mod) => {
              const Icon = mod.Icon;
              const isActive = activeEduModule === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => openEduModule(mod.id)}
                  className={`tc-press min-h-[52px] min-w-[148px] lg:min-w-0 shrink-0 px-3.5 py-2 rounded-2xl text-left flex items-center gap-2.5 transition ${
                    isActive
                      ? 'bg-[#2A7B76] text-white shadow-sm'
                      : 'bg-[#FAF8F5] text-[#24353B] hover:bg-[#EAF5F0] hover:text-[#1B4D4A]'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      isActive ? 'bg-white/15 text-white' : 'bg-white border border-[#E4E9E5] text-[#2A7B76]'
                    }`}
                  >
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span
                      className={`block text-[10px] font-mono uppercase tracking-wider ${
                        isActive ? 'text-[#DCECE5]' : 'text-[#6B7476]'
                      }`}
                    >
                      Modul {mod.step}
                    </span>
                    <span className="block text-xs font-bold truncate">{mod.shortTitle}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Single Active Module Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeEduModule}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: prefersReducedMotion ? 0.01 : 0.2, ease: EASE_OUT_EXPO }}
            >
              {/* MODUL 1: MENGENAL HIPERTENSI */}
              {activeEduModule === 'mengenal' && (
                <div id="modul-mengenal" className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold font-mono uppercase tracking-wider text-[#2A7B76]">
                        Modul Edukasi 01
                      </p>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#1B4D4A] font-heading">
                        Mengenal Hipertensi Secara Mendalam
                      </h3>
                    </div>

                    <div
                      role="tablist"
                      aria-label="Subtopik Modul 1"
                      className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-white border border-[#E4E9E5] shadow-2xs"
                    >
                      {[
                        { id: 'klasifikasi' as const, label: 'Klasifikasi' },
                        { id: 'faktor' as const, label: 'Faktor Risiko' },
                        { id: 'gejala' as const, label: 'Gejala & Komplikasi' },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={modul1Tab === tab.id}
                          onClick={() => setModul1Tab(tab.id)}
                          className={`tc-press min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold ${
                            modul1Tab === tab.id
                              ? 'bg-[#2A7B76] text-white shadow-2xs'
                              : 'text-[#6B7476] hover:text-[#1B4D4A] hover:bg-[#EAF5F0]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {modul1Tab === 'klasifikasi' && (
                    <div key="tab-klasifikasi" className="tc-panel-enter rounded-3xl bg-white border border-[#E4E9E5] p-6 sm:p-8 shadow-2xs space-y-6">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                        <div className="lg:col-span-7 space-y-3">
                          <h4 className="text-xl font-bold text-[#1B4D4A] font-heading">
                            Apa Sebenarnya Tekanan Darah Tinggi Itu?
                          </h4>
                          <p className="text-sm text-[#6B7476] leading-relaxed">
                            Hipertensi adalah kondisi saat tekanan darah di dalam pembuluh darah arteri menetap di atas batas normal. Bayangkan selang air yang dialiri tekanan terlampau kuat; lambat laun dinding selang menegang dan rentan mengalami kerusakan.
                          </p>
                          <div className="rounded-2xl bg-[#FFF4D6] border border-[#A15C07]/25 p-4 flex items-start gap-3">
                            <AlertTriangle size={18} className="text-[#A15C07] shrink-0 mt-0.5" aria-hidden="true" />
                            <p className="text-xs sm:text-sm text-[#4A2B04] leading-relaxed">
                              <strong>Dijuluki &ldquo;The Silent Killer&rdquo;:</strong> Banyak penderita hipertensi—baik dewasa muda maupun lansia—tidak merasakan keluhan jelas di awal.
                            </p>
                          </div>
                        </div>
                        <div className="lg:col-span-5">
                          <VascularFlowIllustration />
                        </div>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs sm:text-sm border-collapse tabular-nums">
                          <thead>
                            <tr className="bg-[#EAF5F0] border-b border-[#E4E9E5] text-[#1B4D4A]">
                              <th className="py-3.5 px-4 font-bold">Kategori Tekanan Darah</th>
                              <th className="py-3.5 px-4 font-bold">Tekanan Sistolik</th>
                              <th className="py-3.5 px-4 font-bold">Tekanan Diastolik</th>
                              <th className="py-3.5 px-4 font-bold">Tindakan Klinis yang Dianjurkan</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E4E9E5]">
                            <tr>
                              <td className="py-3.5 px-4 font-bold text-[#18794E]">
                                <span className="inline-flex items-center gap-2">
                                  <CheckCircle2 size={16} aria-hidden="true" />
                                  <span>Normal</span>
                                </span>
                              </td>
                              <td className="py-3.5 px-4 font-mono">&lt; 120 mmHg</td>
                              <td className="py-3.5 px-4 font-mono">&lt; 80 mmHg</td>
                              <td className="py-3.5 px-4 text-[#6B7476]">Pertahankan pola hidup sehat dan cek tensi berkala.</td>
                            </tr>
                            <tr>
                              <td className="py-3.5 px-4 font-bold text-[#A15C07]">
                                <span className="inline-flex items-center gap-2">
                                  <AlertTriangle size={16} aria-hidden="true" />
                                  <span>Pra-hipertensi</span>
                                </span>
                              </td>
                              <td className="py-3.5 px-4 font-mono">120 – 139 mmHg</td>
                              <td className="py-3.5 px-4 font-mono">80 – 89 mmHg</td>
                              <td className="py-3.5 px-4 text-[#6B7476]">Kurangi garam, rutin berolahraga, dan periksa tiap 3 bulan.</td>
                            </tr>
                            <tr>
                              <td className="py-3.5 px-4 font-bold text-[#B4233C]">
                                <span className="inline-flex items-center gap-2">
                                  <AlertCircle size={16} aria-hidden="true" />
                                  <span>Hipertensi Stadium 1</span>
                                </span>
                              </td>
                              <td className="py-3.5 px-4 font-mono">140 – 159 mmHg</td>
                              <td className="py-3.5 px-4 font-mono">90 – 99 mmHg</td>
                              <td className="py-3.5 px-4 text-[#6B7476]">Modifikasi gaya hidup + konsultasi dokter untuk terapi obat.</td>
                            </tr>
                            <tr>
                              <td className="py-3.5 px-4 font-bold text-[#8B1A2E]">
                                <span className="inline-flex items-center gap-2">
                                  <ShieldAlert size={16} aria-hidden="true" />
                                  <span>Hipertensi Stadium 2</span>
                                </span>
                              </td>
                              <td className="py-3.5 px-4 font-mono">&ge; 160 mmHg</td>
                              <td className="py-3.5 px-4 font-mono">&ge; 100 mmHg</td>
                              <td className="py-3.5 px-4 text-[#6B7476]">Kombinasi terapi obat antihipertensi sesuai resep dan pengawasan dokter.</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <div className="p-4 rounded-2xl bg-[#EAF5F0] border border-[#DCECE5] text-xs sm:text-sm text-[#1B4D4A] flex flex-wrap items-center justify-between gap-2">
                        <span>*Sumber: Konsensus Diagnosis &amp; Penatalaksanaan Hipertensi InaSH &amp; Pedoman Kemenkes RI</span>
                        <button
                          type="button"
                          onClick={() => openEduModule('tensi')}
                          className="font-bold text-[#2A7B76] hover:underline inline-flex items-center gap-1"
                        >
                          <span>Lanjut ke Catat Tensi Mandiri</span>
                          <ArrowRight size={14} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}

                  {modul1Tab === 'faktor' && (
                    <div key="tab-faktor" className="tc-panel-enter grid grid-cols-1 lg:grid-cols-12 gap-6">
                      <div className="lg:col-span-7 rounded-3xl bg-white border border-[#E4E9E5] p-6 sm:p-8 shadow-2xs space-y-5">
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                          <div className="sm:col-span-7 space-y-1">
                            <h4 className="text-xl font-bold text-[#1B4D4A] font-heading">
                              Faktor Risiko Hipertensi di Semua Usia Dewasa
                            </h4>
                            <p className="text-xs sm:text-sm text-[#6B7476]">
                              Risiko hipertensi meningkat seiring usia, namun gaya hidup modern juga memicu risiko pada dewasa muda dan usia produktif.
                            </p>
                          </div>
                          <div className="sm:col-span-5">
                            <YoungAdultPairIllustration />
                          </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5] space-y-2">
                          <h5 className="font-bold text-sm text-[#2A7B76]">
                            1. Faktor yang Tidak Dapat Diubah
                          </h5>
                          <ul className="text-xs sm:text-sm text-[#6B7476] space-y-1.5 list-disc list-inside leading-relaxed">
                            <li><strong>Usia:</strong> Risiko meningkat seiring usia &gt;40 tahun karena kekakuan alami pembuluh darah.</li>
                            <li><strong>Genetika:</strong> Memiliki orang tua atau saudara kandung dengan riwayat hipertensi.</li>
                            <li><strong>Jenis Kelamin:</strong> Pria berisiko lebih dini; risiko wanita meningkat pasca-menopause.</li>
                          </ul>
                        </div>

                        <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5] space-y-2">
                          <h5 className="font-bold text-sm text-[#2A7B76]">
                            2. Faktor Gaya Hidup (Dapat Dimodifikasi)
                          </h5>
                          <ul className="text-xs sm:text-sm text-[#6B7476] space-y-1.5 list-disc list-inside leading-relaxed">
                            <li><strong>Asupan Garam Berlebih:</strong> Melebihi 1 sendok teh garam (2000 mg natrium) per hari.</li>
                            <li><strong>Kelebihan Berat Badan:</strong> Menambah beban kerja pompa jantung ke seluruh jaringan.</li>
                            <li><strong>Kurang Aktivitas Fisik:</strong> Meningkatkan tahanan pembuluh darah tepi.</li>
                            <li><strong>Merokok &amp; Alkohol:</strong> Nikotin memicu penyempitan arteri.</li>
                            <li><strong>Stres Kronis:</strong> Memicu pelepasan hormon stres yang menaikkan tekanan darah.</li>
                          </ul>
                        </div>
                      </div>

                      <div className="lg:col-span-5 rounded-3xl bg-white border border-[#E4E9E5] p-6 sm:p-8 shadow-2xs flex flex-col justify-between space-y-5">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <ClipboardList size={18} className="text-[#2A7B76]" aria-hidden="true" />
                            <h5 className="font-bold text-base text-[#1B4D4A] font-heading">
                              Cek Faktor Risiko Mandiri
                            </h5>
                          </div>
                          <p className="text-xs sm:text-sm text-[#6B7476] mb-4">
                            Centang kondisi yang sesuai dengan keseharian Anda saat ini:
                          </p>

                          <div className="space-y-2 text-xs sm:text-sm">
                            {[
                              'Berusia 40 tahun atau lebih',
                              'Ada anggota keluarga menderita hipertensi',
                              'Sering mengonsumsi mi instan, gorengan, atau makanan asin',
                              'Jarang berolahraga (< 150 menit/minggu)',
                              'Memiliki berat badan berlebih',
                              'Sering mengalami stres atau kurang tidur (< 6 jam)',
                            ].map((risk, idx) => (
                              <label
                                key={risk}
                                className="flex items-center gap-3 p-3 rounded-xl bg-[#FAF8F5] border border-[#E4E9E5] cursor-pointer hover:bg-[#EAF5F0] transition min-h-[44px]"
                              >
                                <input
                                  type="checkbox"
                                  checked={!!userRiskChecklist[idx]}
                                  onChange={(e) =>
                                    setUserRiskChecklist((prev) => ({ ...prev, [idx]: e.target.checked }))
                                  }
                                  className="w-4 h-4 rounded accent-[#2A7B76] shrink-0"
                                />
                                <span className="text-[#24353B]">{risk}</span>
                              </label>
                            ))}
                          </div>
                        </div>

                        <div className="pt-3 border-t border-[#E4E9E5] text-xs sm:text-sm">
                          {selectedRiskCount >= 3 ? (
                            <div className="p-3.5 rounded-2xl bg-[#FFF4D6] text-[#4A2B04] font-semibold border border-[#A15C07]/25 flex items-start gap-2">
                              <AlertTriangle size={17} className="text-[#A15C07] shrink-0 mt-0.5" aria-hidden="true" />
                              <span className="tabular-nums">
                                Anda memilih <span className="font-mono">{selectedRiskCount}</span> faktor risiko. Disarankan rutin memeriksa tekanan darah di Puskesmas/fasilitas kesehatan.
                              </span>
                            </div>
                          ) : (
                            <div className="p-3.5 rounded-2xl bg-[#E7F5EC] text-[#1B4D4A] font-semibold border border-[#18794E]/25 flex items-start gap-2">
                              <CheckCircle2 size={17} className="text-[#18794E] shrink-0 mt-0.5" aria-hidden="true" />
                              <span>Tetap jaga pola makan rendah garam dan lakukan aktivitas fisik rutin.</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {modul1Tab === 'gejala' && (
                    <div key="tab-gejala" className="tc-panel-enter rounded-3xl bg-white border border-[#E4E9E5] p-6 sm:p-8 shadow-2xs">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                          <h4 className="text-lg font-bold text-[#1B4D4A] mb-2 font-heading flex items-center gap-2">
                            <AlertTriangle size={19} className="text-[#A15C07]" aria-hidden="true" />
                            <span>Tanda &amp; Gejala yang Perlu Diwaspadai</span>
                          </h4>
                          <p className="text-xs sm:text-sm text-[#6B7476] mb-4">
                            Meski sering tanpa keluhan, lonjakan tekanan darah dapat memicu sinyal berikut:
                          </p>
                          <div className="space-y-2.5 text-xs sm:text-sm">
                            {[
                              { symptom: 'Sakit Kepala Menekan', desc: 'Terutama di tengkuk atau belakang kepala pada pagi hari' },
                              { symptom: 'Pusing & Vertigo', desc: 'Sensasi melayang atau sekeliling terasa berputar' },
                              { symptom: 'Penglihatan Kabur', desc: 'Akibat gangguan pembuluh darah kecil pada retina mata' },
                              { symptom: 'Nyeri Dada & Sesak', desc: 'Tanda beban kerja pompa jantung terlalu berat — segera periksa' },
                              { symptom: 'Telinga Berdenging', desc: 'Suara berdenging akibat tekanan aliran darah meningkat' },
                            ].map((s) => (
                              <div key={s.symptom} className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5]">
                                <div className="font-bold text-[#1B4D4A]">{s.symptom}</div>
                                <div className="text-xs text-[#6B7476] mt-0.5">{s.desc}</div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-lg font-bold text-[#1B4D4A] mb-2 font-heading flex items-center gap-2">
                            <ShieldAlert size={19} className="text-[#B4233C]" aria-hidden="true" />
                            <span>Komplikasi Organ Vital Jangka Panjang</span>
                          </h4>
                          <p className="text-xs sm:text-sm text-[#6B7476] mb-4">
                            Dampak jangka panjang bila tekanan darah tidak dikendalikan dengan obat teratur:
                          </p>
                          <div className="space-y-2.5 text-xs sm:text-sm">
                            {[
                              {
                                title: '1. Otak: Stroke Iskemik & Perdarahan',
                                desc: 'Penyumbatan atau pecahnya pembuluh darah otak yang dapat menyebabkan kelumpuhan.',
                              },
                              {
                                title: '2. Jantung: Penyakit Jantung Koroner & Gagal Jantung',
                                desc: 'Penebalan otot jantung dan penyumbatan arteri koroner.',
                              },
                              {
                                title: '3. Ginjal: Penyakit Ginjal Kronis',
                                desc: 'Kerusakan penyaring ginjal yang dapat berkembang hingga membutuhkan cuci darah.',
                              },
                              {
                                title: '4. Mata: Retinopati Hipertensi',
                                desc: 'Kerusakan pembuluh darah retina mata yang dapat mengganggu penglihatan permanen.',
                              },
                            ].map((comp) => (
                              <div
                                key={comp.title}
                                className="p-3.5 rounded-2xl bg-[#FDECEF] border border-[#B4233C]/20"
                              >
                                <span className="font-bold text-[#8B1A2E] block">{comp.title}</span>
                                <span className="text-xs text-[#6B7476] mt-0.5 block">{comp.desc}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* MODUL 2: ENSIKLOPEDIA 6 GOLONGAN OBAT ANTIHIPERTENSI */}
              {activeEduModule === 'obat' && (
                <div id="modul-golongan-obat" className="space-y-6">
                  <div>
                    <p className="text-xs font-bold font-mono uppercase tracking-wider text-[#2A7B76]">
                      Modul Edukasi 02
                    </p>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#1B4D4A] font-heading">
                      Ensiklopedia 6 Golongan Obat Antihipertensi
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6B7476] mt-1">
                      Klik salah satu kartu obat di bawah ini untuk membaca mekanisme kerja, waktu minum yang tepat, serta efek sampingnya.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {DRUG_DETAILS.map((drug) => (
                      <button
                        key={drug.id}
                        type="button"
                        onClick={() => setSelectedDrugModal(drug)}
                        className="tc-interactive-card text-left rounded-3xl bg-white border border-[#E4E9E5] p-6 shadow-2xs hover:shadow-[0_14px_34px_rgb(27_77_74/9%)] hover:border-[#2A7B76]/50 flex flex-col justify-between group"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-[#1B4D4A] bg-[#EAF5F0] border border-[#DCECE5]">
                              <Pill size={13} className="text-[#2A7B76]" aria-hidden="true" />
                              <span>{drug.badge}</span>
                            </span>
                          </div>

                          <div>
                            <h4 className="text-lg font-bold text-[#1B4D4A] group-hover:text-[#2A7B76] transition font-heading">
                              {drug.name.split(' (')[0]}
                            </h4>
                            <p className="text-xs text-[#6B7476] mt-0.5">{drug.subname}</p>
                          </div>

                          <div className="p-3 rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5]">
                            <span className="text-xs font-semibold text-[#6B7476] block mb-0.5">
                              Contoh Obat:
                            </span>
                            <span className="text-xs sm:text-sm font-bold text-[#1B4D4A]">
                              {drug.examples.join(', ')}
                            </span>
                          </div>

                          <p className="text-xs sm:text-sm text-[#6B7476] line-clamp-3 leading-relaxed">
                            {drug.mechanism}
                          </p>
                        </div>

                        <div className="pt-4 mt-4 border-t border-[#E4E9E5] w-full flex items-center justify-between text-xs font-bold text-[#2A7B76]">
                          <span>Aturan Minum &amp; Efek Samping</span>
                          <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                            <span>Buka Panduan</span>
                            <ArrowRight size={14} aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* MODUL 3: PANDUAN KEPATUHAN OBAT & DIET DASH */}
              {activeEduModule === 'dash' && (
                <div id="modul-panduan-dash" className="space-y-6">
                  <div>
                    <p className="text-xs font-bold font-mono uppercase tracking-wider text-[#2A7B76]">
                      Modul Edukasi 03
                    </p>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#1B4D4A] font-heading">
                      Panduan Kepatuhan Obat &amp; Pola Makan DASH
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                    <div className="rounded-3xl bg-white border border-[#E4E9E5] p-6 sm:p-8 shadow-2xs space-y-5">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-2xl bg-[#EAF5F0] text-[#2A7B76] flex items-center justify-center shrink-0">
                          <ShieldCheck size={22} aria-hidden="true" />
                        </div>
                        <div>
                          <h4 className="text-xl font-bold text-[#1B4D4A] font-heading">
                            4 Pilar Kepatuhan Minum Obat
                          </h4>
                          <p className="text-xs sm:text-sm text-[#6B7476]">
                            Prinsip agar pengobatan efektif dan aman
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                        <MedicationGuideIllustration className="w-full" />
                        <SeniorCoupleIllustration className="w-full" />
                      </div>

                      <div className="space-y-3 text-xs sm:text-sm">
                        {[
                          {
                            num: 1,
                            title: 'Sesuai Resep Dokter',
                            desc: 'Minum obat yang diresepkan khusus untuk Anda. Jangan meminum obat milik orang lain.',
                          },
                          {
                            num: 2,
                            title: 'Konsistensi Jam Minum Setiap Hari',
                            desc: 'Konsumsi pada jam yang sama setiap hari (misalnya 07.00 pagi atau 20.00 malam) agar efek obat stabil.',
                          },
                          {
                            num: 3,
                            title: 'Dilarang Menghentikan Obat Sendiri',
                            desc: 'Meski tekanan darah sudah 120/80 mmHg, obat tetap dilanjutkan. Berhenti mendadak berisiko memicu lonjakan tensi (rebound).',
                          },
                          {
                            num: 4,
                            title: 'Aturan Jika Lupa Minum Obat',
                            desc: 'Segera minum begitu ingat, namun bila dekat dengan jadwal berikutnya, lewati dosis terlupa. Jangan menggandakan dosis.',
                          },
                        ].map((pillar) => (
                          <div
                            key={pillar.num}
                            className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5] flex items-start gap-3.5"
                          >
                            <span className="w-7 h-7 rounded-full bg-[#2A7B76] text-white flex items-center justify-center font-bold font-mono text-xs shrink-0 tabular-nums">
                              {pillar.num}
                            </span>
                            <div>
                              <h5 className="font-bold text-[#1B4D4A] mb-0.5">{pillar.title}</h5>
                              <p className="text-[#6B7476] leading-relaxed">{pillar.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-3xl bg-white border border-[#E4E9E5] p-6 sm:p-8 shadow-2xs space-y-5">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-2xl bg-[#EAF5F0] text-[#2A7B76] flex items-center justify-center shrink-0">
                          <Leaf size={22} aria-hidden="true" />
                        </div>
                        <div>
                          <h4 className="text-xl font-bold text-[#1B4D4A] font-heading">
                            Pola Makan DASH &amp; Gaya Hidup
                          </h4>
                          <p className="text-xs sm:text-sm text-[#6B7476]">
                            Dietary Approaches to Stop Hypertension
                          </p>
                        </div>
                      </div>

                      <PatientEducationIllustration className="w-full max-w-sm mx-auto" />

                      <div className="p-4 rounded-2xl bg-[#FFF4D6] border border-[#A15C07]/25 text-xs sm:text-sm text-[#4A2B04]">
                        <strong className="block mb-1">Batas Konsumsi Garam Harian:</strong>
                        Maksimal <strong>1 sendok teh (5 gram garam dapur atau 2000 mg natrium)</strong> per hari untuk seluruh makanan Anda.
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                        <div className="p-4 rounded-2xl bg-[#E7F5EC] border border-[#18794E]/25">
                          <span className="font-bold text-[#18794E] flex items-center gap-1.5 mb-2">
                            <CheckCircle2 size={16} aria-hidden="true" />
                            <span>Makanan Dianjurkan</span>
                          </span>
                          <ul className="space-y-1 text-[#1B4D4A]">
                            <li>&bull; Sayuran hijau: bayam, brokoli</li>
                            <li>&bull; Buah kaya kalium: pisang, melon</li>
                            <li>&bull; Biji-bijian utuh: nasi merah, oat</li>
                            <li>&bull; Protein rendah lemak: ikan, tempe, tahu</li>
                          </ul>
                        </div>

                        <div className="p-4 rounded-2xl bg-[#FDECEF] border border-[#B4233C]/20">
                          <span className="font-bold text-[#8B1A2E] flex items-center gap-1.5 mb-2">
                            <AlertCircle size={16} aria-hidden="true" />
                            <span>Makanan Dibatasi</span>
                          </span>
                          <ul className="space-y-1 text-[#24353B]">
                            <li>&bull; Makanan asin: ikan asin, kerupuk</li>
                            <li>&bull; Makanan olahan: mi instan, kalengan</li>
                            <li>&bull; Lemak jenuh: jeroan, santan kental</li>
                            <li>&bull; Makanan cepat saji tinggi natrium</li>
                          </ul>
                        </div>
                      </div>

                      <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5] text-xs sm:text-sm">
                        <strong className="text-[#1B4D4A] block mb-1">Aktivitas Fisik Dianjurkan:</strong>
                        <p className="text-[#6B7476] leading-relaxed">
                          Olahraga aerobik intensitas ringan–sedang (jalan santai, bersepeda, atau senam) minimal{' '}
                          <strong>30 menit sehari, 5 hari per minggu</strong> sesuai kondisi kesehatan Anda.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* MODUL 4: CATAT TENSI MANDIRI (SIMULASI LOKAL BROWSER) */}
              {activeEduModule === 'tensi' && (
                <div id="modul-pantau-tensi" className="space-y-6">
                  <div>
                    <p className="text-xs font-bold font-mono uppercase tracking-wider text-[#2A7B76]">
                      Modul Edukasi 04
                    </p>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#1B4D4A] font-heading">
                      Pantau Tekanan Darah Mandiri (Simulasi Lokal)
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6B7476] mt-1">
                      Berlatih mencatat hasil pengukuran tensimeter dan membaca kategorinya secara lokal di browser Anda.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-5 rounded-3xl bg-white border border-[#E4E9E5] p-6 sm:p-8 shadow-2xs space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E4E9E5]">
                        <h4 className="text-lg font-bold text-[#1B4D4A] font-heading">Form Catat Tensi</h4>
                        <button
                          type="button"
                          onClick={() => setShowMeasureGuide(true)}
                          className="text-xs font-bold text-[#2A7B76] hover:underline inline-flex items-center gap-1"
                        >
                          <BookOpen size={14} aria-hidden="true" />
                          <span>Panduan Mengukur</span>
                        </button>
                      </div>

                      <form onSubmit={handleSaveBpLog} className="space-y-4 text-xs sm:text-sm">
                        <div>
                          <label htmlFor="bp-date" className="block font-semibold text-[#1B4D4A] mb-1.5">
                            Tanggal Pengukuran
                          </label>
                          <input
                            id="bp-date"
                            type="date"
                            value={bpDate}
                            onChange={(e) => setBpDate(e.target.value)}
                            className="tc-input font-mono py-2.5 min-h-[44px] text-sm"
                            required
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label htmlFor="bp-sys" className="block font-semibold text-[#1B4D4A] mb-1.5">
                              Sistolik (mmHg)
                            </label>
                            <input
                              id="bp-sys"
                              type="number"
                              min={60}
                              max={260}
                              value={systolicInput}
                              onChange={(e) => setSystolicInput(e.target.value ? Number(e.target.value) : '')}
                              placeholder="120"
                              className="tc-input font-mono py-2.5 min-h-[44px] text-sm tabular-nums"
                              required
                            />
                          </div>
                          <div>
                            <label htmlFor="bp-dia" className="block font-semibold text-[#1B4D4A] mb-1.5">
                              Diastolik (mmHg)
                            </label>
                            <input
                              id="bp-dia"
                              type="number"
                              min={40}
                              max={160}
                              value={diastolicInput}
                              onChange={(e) => setDiastolicInput(e.target.value ? Number(e.target.value) : '')}
                              placeholder="80"
                              className="tc-input font-mono py-2.5 min-h-[44px] text-sm tabular-nums"
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="bp-pulse" className="block font-semibold text-[#1B4D4A] mb-1.5">
                            Denyut Nadi (bpm - opsional)
                          </label>
                          <input
                            id="bp-pulse"
                            type="number"
                            min={35}
                            max={200}
                            value={pulseInput}
                            onChange={(e) => setPulseInput(e.target.value ? Number(e.target.value) : '')}
                            placeholder="74"
                            className="tc-input font-mono py-2.5 min-h-[44px] text-sm tabular-nums"
                          />
                        </div>

                        <div>
                          <label htmlFor="bp-note" className="block font-semibold text-[#1B4D4A] mb-1.5">
                            Catatan Kondisi
                          </label>
                          <input
                            id="bp-note"
                            type="text"
                            value={conditionNote}
                            onChange={(e) => setConditionNote(e.target.value)}
                            placeholder="Misal: Pagi hari sebelum minum obat"
                            className="tc-input py-2.5 min-h-[44px] text-sm"
                          />
                        </div>

                        {systolicInput && diastolicInput && (() => {
                          const preview = getBpCategory(Number(systolicInput), Number(diastolicInput));
                          const PreviewIcon = preview.Icon;
                          return (
                            <div key={preview.label} className={`tc-pill-pop p-3.5 rounded-2xl ${preview.badge}`}>
                              <div className="font-bold flex items-center gap-1.5">
                                <PreviewIcon size={16} aria-hidden="true" />
                                <span>Kategori: {preview.label}</span>
                              </div>
                              <p className="text-xs mt-1">{preview.advice}</p>
                            </div>
                          );
                        })()}

                        <button type="submit" className="tc-btn-primary w-full py-3">
                          <Plus size={16} aria-hidden="true" />
                          <span>Simpan Catatan Lokal</span>
                        </button>

                        {bpSavedNotice && (
                          <div
                            key={bpSavedNotice}
                            role="status"
                            aria-live="polite"
                            className="tc-alert-enter p-3 rounded-xl bg-[#E7F5EC] border border-[#18794E]/25 text-xs font-semibold text-[#18794E] flex items-center gap-2"
                          >
                            <CheckCircle2 size={15} className="shrink-0" aria-hidden="true" />
                            <span>{bpSavedNotice}</span>
                          </div>
                        )}

                        <p className="text-xs text-[#6B7476] flex items-start gap-1.5">
                          <Info size={14} className="text-[#2A7B76] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>Catatan ini bersifat lokal pada browser Anda dan tidak dikirim ke server.</span>
                        </p>
                      </form>
                    </div>

                    <div className="lg:col-span-7 rounded-3xl bg-white border border-[#E4E9E5] p-6 sm:p-8 shadow-2xs space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center pb-4 border-b border-[#E4E9E5]">
                        <div className="sm:col-span-6 space-y-1">
                          <h4 className="text-lg font-bold text-[#1B4D4A] font-heading">
                            Riwayat &amp; Tren Catatan Lokal
                          </h4>
                          <p className="text-xs sm:text-sm text-[#6B7476] tabular-nums">
                            <span className="font-mono font-bold text-[#2A7B76]">{bpHistory.length}</span> entri tersimpan di sesi halaman ini
                          </p>
                        </div>
                        <div className="sm:col-span-3 max-w-[150px] mx-auto sm:ml-auto w-full">
                          <MiddleAgedPatientIllustration />
                        </div>
                        <div className="sm:col-span-3 max-w-[150px] mx-auto sm:ml-auto w-full">
                          <BloodPressureMonitorIllustration />
                        </div>
                      </div>

                      {bpHistory.length > 0 && (
                        <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5]">
                          <div className="text-xs font-bold font-mono text-[#6B7476] mb-2">
                            GRAFIK TREN SISTOLIK &amp; DIASTOLIK TERAKHIR:
                          </div>
                          <div className="h-28 flex items-end justify-around gap-2 pt-4 border-b border-[#E4E9E5]">
                            {bpHistory
                              .slice(0, 6)
                              .reverse()
                              .map((rec) => {
                                const sysRatio = Math.min(1, Math.max(0.2, rec.systolic / 200));
                                const diaRatio = Math.min(1, Math.max(0.15, rec.diastolic / 200));
                                return (
                                  <div key={rec.id} className="flex flex-col items-center space-y-1">
                                    <div className="flex items-end space-x-1 h-20">
                                      <div
                                        style={{ transform: `scaleY(${sysRatio})` }}
                                        className="w-3 h-full rounded-t-sm bg-[#1B4D4A] tc-bar-fill"
                                        title={`Sistolik: ${rec.systolic} mmHg`}
                                      />
                                      <div
                                        style={{ transform: `scaleY(${diaRatio})` }}
                                        className="w-3 h-full rounded-t-sm bg-[#2A7B76] tc-bar-fill"
                                        title={`Diastolik: ${rec.diastolic} mmHg`}
                                      />
                                    </div>
                                    <span className="text-[11px] font-mono text-[#6B7476] tabular-nums">
                                      {rec.date.slice(5)}
                                    </span>
                                  </div>
                                );
                              })}
                          </div>
                          <div className="flex items-center justify-center gap-6 text-xs text-[#6B7476] mt-2">
                            <span className="inline-flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-xs bg-[#1B4D4A]" />
                              <span>Sistolik</span>
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-xs bg-[#2A7B76]" />
                              <span>Diastolik</span>
                            </span>
                          </div>
                        </div>
                      )}

                      <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                        {bpHistory.length === 0 ? (
                          <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5] text-center text-sm text-[#6B7476]">
                            Belum ada catatan. Gunakan formulir di sebelah kiri untuk menambahkan catatan baru.
                          </div>
                        ) : (
                          bpHistory.map((rec) => {
                            const cat = getBpCategory(rec.systolic, rec.diastolic);
                            const CatIcon = cat.Icon;
                            return (
                              <div
                                key={rec.id}
                                className="tc-message-enter p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5] flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm"
                              >
                                <div>
                                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7476]">
                                    <span className="font-mono tabular-nums">{rec.date}</span>
                                    {rec.isExample && (
                                      <span className="px-2 py-0.5 rounded-md bg-white border border-[#E4E9E5] font-semibold text-[#2A7B76]">
                                        Contoh Edukasi
                                      </span>
                                    )}
                                    <span>&bull; {rec.conditionNote}</span>
                                  </div>
                                  <div className="text-base font-extrabold text-[#1B4D4A] font-mono mt-0.5 tabular-nums">
                                    {rec.systolic} / {rec.diastolic}{' '}
                                    <span className="text-xs font-sans font-normal text-[#6B7476]">mmHg</span>
                                    {rec.pulse && (
                                      <span className="text-xs font-sans text-[#6B7476] font-normal ml-3">
                                        Nadi: <span className="font-mono">{rec.pulse}</span> bpm
                                      </span>
                                    )}
                                  </div>
                                </div>

                                <div className="flex items-center gap-2">
                                  <span
                                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${cat.badge}`}
                                  >
                                    <CatIcon size={13} aria-hidden="true" />
                                    <span>{cat.label}</span>
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveBpLog(rec.id)}
                                    aria-label="Hapus catatan"
                                    className="w-8 h-8 rounded-full hover:bg-white border border-transparent hover:border-[#E4E9E5] flex items-center justify-center text-[#6B7476] hover:text-[#B4233C] transition"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                </div>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* MODUL 5: CHATBOT EDUKASI AI */}
              {activeEduModule === 'chatbot' && (
                <div id="modul-chatbot-ai" className="max-w-4xl mx-auto space-y-5">
                  <div>
                    <p className="text-xs font-bold font-mono uppercase tracking-wider text-[#2A7B76]">
                      Modul Edukasi 05
                    </p>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#1B4D4A] font-heading">
                      Chatbot Edukasi Generative AI TensiCare
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6B7476] mt-1">
                      Tanya jawab seputar obat antihipertensi, aturan minum, dan efek samping berbasis dokumen pedoman klinis resmi melalui backend RAG.
                    </p>
                  </div>

                  <ChatBot respondentCode="PUBLIC-EDU" />
                </div>
              )}

              {/* MODUL 6: KUIS EVALUASI PENGETAHUAN MANDIRI */}
              {activeEduModule === 'kuis' && (
                <div id="modul-evaluasi" className="max-w-4xl mx-auto space-y-5">
                  <div>
                    <p className="text-xs font-bold font-mono uppercase tracking-wider text-[#2A7B76]">
                      Modul Evaluasi 06
                    </p>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#1B4D4A] font-heading">
                      Kuis Uji Pengetahuan Hipertensi &amp; Obat
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6B7476] mt-1">
                      Latihan 10 soal mandiri untuk mengecek pemahaman sebelum mengikuti program penelitian 6 tahap.
                    </p>
                  </div>

                  <div className="rounded-3xl bg-white border border-[#E4E9E5] p-6 sm:p-8 shadow-2xs">
                    {quizStep === 'profile' && (
                      <div key="quiz-profile" className="tc-step-enter max-w-xl mx-auto space-y-5">
                        <div className="text-center pb-4 border-b border-[#E4E9E5]">
                          <div className="w-12 h-12 rounded-2xl bg-[#EAF5F0] text-[#2A7B76] flex items-center justify-center mx-auto mb-3">
                            <User size={22} aria-hidden="true" />
                          </div>
                          <h4 className="text-xl font-bold text-[#1B4D4A] font-heading">
                            Data Singkat Peserta Latihan Kuis
                          </h4>
                          <p className="text-xs sm:text-sm text-[#6B7476] mt-1">
                            Latihan lokal ini tidak disimpan ke database. Untuk pengumpulan data riset resmi, gunakan bagian Peneliti / tombol &ldquo;Mulai Penelitian&rdquo;.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                          <div>
                            <label htmlFor="quiz-code" className="block font-semibold text-[#1B4D4A] mb-1.5">
                              Kode Peserta
                            </label>
                            <input
                              id="quiz-code"
                              type="text"
                              value={respondentCode}
                              onChange={(e) => setRespondentCode(e.target.value.toUpperCase())}
                              className="tc-input font-mono py-2.5 min-h-[44px]"
                              required
                            />
                          </div>

                          <div>
                            <label htmlFor="quiz-age" className="block font-semibold text-[#1B4D4A] mb-1.5">
                              Usia (Tahun)
                            </label>
                            <input
                              id="quiz-age"
                              type="number"
                              min={18}
                              max={120}
                              value={respondentAge}
                              onChange={(e) => setRespondentAge(Number(e.target.value))}
                              className="tc-input font-mono py-2.5 min-h-[44px] tabular-nums"
                              required
                            />
                          </div>

                          <div>
                            <label htmlFor="quiz-gender" className="block font-semibold text-[#1B4D4A] mb-1.5">
                              Jenis Kelamin
                            </label>
                            <select
                              id="quiz-gender"
                              value={respondentGender}
                              onChange={(e) => setRespondentGender(e.target.value as 'M' | 'F')}
                              className="tc-input py-2.5 min-h-[44px]"
                            >
                              <option value="M">Laki-laki</option>
                              <option value="F">Perempuan</option>
                            </select>
                          </div>

                          <div>
                            <label htmlFor="quiz-edu" className="block font-semibold text-[#1B4D4A] mb-1.5">
                              Pendidikan Terakhir
                            </label>
                            <select
                              id="quiz-edu"
                              value={respondentEducation}
                              onChange={(e) => setRespondentEducation(e.target.value)}
                              className="tc-input py-2.5 min-h-[44px]"
                            >
                              <option value="SD">SD</option>
                              <option value="SMP">SMP</option>
                              <option value="SMA / Sederajat">SMA / Sederajat</option>
                              <option value="Diploma / Sarjana">Diploma / Sarjana</option>
                            </select>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setQuizStep('quiz')}
                          className="tc-btn-primary w-full py-3"
                        >
                          <span>Mulai Kuis 10 Soal</span>
                          <ArrowRight size={17} aria-hidden="true" />
                        </button>
                      </div>
                    )}

                    {quizStep === 'quiz' && (
                      <div
                        key={`quiz-q-${quizIndex}`}
                        className={`${quizDirection === 'backward' ? 'tc-step-back' : 'tc-step-enter'} space-y-5`}
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-[#6B7476] tabular-nums">
                            <span className="text-[#2A7B76]">
                              Soal <span className="font-mono">{quizIndex + 1}/{EVALUATION_QUESTIONS.length}</span>
                            </span>
                            <span className="font-mono">
                              {Math.round(((quizIndex + 1) / EVALUATION_QUESTIONS.length) * 100)}%
                            </span>
                          </div>
                          <div
                            role="progressbar"
                            aria-valuenow={Math.round(((quizIndex + 1) / EVALUATION_QUESTIONS.length) * 100)}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-label="Progres kuis evaluasi mandiri"
                            className="h-2.5 w-full bg-[#DCECE5]/70 rounded-full overflow-hidden"
                          >
                            <div
                              className="h-full w-full bg-[#2A7B76] rounded-full tc-progress-fill"
                              style={{
                                transform: `scaleX(${(quizIndex + 1) / EVALUATION_QUESTIONS.length})`,
                              }}
                            />
                          </div>
                        </div>

                        <h4 className="text-base sm:text-xl font-bold text-[#1B4D4A] leading-snug font-heading tabular-nums">
                          {quizIndex + 1}. {EVALUATION_QUESTIONS[quizIndex].question}
                        </h4>

                        <div className="space-y-2.5">
                          {EVALUATION_QUESTIONS[quizIndex].options.map((opt, optIdx) => {
                            const isSelected = selectedAnswers[quizIndex] === optIdx;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => {
                                  setSelectedAnswers((prev) => ({ ...prev, [quizIndex]: optIdx }));
                                  setShowExplanation(true);
                                }}
                                className={`tc-press w-full min-h-[52px] text-left p-3.5 rounded-2xl border text-xs sm:text-sm font-medium flex items-center justify-between gap-3 ${
                                  isSelected
                                    ? 'tc-choice-selected border-[#2A7B76] bg-[#EAF5F0] text-[#1B4D4A]'
                                    : 'border-[#E4E9E5] bg-[#FAF8F5] hover:bg-[#EAF5F0]/60 text-[#24353B]'
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <span
                                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold font-mono shrink-0 ${
                                      isSelected
                                        ? 'bg-[#2A7B76] text-white'
                                        : 'bg-white text-[#6B7476] border border-[#E4E9E5]'
                                    }`}
                                  >
                                    {String.fromCharCode(65 + optIdx)}
                                  </span>
                                  <span>{opt}</span>
                                </div>
                                {isSelected && (
                                  <Check size={17} className="text-[#2A7B76] shrink-0 tc-pill-pop" aria-hidden="true" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {selectedAnswers[quizIndex] !== undefined && showExplanation && (
                          <div className="tc-panel-enter p-4 rounded-2xl bg-[#EAF5F0] border border-[#DCECE5] text-xs sm:text-sm text-[#24353B] leading-relaxed">
                            <div className="font-bold text-[#1B4D4A] flex items-center gap-1.5 mb-1">
                              {selectedAnswers[quizIndex] === EVALUATION_QUESTIONS[quizIndex].correct ? (
                                <>
                                  <CheckCircle2 size={16} className="text-[#18794E]" aria-hidden="true" />
                                  <span>Jawaban Anda Benar</span>
                                </>
                              ) : (
                                <>
                                  <Info size={16} className="text-[#2A7B76]" aria-hidden="true" />
                                  <span>Pembahasan Jawaban Benar</span>
                                </>
                              )}
                            </div>
                            {EVALUATION_QUESTIONS[quizIndex].explanation}
                          </div>
                        )}

                        <div className="flex items-center justify-between pt-4 border-t border-[#E4E9E5] gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              if (quizIndex > 0) {
                                setQuizDirection('backward');
                                const nextIdx = quizIndex - 1;
                                setQuizIndex(nextIdx);
                                setShowExplanation(selectedAnswers[nextIdx] !== undefined);
                              }
                            }}
                            disabled={quizIndex === 0}
                            className="tc-btn-secondary px-4 text-xs sm:text-sm disabled:opacity-45"
                          >
                            Sebelumnya
                          </button>

                          {quizIndex < EVALUATION_QUESTIONS.length - 1 ? (
                            <button
                              type="button"
                              onClick={() => {
                                setQuizDirection('forward');
                                const nextIdx = quizIndex + 1;
                                setQuizIndex(nextIdx);
                                setShowExplanation(selectedAnswers[nextIdx] !== undefined);
                              }}
                              className="tc-btn-primary px-5 text-xs sm:text-sm"
                            >
                              <span>Selanjutnya</span>
                              <ArrowRight size={16} aria-hidden="true" />
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setQuizStep('result')}
                              className="tc-btn-primary px-6 text-xs sm:text-sm"
                            >
                              <span>Selesai &amp; Lihat Skor</span>
                              <ArrowRight size={16} aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>
                    )}

                    {quizStep === 'result' && (
                      <div key="quiz-result" className="tc-step-enter text-center py-4 space-y-5">
                        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#EAF5F0] border border-[#DCECE5] flex items-center justify-center text-[#2A7B76]">
                          <Award size={32} aria-hidden="true" />
                        </div>
                        <div>
                          <h4 className="text-2xl font-extrabold text-[#1B4D4A] font-heading">
                            Evaluasi Mandiri Selesai
                          </h4>
                          <p className="text-xs sm:text-sm text-[#6B7476] mt-1 font-mono">
                            Peserta: {respondentCode}
                          </p>
                        </div>

                        <div className="inline-block p-6 rounded-3xl bg-[#FAF8F5] border border-[#E4E9E5] min-w-[240px]">
                          <div className="text-4xl sm:text-5xl font-extrabold text-[#2A7B76] font-mono tabular-nums">
                            {calculateQuizScore()}{' '}
                            <span className="text-xl text-[#6B7476]">/ 100</span>
                          </div>
                          <p className="text-xs sm:text-sm font-semibold text-[#1B4D4A] mt-2">
                            {calculateQuizScore() >= 80
                              ? 'Tingkat pemahaman sangat baik'
                              : 'Terus pelajari kembali materi obat dan diet DASH'}
                          </p>
                        </div>

                        <div className="flex flex-wrap justify-center gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedAnswers({});
                              setShowExplanation(false);
                              setQuizIndex(0);
                              setQuizStep('quiz');
                            }}
                            className="tc-btn-secondary px-5 text-xs sm:text-sm"
                          >
                            Ulangi Kuis
                          </button>
                          {onLaunchApp && (
                            <button
                              type="button"
                              onClick={onLaunchApp}
                              className="tc-btn-primary px-6 text-xs sm:text-sm"
                            >
                              <span>Lanjut Alur Kuesioner Riset 6 Tahap</span>
                              <ArrowRight size={16} aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Bottom Module Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#DCECE5]">
            <button
              type="button"
              disabled={currentModuleIndex <= 0}
              onClick={() => {
                if (currentModuleIndex > 0) {
                  openEduModule(EDU_MODULES[currentModuleIndex - 1].id);
                }
              }}
              className="tc-btn-secondary text-xs sm:text-sm px-4 py-2 disabled:opacity-45"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>
                {currentModuleIndex > 0
                  ? `Modul ${EDU_MODULES[currentModuleIndex - 1].step}: ${EDU_MODULES[currentModuleIndex - 1].shortTitle}`
                  : 'Modul Pertama'}
              </span>
            </button>

            <span className="text-xs font-mono text-[#6B7476] tabular-nums">
              Menampilkan Modul {currentModuleIndex + 1} dari {EDU_MODULES.length}
            </span>

            <button
              type="button"
              disabled={currentModuleIndex >= EDU_MODULES.length - 1}
              onClick={() => {
                if (currentModuleIndex < EDU_MODULES.length - 1) {
                  openEduModule(EDU_MODULES[currentModuleIndex + 1].id);
                }
              }}
              className="tc-btn-primary text-xs sm:text-sm px-4 py-2 disabled:opacity-45"
            >
              <span>
                {currentModuleIndex < EDU_MODULES.length - 1
                  ? `Modul ${EDU_MODULES[currentModuleIndex + 1].step}: ${EDU_MODULES[currentModuleIndex + 1].shortTitle}`
                  : 'Modul Terakhir'}
              </span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          BAGIAN 3: UNTUK PENELITI — ALUR RISET 6 TAHAP & PORTAL PENELITI
      ========================================================================== */}
      <section
        id="bagian-peneliti"
        className="scroll-mt-24 py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10"
      >
        <div className="max-w-3xl space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EAF5F0] border border-[#DCECE5] text-xs font-bold font-mono uppercase tracking-wider text-[#2A7B76]">
            <Microscope size={14} aria-hidden="true" />
            <span>Bagian Peneliti &amp; Manajemen Riset</span>
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1B4D4A] font-heading">
            Alur Pengumpulan Data 6 Tahap &amp; Portal Peneliti
          </h2>
          <p className="text-sm sm:text-base text-[#6B7476] leading-relaxed">
            Seluruh instrumen penelitian—mulai dari Informed Consent, identifikasi kode responden <span className="font-mono font-semibold text-[#1B4D4A]">RO-XXX</span>, Pretest, Edukasi &amp; Chatbot AI, Posttest &amp; SUS, hingga rekap CSV—terpisah rapi dari area baca publik agar mudah dijalankan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 6-Stage Research Roadmap */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-[#E4E9E5] p-6 sm:p-8 shadow-2xs space-y-5">
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#E4E9E5]">
              <h3 className="text-lg font-bold text-[#1B4D4A] font-heading">
                Tahapan Protokol Responden (Tahap 1–6)
              </h3>
              <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-[#EAF5F0] text-[#1B4D4A] font-semibold">
                Format RO-XXX
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {[
                {
                  step: 'Tahap 1',
                  title: 'Informed Consent',
                  desc: 'Persetujuan sukarela & validasi kode responden (RO-001 dst.).',
                },
                {
                  step: 'Tahap 2',
                  title: 'Profil Responden',
                  desc: 'Usia, jenis kelamin, pendidikan, pekerjaan, riwayat obat & komorbiditas.',
                },
                {
                  step: 'Tahap 3',
                  title: 'Kuesioner Pretest',
                  desc: 'Pengukuran pengetahuan awal sebelum intervensi edukasi.',
                },
                {
                  step: 'Tahap 4',
                  title: 'Edukasi & Chatbot AI',
                  desc: 'Pembelajaran hipertensi/obat dan interaksi Chatbot RAG.',
                },
                {
                  step: 'Tahap 5',
                  title: 'Posttest & Skor SUS',
                  desc: 'Evaluasi peningkatan pengetahuan dan System Usability Scale.',
                },
                {
                  step: 'Tahap 6',
                  title: 'Ringkasan & Ekspor CSV',
                  desc: 'Rekap hasil responden dan unduh berkas CSV penelitian.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5] space-y-1"
                >
                  <span className="text-[11px] font-bold font-mono uppercase tracking-wider text-[#2A7B76]">
                    {item.step}
                  </span>
                  <h4 className="text-sm font-bold text-[#1B4D4A] font-heading">{item.title}</h4>
                  <p className="text-xs text-[#6B7476] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Dedicated Researcher Action Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl bg-[#1B4D4A] text-white p-6 sm:p-7 space-y-4 shadow-[0_14px_34px_rgb(27_77_74/14%)]">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-[#EAF5F0]">
                <ClipboardCheck size={14} aria-hidden="true" />
                <span>Sesi Pengambilan Data Responden</span>
              </div>
              <h3 className="text-xl font-bold font-heading text-white">
                Jalankan Alur Penelitian 6 Tahap
              </h3>
              <p className="text-xs sm:text-sm text-[#DCECE5] leading-relaxed">
                Gunakan mode ini saat mendampingi responden mengisi Informed Consent hingga Posttest &amp; SUS.
              </p>
              {onLaunchApp && (
                <button
                  type="button"
                  onClick={onLaunchApp}
                  className="tc-press w-full min-h-[46px] px-5 py-3 rounded-full bg-[#2A7B76] hover:bg-[#348E88] text-white text-sm font-bold inline-flex items-center justify-center gap-2"
                >
                  <span>Mulai Sesi Tahap 1–6</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="rounded-3xl bg-white border border-[#E4E9E5] p-6 sm:p-7 space-y-4 shadow-2xs">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#EAF5F0] text-[#2A7B76] flex items-center justify-center shrink-0">
                  <Database size={19} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1B4D4A] font-heading">
                    Portal Peneliti &amp; Ekspor Data
                  </h3>
                  <p className="text-xs text-[#6B7476]">
                    Pantau status koneksi server &amp; unduh CSV sesi lokal
                  </p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#6B7476] leading-relaxed">
                Portal peneliti menampilkan status layanan backend secara jujur (tanpa data dummy) dan menyediakan unduhan CSV hasil sesi yang baru diselesaikan.
              </p>
              <div className="flex flex-wrap gap-2.5">
                {onAdminClick && (
                  <button
                    type="button"
                    onClick={onAdminClick}
                    className="tc-btn-secondary flex-1 text-xs sm:text-sm px-4 py-2.5"
                  >
                    <FileSpreadsheet size={16} className="text-[#2A7B76]" aria-hidden="true" />
                    <span>Buka Portal Peneliti</span>
                  </button>
                )}
                {onDesignSystemClick && (
                  <button
                    type="button"
                    onClick={onDesignSystemClick}
                    className="tc-btn-secondary text-xs px-4 py-2.5"
                  >
                    <Palette size={15} className="text-[#2A7B76]" aria-hidden="true" />
                    <span>UI Kit</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal Detail Golongan Obat */}
      {selectedDrugModal && (
        <div
          className="tc-backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-[#1B4D4A]/45 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drug-modal-title"
          onClick={() => setSelectedDrugModal(null)}
        >
          <div
            className="tc-modal-enter bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-[#E4E9E5] max-h-[90vh] overflow-y-auto space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E4E9E5]">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-[#1B4D4A] bg-[#EAF5F0] mb-2">
                  <Pill size={13} className="text-[#2A7B76]" aria-hidden="true" />
                  <span>{selectedDrugModal.badge}</span>
                </span>
                <h3
                  id="drug-modal-title"
                  className="text-xl sm:text-2xl font-bold text-[#1B4D4A] font-heading"
                >
                  {selectedDrugModal.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#6B7476]">{selectedDrugModal.subname}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDrugModal(null)}
                aria-label="Tutup panduan obat"
                className="w-10 h-10 rounded-full bg-[#FAF8F5] hover:bg-[#EAF5F0] border border-[#E4E9E5] flex items-center justify-center text-[#1B4D4A] shrink-0"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E4E9E5]">
                <strong className="text-[#1B4D4A] block mb-1">Contoh Obat Generik Umum:</strong>
                <span className="text-[#24353B] font-semibold">
                  {selectedDrugModal.examples.join(', ')}
                </span>
              </div>

              <div>
                <strong className="text-[#1B4D4A] block mb-1">Bagaimana Obat Ini Bekerja?</strong>
                <p className="text-[#6B7476] leading-relaxed">{selectedDrugModal.mechanism}</p>
              </div>

              <div>
                <strong className="text-[#1B4D4A] block mb-1">Indikasi Klinis Umum:</strong>
                <p className="text-[#6B7476] leading-relaxed">{selectedDrugModal.indications}</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#EAF5F0] border border-[#DCECE5]">
                <strong className="text-[#1B4D4A] block mb-1">Aturan Waktu Minum yang Tepat:</strong>
                <p className="text-[#24353B] leading-relaxed">{selectedDrugModal.timing}</p>
              </div>

              <div>
                <strong className="text-[#1B4D4A] block mb-1">Efek Samping yang Perlu Diwaspadai:</strong>
                <ul className="list-disc list-inside space-y-1 text-[#6B7476]">
                  {selectedDrugModal.sideEffects.map((ef) => (
                    <li key={ef}>{ef}</li>
                  ))}
                </ul>
              </div>

              <div>
                <strong className="text-[#1B4D4A] block mb-1">Tips Pasien:</strong>
                <ul className="list-disc list-inside space-y-1 text-[#6B7476]">
                  {selectedDrugModal.tips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-[#FDECEF] border border-[#B4233C]/25 text-[#8B1A2E]">
                <strong>Peringatan Penting:</strong> {selectedDrugModal.contraindications}
              </div>
            </div>

            <div className="pt-4 border-t border-[#E4E9E5] flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedDrugModal(null)}
                className="tc-btn-primary px-6"
              >
                Tutup Panduan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Panduan Mengukur Tensi */}
      {showMeasureGuide && (
        <div
          className="tc-backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-[#1B4D4A]/45 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="measure-guide-title"
          onClick={() => setShowMeasureGuide(false)}
        >
          <div
            className="tc-modal-enter bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#E4E9E5] space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#E4E9E5]">
              <h4
                id="measure-guide-title"
                className="text-lg font-bold text-[#1B4D4A] font-heading"
              >
                Panduan Pengukuran Tekanan Darah yang Benar
              </h4>
              <button
                type="button"
                onClick={() => setShowMeasureGuide(false)}
                aria-label="Tutup panduan pengukuran"
                className="w-10 h-10 rounded-full bg-[#FAF8F5] hover:bg-[#EAF5F0] border border-[#E4E9E5] flex items-center justify-center text-[#1B4D4A]"
              >
                <X size={18} />
              </button>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-[#6B7476] leading-relaxed">
              {[
                {
                  step: 1,
                  title: 'Istirahat 5 Menit',
                  desc: 'Duduk tenang sebelum pengukuran. Hindari rokok, kopi/teh, dan olahraga berat 30 menit sebelumnya.',
                },
                {
                  step: 2,
                  title: 'Posisi Duduk Benar',
                  desc: 'Punggung bersandar tegak di kursi, kedua kaki menapak rata di lantai tanpa menyilang.',
                },
                {
                  step: 3,
                  title: 'Posisi Manset',
                  desc: 'Pasang manset di lengan atas tanpa terhalang pakaian tebal, sejajar ketinggian jantung.',
                },
                {
                  step: 4,
                  title: 'Tetap Tenang',
                  desc: 'Jangan bergerak atau berbicara selama alat tensimeter digital sedang mengukur.',
                },
              ].map((item) => (
                <li key={item.step} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#EAF5F0] text-[#2A7B76] flex items-center justify-center font-bold font-mono text-xs shrink-0 tabular-nums">
                    {item.step}
                  </span>
                  <span>
                    <strong className="text-[#1B4D4A]">{item.title}:</strong> {item.desc}
                  </span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setShowMeasureGuide(false)}
              className="tc-btn-primary w-full"
            >
              Saya Mengerti
            </button>
          </div>
        </div>
      )}

      {/* =========================================================================
          FOOTER & MEDICAL DISCLAIMER
      ========================================================================== */}
      <footer className="border-t border-[#E4E9E5] bg-white pt-12 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between pb-6 border-b border-[#E4E9E5] gap-6 text-center md:text-left">
            <div>
              <div className="flex justify-center md:justify-start mb-2">
                <TensiCareLogo size="md" showTagline />
              </div>
              <p className="text-sm font-semibold text-[#1B4D4A]">
                Platform Edukasi Hipertensi &amp; Kepatuhan Pengobatan
              </p>
              <p className="text-xs text-[#6B7476] mt-0.5">
                Dirancang untuk mendampingi pasien hipertensi lintas usia dan penelitian kefarmasian.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-[#6B7476]">
              <button
                type="button"
                onClick={() => scrollTo('tentang-tensicare')}
                className="hover:text-[#2A7B76] transition"
              >
                Tentang
              </button>
              <button
                type="button"
                onClick={() => scrollTo('bagian-pasien')}
                className="hover:text-[#2A7B76] transition"
              >
                Bagian Pasien
              </button>
              <button
                type="button"
                onClick={() => scrollTo('bagian-peneliti')}
                className="hover:text-[#2A7B76] transition"
              >
                Bagian Peneliti
              </button>
              {onPatientClick && (
                <button
                  type="button"
                  onClick={onPatientClick}
                  className="hover:text-[#2A7B76] transition"
                >
                  Portal Pasien
                </button>
              )}
              {onAdminClick && (
                <button
                  type="button"
                  onClick={onAdminClick}
                  className="text-[#2A7B76] hover:underline"
                >
                  Portal Peneliti
                </button>
              )}
              {onDesignSystemClick && (
                <button
                  type="button"
                  onClick={onDesignSystemClick}
                  className="hover:text-[#2A7B76] transition"
                >
                  UI Kit
                </button>
              )}
            </div>
          </div>

          <div className="text-center space-y-2">
            <p className="max-w-3xl mx-auto leading-relaxed text-xs text-[#6B7476]">
              <strong>Disclaimer Medis:</strong> Materi edukasi pada TensiCare disusun mengacu pada Pedoman Pelayanan Kefarmasian pada Hipertensi (Kemenkes RI) dan Konsensus Penatalaksanaan Hipertensi (InaSH). Informasi ini bertujuan untuk edukasi pasien dan penelitian kesehatan, bukan pengganti konsultasi medis langsung maupun resep dokter.
            </p>
            <p className="text-xs text-[#6B7476]">
              &copy; {new Date().getFullYear()} TensiCare &bull; Pahami. Peduli. Kendalikan.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
