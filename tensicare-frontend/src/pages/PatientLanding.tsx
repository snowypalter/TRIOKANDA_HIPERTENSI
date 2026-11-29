import React, { useState } from 'react';
import {
  ChevronDown,
  Leaf,
  Heart,
  BookOpen,
  Users,
  ArrowRight,
  Shield,
  Zap,
  TrendingUp,
  MessageCircle,
  Clock,
  BarChart3,
} from '../components/Icons';

const PatientLanding: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="bg-cream-50 overflow-hidden">
      {/* Navigation */}
      <nav className="bg-teal-900 text-cream-50 shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Heart className="text-orange-500" size={28} />
              <span className="text-xl font-bold">TensiCare Pasien</span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection('home')}
                className="hover:text-orange-400 transition"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('features')}
                className="hover:text-orange-400 transition"
              >
                Fitur
              </button>
              <button
                onClick={() => scrollToSection('benefits')}
                className="hover:text-orange-400 transition"
              >
                Manfaat
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="hover:text-orange-400 transition"
              >
                Kontak
              </button>
            </div>

            <div className="hidden md:block">
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full font-semibold transition transform hover:scale-105">
                Mulai Belajar
              </button>
            </div>

            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <ChevronDown
                size={24}
                className={`transform transition ${isMenuOpen ? 'rotate-180' : ''}`}
              />
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              <button
                onClick={() => scrollToSection('home')}
                className="block w-full text-left px-4 py-2 hover:bg-teal-800 rounded"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('features')}
                className="block w-full text-left px-4 py-2 hover:bg-teal-800 rounded"
              >
                Fitur
              </button>
              <button
                onClick={() => scrollToSection('benefits')}
                className="block w-full text-left px-4 py-2 hover:bg-teal-800 rounded"
              >
                Manfaat
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="block w-full text-left px-4 py-2 hover:bg-teal-800 rounded"
              >
                Kontak
              </button>
              <button className="w-full bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-full font-semibold transition mt-2">
                Mulai Belajar
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative bg-gradient-to-br from-teal-900 via-teal-800 to-teal-700 text-cream-50 py-20 md:py-32 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500 opacity-5 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500 opacity-5 rounded-full blur-3xl -ml-32 -mb-32"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                💚 Kesehatan Anda Prioritas Kami
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Pahami & Atasi Hipertensi Bersama
              </h1>
              <p className="text-lg text-cream-100 leading-relaxed">
                Platform pembelajaran interaktif dengan materi edukasi lengkap, chatbot AI cerdas, dan dukungan komunitas untuk membantu Anda mengelola tekanan darah dengan percaya diri.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold transition transform hover:scale-105 flex items-center justify-center space-x-2">
                  <span>Mulai Sekarang</span>
                  <ArrowRight size={20} />
                </button>
                <button className="border-2 border-cream-50 hover:bg-cream-50 hover:text-teal-900 text-cream-50 px-8 py-3 rounded-full font-semibold transition">
                  Lihat Demo
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-3 gap-4 pt-8">
                <div>
                  <p className="text-3xl font-bold">10K+</p>
                  <p className="text-cream-100 text-sm">Pengguna Aktif</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">150+</p>
                  <p className="text-cream-100 text-sm">Materi Edukasi</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">24/7</p>
                  <p className="text-cream-100 text-sm">Dukungan AI</p>
                </div>
              </div>
            </div>

            {/* Illustration */}
            <div className="relative">
              <div className="bg-gradient-to-br from-orange-400 to-orange-500 rounded-3xl p-8 shadow-2xl transform hover:scale-105 transition">
                <div className="bg-cream-50 rounded-2xl p-8 text-teal-900 space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Tekanan Darah Anda</p>
                      <p className="text-3xl font-bold text-teal-900">130/80</p>
                      <p className="text-xs text-orange-600 font-semibold">Meningkat sedikit</p>
                    </div>
                    <Heart className="text-orange-500" size={48} />
                  </div>

                  <div className="space-y-3">
                    <div className="bg-teal-100 rounded-lg p-3">
                      <p className="text-xs text-teal-900 font-semibold mb-1">Status Hari Ini</p>
                      <p className="text-sm text-teal-800">Istirahat lebih banyak, kurangi garam</p>
                    </div>
                    <div className="bg-orange-100 rounded-lg p-3">
                      <p className="text-xs text-orange-900 font-semibold mb-1">Tips Kesehatan</p>
                      <p className="text-sm text-orange-800">Minum air putih 8 gelas sehari</p>
                    </div>
                  </div>

                  <div className="h-16 bg-gradient-to-r from-teal-200 to-orange-200 rounded-lg flex items-end justify-around p-4">
                    <div className="w-6 bg-teal-900 rounded-t opacity-60" style={{ height: '45%' }}></div>
                    <div className="w-6 bg-teal-900 rounded-t opacity-70" style={{ height: '55%' }}></div>
                    <div className="w-6 bg-teal-900 rounded-t opacity-80" style={{ height: '50%' }}></div>
                    <div className="w-6 bg-teal-900 rounded-t opacity-90" style={{ height: '65%' }}></div>
                    <div className="w-6 bg-teal-900 rounded-t" style={{ height: '70%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section for Patients */}
      <section id="features" className="py-20 md:py-32 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-teal-900 mb-4">Fitur Spesial untuk Pasien</h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              Semua alat yang Anda butuhkan untuk memahami dan mengelola hipertensi dengan lebih baik
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Feature 1 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition border-2 border-transparent hover:border-teal-900">
              <div className="bg-teal-100 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <BookOpen className="text-teal-900" size={28} />
              </div>
              <h3 className="text-xl font-bold text-teal-900 mb-3">Belajar Interaktif</h3>
              <p className="text-gray-700">
                Materi edukasi yang mudah dipahami, dibagi menjadi modul-modul singkat yang bisa dipelajari kapan saja.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition border-2 border-transparent hover:border-teal-900">
              <div className="bg-orange-100 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <MessageCircle className="text-orange-600" size={28} />
              </div>
              <h3 className="text-xl font-bold text-teal-900 mb-3">Chatbot AI 24/7</h3>
              <p className="text-gray-700">
                Tanya langsung tentang hipertensi, obat-obatan, dan gaya hidup sehat. Jawaban instan dari AI cerdas.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition border-2 border-transparent hover:border-teal-900">
              <div className="bg-teal-100 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <BarChart3 className="text-teal-900" size={28} />
              </div>
              <h3 className="text-xl font-bold text-teal-900 mb-3">Pantau Perkembangan</h3>
              <p className="text-gray-700">
                Catat tekanan darah harian, obat-obatan, dan lihat grafik perkembangan kesehatan Anda.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 4 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition border-2 border-transparent hover:border-teal-900">
              <div className="bg-orange-100 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <Users className="text-orange-600" size={28} />
              </div>
              <h3 className="text-xl font-bold text-teal-900 mb-3">Komunitas Suportif</h3>
              <p className="text-gray-700">
                Bergabung dengan ribuan pasien lain, berbagi pengalaman, dan saling memberikan dukungan.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition border-2 border-transparent hover:border-teal-900">
              <div className="bg-teal-100 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <Zap className="text-teal-900" size={28} />
              </div>
              <h3 className="text-xl font-bold text-teal-900 mb-3">Tips Harian</h3>
              <p className="text-gray-700">
                Dapatkan tips dan rekomendasi personal setiap hari untuk menjaga kesehatan Anda tetap optimal.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition border-2 border-transparent hover:border-teal-900">
              <div className="bg-orange-100 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <Shield className="text-orange-600" size={28} />
              </div>
              <h3 className="text-xl font-bold text-teal-900 mb-3">Data Aman</h3>
              <p className="text-gray-700">
                Data kesehatan Anda dijaga ketat dengan enkripsi tingkat medis dan privasi terjamin.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 md:py-32 bg-teal-900 text-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">Manfaat Menggunakan TensiCare</h2>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Benefit 1 */}
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="bg-orange-500 w-12 h-12 rounded-full flex items-center justify-center">
                  <TrendingUp className="text-white" size={24} />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Meningkatkan Pengetahuan</h3>
                <p className="text-cream-100">
                  Pelajari penyebab, gejala, pencegahan, dan penanganan hipertensi dari sumber terpercaya.
                </p>
              </div>
            </div>

            {/* Benefit 2 */}
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="bg-orange-500 w-12 h-12 rounded-full flex items-center justify-center">
                  <Heart className="text-white" size={24} />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Meningkatkan Kualitas Hidup</h3>
                <p className="text-cream-100">
                  Dengan pengetahuan yang tepat, Anda bisa membuat keputusan lebih baik untuk kesehatan.
                </p>
              </div>
            </div>

            {/* Benefit 3 */}
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="bg-orange-500 w-12 h-12 rounded-full flex items-center justify-center">
                  <Clock className="text-white" size={24} />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Hemat Waktu Konsultasi</h3>
                <p className="text-cream-100">
                  Dapatkan jawaban instan dari chatbot tanpa harus menunggu untuk bertemu dokter.
                </p>
              </div>
            </div>

            {/* Benefit 4 */}
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="bg-orange-500 w-12 h-12 rounded-full flex items-center justify-center">
                  <Leaf className="text-white" size={24} />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Gaya Hidup Lebih Sehat</h3>
                <p className="text-cream-100">
                  Dapatkan panduan lengkap tentang diet, olahraga, dan gaya hidup yang mendukung kesehatan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-orange-400 to-orange-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Mulai Perjalanan Kesehatan Anda Hari Ini
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Ribuan pasien telah meningkatkan pengetahuan mereka dan hidup lebih sehat dengan TensiCare.
          </p>
          <button className="bg-teal-900 hover:bg-teal-800 text-white px-10 py-4 rounded-full text-lg font-bold transition transform hover:scale-105">
            Daftar Sekarang - Gratis
          </button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 bg-cream-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
            <h2 className="text-4xl font-bold text-teal-900 mb-4 text-center">Hubungi Kami</h2>
            <p className="text-gray-600 text-center mb-8">Ada pertanyaan atau butuh bantuan? Hubungi tim kami sekarang.</p>

            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Nama Anda"
                  className="border-2 border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-teal-900"
                />
                <input
                  type="email"
                  placeholder="Email Anda"
                  className="border-2 border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-teal-900"
                />
              </div>
              <input
                type="text"
                placeholder="Subjek"
                className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-teal-900"
              />
              <textarea
                placeholder="Pesan Anda"
                rows={5}
                className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-teal-900 resize-none"
              ></textarea>
              <button className="w-full bg-teal-900 hover:bg-teal-800 text-white py-3 rounded-lg font-bold transition">
                Kirim Pesan
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-teal-900 text-cream-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="text-orange-500" size={24} />
                <span className="font-bold text-lg">TensiCare Pasien</span>
              </div>
              <p className="text-cream-100 text-sm">Platform edukasi hipertensi untuk pasien yang peduli kesehatan.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Menu</h4>
              <ul className="space-y-2 text-cream-100 text-sm">
                <li><button className="hover:text-orange-400">Home</button></li>
                <li><button className="hover:text-orange-400">Fitur</button></li>
                <li><button className="hover:text-orange-400">Manfaat</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Info</h4>
              <ul className="space-y-2 text-cream-100 text-sm">
                <li><button className="hover:text-orange-400">Privacy Policy</button></li>
                <li><button className="hover:text-orange-400">Terms & Conditions</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Ikuti Kami</h4>
              <div className="flex space-x-4">
                <button className="bg-orange-500 hover:bg-orange-600 w-10 h-10 rounded-full flex items-center justify-center transition">f</button>
                <button className="bg-orange-500 hover:bg-orange-600 w-10 h-10 rounded-full flex items-center justify-center transition">t</button>
                <button className="bg-orange-500 hover:bg-orange-600 w-10 h-10 rounded-full flex items-center justify-center transition">📷</button>
              </div>
            </div>
          </div>

          <div className="border-t border-teal-800 pt-8 text-center text-cream-100 text-sm">
            <p>&copy; 2024 TensiCare Pasien. Semua hak dilindungi.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PatientLanding;
