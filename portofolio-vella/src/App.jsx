import {
  Phone,
  MapPin,
  Mail,
  Globe,
  LayoutTemplate,
  BrainCircuit,
  Lightbulb,
} from "lucide-react";

function App() {
  return (
    <div className="bg-[#0B1320] text-white">

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-[#0B1320]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

          <div className="flex items-center gap-3">
            <div className="text-yellow-500 text-3xl font-bold">
              V
            </div>

            <div>
              <h1 className="font-bold text-sm">
                VELLA PUSPITASARI
              </h1>
              <h1 className="font-bold text-sm">
                WIJAYANTI
              </h1>
            </div>
          </div>

          <ul className="hidden md:flex gap-10">
            <li><a href="#about">About</a></li>
            <li><a href="#expertise">Expertise</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#hire">Hire Me</a></li>
          </ul>

        </div>
      </nav>

      {/* HERO */}
      <section className="min-h-screen flex items-center pt-20">

        <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-12 items-center">

          <div className="relative">

            <div className="absolute border border-gray-600 w-full h-[450px] rounded-2xl"></div>

            <img
              src="/profile.png"
              className="relative z-20 h-[450px] object-contain mx-auto"
            />

            <h1 className="absolute left-0 top-35 z-30 text-7xl font-black leading-none text-white drop-shadow-lg">
              VELLA
              <br />
              PUSPITASARI
              <br />
              WIJAYANTI
            </h1>

          </div>

          <div>

            <p className="text-gray-400 text-xl mb-4">
              Introduction
            </p>

            <h2 className="text-6xl font-bold leading-tight">
              Professional
              <span className="text-yellow-500">
                {" "}Developer
              </span>
              <br />
              Based on Indonesia.
            </h2>

            <p className="text-gray-400 mt-6 leading-8">
              Information Technology student focused on modern web development using React and Tailwind. Experienced in crafting intuitive user interfaces, integrating Machine Learning, and managing structured digital content.
            </p>

            <button className="mt-10 bg-yellow-500 text-black px-10 py-4 rounded-xl font-bold hover:scale-105 transition">
              TALK WITH ME
            </button>

          </div>

        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="max-w-7xl mx-auto px-8 py-20"
      >
        <div className="bg-[#121B2D] rounded-3xl p-10">

          <h2 className="text-center text-5xl font-bold text-yellow-500 mb-12">
            About Me
          </h2>

          <div className="grid lg:grid-cols-2 gap-12 items-center">

            <div>
              <p className="text-gray-300 leading-8">
                Halo! Saya Vella Puspitasari Wijayanti, seorang mahasiswa tingkat akhir program studi Teknologi Informasi di Universitas Pendidikan Nasional yang saat ini berdomisili dan beraktivitas di wilayah Bali. Sebagai seorang freelance web developer dengan fokus full-stack dan ketertarikan kuat di ranah frontend, saya memiliki dedikasi tinggi dalam merancang antarmuka web yang intuitif sekaligus fungsional. Dalam setiap proyek, saya terbiasa meracik teknologi modern seperti React.js dan Tailwind CSS untuk memastikan struktur visual yang saya bangun dapat memberikan pengalaman digital yang optimal dan responsif bagi pengguna.
              </p>

              <p className="text-gray-400 mt-6 leading-8">
                Selain pengembangan web konvensional, saya menaruh minat besar pada eksplorasi data, khususnya dalam mengintegrasikan Machine Learning—seperti model PSO-LSTM—ke dalam sistem dashboard analitik secara dinamis. Saya percaya bahwa perpaduan antara ketajaman logika teknis dan sisi kreativitas, yang juga saya asah melalui pengalaman manajemen konten media sosial secara profesional, mampu melahirkan solusi teknologi yang inovatif dan komprehensif. Di waktu luang, saat sedang tidak berada di depan layar VS Code, saya sangat menikmati petualangan alam terbuka seperti canyoning untuk menyegarkan pikiran dan mengumpulkan memori-memori baru yang menyenangkan.
              </p>
            </div>

            <div className="relative">
              <div className="absolute border-2 border-yellow-500 rounded-3xl w-full h-full translate-x-4 -translate-y-4"></div>

              <img
                src="/about.png"
                className="relative rounded-3xl"
              />
            </div>

          </div>

        </div>
      </section>

      {/* EXPERTISE */}
      <section
        id="expertise"
        className="max-w-7xl mx-auto px-8 py-10"
      >
        <h2 className="text-center text-5xl font-bold text-yellow-500 mb-12">
          Expertise
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {/* Kotak 1: Web Development */}
          <div className="bg-[#121B2D] rounded-3xl p-8 text-center flex flex-col items-center">
            {/* --- Bagian Ikon yang Ditambahkan --- */}
            <div className="p-4 bg-blue-500/10 rounded-full mb-6">
              <LayoutTemplate className="w-12 h-12 text-blue-400" strokeWidth={1.5} />
            </div>
            {/* ---------------------------------- */}
            <h3 className="text-2xl font-bold mb-4">
              Web Development
            </h3>
            <p className="text-gray-400">
              React, Tailwind CSS,
              Node.js, Express.js
            </p>
          </div>

          {/* Kotak 2: Data & ML */}
          <div className="bg-[#121B2D] rounded-3xl p-8 text-center flex flex-col items-center">
            {/* --- Bagian Ikon yang Ditambahkan --- */}
            <div className="p-4 bg-emerald-500/10 rounded-full mb-6">
              <BrainCircuit className="w-12 h-12 text-emerald-400" strokeWidth={1.5} />
            </div>
            {/* ---------------------------------- */}
            <h3 className="text-2xl font-bold mb-4">
              Data & ML
            </h3>
            <p className="text-gray-400">
              Python, Flask, LSTM,
              PSO, Google Colab
            </p>
          </div>

          {/* Kotak 3: Creative Solution */}
          <div className="bg-[#121B2D] rounded-3xl p-8 text-center flex flex-col items-center">
            {/* --- Bagian Ikon yang Ditambahkan --- */}
            <div className="p-4 bg-purple-500/10 rounded-full mb-6">
              <Lightbulb className="w-12 h-12 text-purple-400" strokeWidth={1.5} />
            </div>
            {/* ---------------------------------- */}
            <h3 className="text-2xl font-bold mb-4">
              Creative Solution
            </h3>
            <p className="text-gray-400">
              Problem Solving,
              UI Design,
              Collaboration
            </p>
          </div>

        </div>
      </section>

      {/* PROJECT */}
      <section
        id="projects"
        className="max-w-7xl mx-auto px-8 py-20"
      >
        <h2 className="text-center text-5xl font-bold text-yellow-500 mb-12">
          Projects
        </h2>

        <div className="space-y-10">

          {/* === PROYEK 1: BALIPULSE === */}
          <div className="bg-[#121B2D] rounded-3xl overflow-hidden grid lg:grid-cols-2">
            
            {/* BAGIAN YANG DIPERBAIKI: Gambar kini dibungkus oleh tag <a> */}
            <a 
              href="https://bali-pulse-air-quality-forecaster.vercel.app/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="block overflow-hidden group cursor-pointer"
            >
              <img 
                src="/projek1.png" 
                alt="BaliPulse Dashboard"
                // Tambahan: w-full h-full object-cover agar gambar penuh rapi di kotaknya
                // Tambahan: group-hover:scale-105 untuk efek zoom elegan saat kursor diarahkan
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
              />
            </a>

            <div className="p-8 flex flex-col justify-center">
              <h3 className="text-4xl font-bold text-white">
                BaliPulse Air Quality Dashboard
              </h3>

              <p className="text-gray-400 mt-4 leading-relaxed">
                Sebuah sistem dashboard analitik yang dikembangkan untuk memprediksi tingkat kualitas udara (PM 2.5) di wilayah Bali. Platform ini mengimplementasikan algoritma Machine Learning (PSO-LSTM) untuk memproses dan menyajikan data prediksi secara dinamis dan dalam waktu nyata.
              </p>
            </div>

          </div>

          {/* === PROYEK 2: EZ-TIX === */}
          <div className="bg-[#121B2D] rounded-3xl overflow-hidden grid lg:grid-cols-2">

            {/* Gambar EZ-TIX */}
            <div className="overflow-hidden">
              <img 
                src="/project2.png"  
                alt="EZ-TIX Platform"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-8 flex flex-col justify-center">
              <h3 className="text-4xl font-bold text-white">
                EZ-TIX Platform
              </h3>

              <p className="text-gray-400 mt-4 leading-relaxed">
                Platform manajemen tiket digital end-to-end untuk mengoptimalkan alur transaksi acara. Proyek full-stack ini mencakup pengembangan menyeluruh mulai dari perancangan arsitektur sistem hingga tahap pengujian dan implementasi akhir.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* HIRE */}
      <section
        id="hire"
        className="max-w-7xl mx-auto px-8 pb-20"
      >
        <div className="bg-[#121B2D] rounded-3xl p-10">

          <h2 className="text-center text-5xl font-bold text-yellow-500 mb-10">
            Hire Me
          </h2>

          <div className="grid md:grid-cols-4 gap-8 text-center">

            <div>
              <Phone className="mx-auto mb-3" />
              <p>+62 xxxx xxxx</p>
            </div>

            <div>
              <MapPin className="mx-auto mb-3" />
              <p>Bali, Indonesia</p>
            </div>

            <div>
              <Mail className="mx-auto mb-3" />
              <p>vellapuspita0@gmail.com</p>
            </div>

            <div>
              <Globe className="mx-auto mb-3" />
              <p className="flex justify-center gap-2">
                <a href="https://www.linkedin.com/in/vellapuspitasariwijayanti/" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-500 transition-colors">
                  LinkedIn
                </a>
              </p>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}

export default App;