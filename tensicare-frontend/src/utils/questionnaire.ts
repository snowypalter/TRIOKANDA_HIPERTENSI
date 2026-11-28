// Questionnaire data for research

export const PRETEST_QUESTIONS = [
  {
    id: 'pretest-1',
    question: 'Saya memahami apa itu hipertensi',
    category: 'knowledge',
  },
  {
    id: 'pretest-2',
    question: 'Saya tahu gejala-gejala hipertensi',
    category: 'knowledge',
  },
  {
    id: 'pretest-3',
    question: 'Saya memahami pentingnya kontrol tekanan darah',
    category: 'awareness',
  },
  {
    id: 'pretest-4',
    question: 'Saya tahu cara mengukur tekanan darah dengan benar',
    category: 'knowledge',
  },
  {
    id: 'pretest-5',
    question: 'Saya memahami jenis-jenis obat antihipertensi',
    category: 'knowledge',
  },
  {
    id: 'pretest-6',
    question: 'Saya tahu pentingnya minum obat secara teratur',
    category: 'awareness',
  },
  {
    id: 'pretest-7',
    question: 'Saya memahami efek samping obat hipertensi',
    category: 'knowledge',
  },
  {
    id: 'pretest-8',
    question: 'Saya tahu gaya hidup sehat untuk penderita hipertensi',
    category: 'knowledge',
  },
];

export const POSTTEST_QUESTIONS = [
  {
    id: 'posttest-1',
    question: 'Saya memahami apa itu hipertensi',
    category: 'knowledge',
  },
  {
    id: 'posttest-2',
    question: 'Saya tahu gejala-gejala hipertensi',
    category: 'knowledge',
  },
  {
    id: 'posttest-3',
    question: 'Saya memahami pentingnya kontrol tekanan darah',
    category: 'awareness',
  },
  {
    id: 'posttest-4',
    question: 'Saya tahu cara mengukur tekanan darah dengan benar',
    category: 'knowledge',
  },
  {
    id: 'posttest-5',
    question: 'Saya memahami jenis-jenis obat antihipertensi',
    category: 'knowledge',
  },
  {
    id: 'posttest-6',
    question: 'Saya tahu pentingnya minum obat secara teratur',
    category: 'awareness',
  },
  {
    id: 'posttest-7',
    question: 'Saya memahami efek samping obat hipertensi',
    category: 'knowledge',
  },
  {
    id: 'posttest-8',
    question: 'Saya tahu gaya hidup sehat untuk penderita hipertensi',
    category: 'knowledge',
  },
];

// System Usability Scale (SUS) - 10 pertanyaan standar
export const SUS_QUESTIONS = [
  {
    id: 'sus-1',
    question: 'Saya ingin menggunakan sistem ini lagi',
    isPositive: true,
  },
  {
    id: 'sus-2',
    question: 'Sistem ini terlalu rumit',
    isPositive: false,
  },
  {
    id: 'sus-3',
    question: 'Sistem ini mudah digunakan',
    isPositive: true,
  },
  {
    id: 'sus-4',
    question: 'Saya memerlukan dukungan teknis untuk menggunakan sistem ini',
    isPositive: false,
  },
  {
    id: 'sus-5',
    question: 'Fitur-fitur dalam sistem ini terintegrasi dengan baik',
    isPositive: true,
  },
  {
    id: 'sus-6',
    question: 'Ada terlalu banyak ketidakkonsistenan dalam sistem ini',
    isPositive: false,
  },
  {
    id: 'sus-7',
    question: 'Saya pikir kebanyakan orang akan belajar menggunakan sistem ini dengan cepat',
    isPositive: true,
  },
  {
    id: 'sus-8',
    question: 'Sistem ini sangat membingungkan untuk digunakan',
    isPositive: false,
  },
  {
    id: 'sus-9',
    question: 'Saya merasa percaya diri menggunakan sistem ini',
    isPositive: true,
  },
  {
    id: 'sus-10',
    question: 'Saya perlu belajar banyak hal sebelum bisa menggunakan sistem ini',
    isPositive: false,
  },
];

/**
 * Hitung SUS score (0-100)
 */
export const calculateSUSScore = (responses: number[]): number => {
  if (responses.length !== 10) {
    throw new Error('SUS requires exactly 10 responses');
  }

  let score = 0;

  // Hitung dengan formula standar SUS
  for (let i = 0; i < 10; i++) {
    if (SUS_QUESTIONS[i].isPositive) {
      // Positive question: score = response - 1
      score += responses[i] - 1;
    } else {
      // Negative question: score = 5 - response
      score += 5 - responses[i];
    }
  }

  // Kalikan dengan 2.5 untuk mendapatkan skor 0-100
  return score * 2.5;
};

/**
 * Interpretasi SUS score
 */
export const interpretSUSScore = (score: number): string => {
  if (score >= 85) return 'Excellent';
  if (score >= 72) return 'Good';
  if (score >= 51) return 'OK';
  if (score >= 35) return 'Poor';
  return 'Not Acceptable';
};
