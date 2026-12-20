import Link from 'next/link';
import { Shield, Video, Fingerprint, Cpu, MessageCircle, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function HomePage() {
  const whatsappNumber = "919876543210"; // <-- Yahan Effotech Solutions ka asli WhatsApp number dalein
  const waUrl = 'https://' + 'wa.me/' + whatsappNumber + '?text=Hello%20Effotech%20Solutions,%20I%20have%20an%20inquiry.';

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Navbar */}
      <nav className="border-b border-slate-800 px-6 py-4 flex justify-between items-center max-w-6xl mx-auto">
        <div className="font-bold text-xl tracking-tight text-blue-400">
          Effotech <span className="text-white">Solutions</span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/effotech-solutions" className="text-sm text-slate-300 hover:text-white hidden sm:block">
            Our Digital Card
          </Link>
          <Link href="/dashboard" className="text-sm bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg border border-slate-700 transition">
            NFC Admin
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 py-16 text-center">
        <span className="px-3.5 py-1.5 text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full">
          CCTV • eSSL & ZKTeco Biometrics • Boom Barriers • Smart NFC
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold mt-6 leading-tight max-w-4xl mx-auto">
          Complete Electronic Security & Smart Automation by{' '}
          <span className="text-blue-500">Effotech Solutions</span>
        </h1>
        <p className="text-slate-400 mt-4 max-w-2xl mx-auto text-base md:text-lg">
          Authorized sales, installation, and AMC services for IP/HD CCTV Cameras, eSSL & ZKTeco Biometric Attendance Systems, Automatic Boom Barriers, and Smart NFC Business Cards.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href={waUrl}
            target="_blank"
            className="px-6 py-3.5 bg-blue-600 hover:bg-blue-500 rounded-xl font-semibold flex items-center gap-2 transition shadow-lg shadow-blue-600/20"
          >
            <MessageCircle className="w-5 h-5" /> Get a Free Quote on WhatsApp
          </a>
          <Link
            href="/effotech-solutions"
            className="px-6 py-3.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl font-semibold flex items-center gap-2 transition"
          >
            View Our Digital NFC Card <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 4 Core Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20 text-left">
          <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
            <Video className="w-10 h-10 text-blue-400 mb-4" />
            <h3 className="text-lg font-bold mb-2">CCTV Surveillance</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              IP & HD Night-Vision Cameras, NVR/DVR setups, and live mobile monitoring for factories, offices, shops, and homes.
            </p>
          </div>

          <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
            <Fingerprint className="w-10 h-10 text-emerald-400 mb-4" />
            <h3 className="text-lg font-bold mb-2">eSSL & ZKTeco Biometrics</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Face recognition, fingerprint attendance machines, RFID door access controllers, and payroll integration.
            </p>
          </div>

          <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
            <Shield className="w-10 h-10 text-amber-400 mb-4" />
            <h3 className="text-lg font-bold mb-2">Boom Barriers & Security</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Automatic electro-mechanical boom barriers, UHF RFID vehicle access, flap barriers, and electronic perimeter security.
            </p>
          </div>

          <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
            <Cpu className="w-10 h-10 text-purple-400 mb-4" />
            <h3 className="text-lg font-bold mb-2">Smart NFC & QR Cards</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              One-tap digital visiting cards and Google Review counter standees to help modern businesses grow digitally.
            </p>
          </div>
        </div>

        {/* Trust Strip */}
        <div className="mt-16 p-6 bg-slate-900/60 border border-slate-800 rounded-2xl flex flex-wrap justify-center gap-6 md:gap-12 text-sm text-slate-300">
          <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400" /> Authorized eSSL & ZKTeco Partner</div>
          <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400" /> Industrial & Commercial Installation</div>
          <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400" /> On-Site AMC & Fast Support</div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-sm text-slate-500">
        © 2026 Effotech Solutions — CCTV, Biometrics, Boom Barriers & Smart NFC Systems.
      </footer>
    </div>
  );
}
