import React from 'react';
import { Link } from 'react-router-dom';
import { Gamepad2, Sparkles, BookOpen, Users, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { getBackgroundAssetUrl } from '@/utils/asset.util';

export const LandingPage: React.FC = () => {
  const heroPatternUrl = getBackgroundAssetUrl('landing', 'hero-pattern.svg');

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section
        className="bg-gradient-to-b from-indigo-50 via-white to-slate-50 py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-b border-slate-100"
        style={heroPatternUrl ? { backgroundImage: `url(${heroPatternUrl})` } : undefined}
      >
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-100 text-indigo-800 text-xs md:text-sm font-bold mb-6">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <span>EduPlay &mdash; Interactive Learning Platform</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight">
            Belajar Lebih Seru Melalui{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
              Game Interaktif
            </span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-3xl mx-auto font-normal">
            Platform pembelajaran multimedia berbasis game edukasi untuk jenjang TK, SD, dan SMP.
            Dirancang khusus untuk touchscreen IFP (Interactive Flat Panel) dan perangkat mobile.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/game-center">
              <Button variant="kid" size="kid-xl" className="gap-3 shadow-lg">
                <Gamepad2 className="w-7 h-7" />
                <span>Buka Game Center TK</span>
              </Button>
            </Link>

            <Link to="/dashboard">
              <Button variant="primary" size="lg" className="gap-2">
                <span>Dashboard Guru &amp; Wali Murid</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Pillars */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-slate-900">Fondasi Fitur EduPlay</h2>
          <p className="text-slate-600 mt-2 font-medium">
            Dikembangkan secara modular untuk mendukung pembelajaran interaktif di sekolah.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <div className="bg-amber-100 w-14 h-14 rounded-2xl flex items-center justify-center text-amber-700 mb-6">
              <Gamepad2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Game-Based Learning TK</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              5 permainan awal ramah anak: Susun Angka, Pasangkan Gambar &amp; Kata, Belajar Menulis,
              Kelompokkan Benda, dan Tebalkan Huruf &amp; Angka.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <div className="bg-indigo-100 w-14 h-14 rounded-2xl flex items-center justify-center text-indigo-700 mb-6">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Multi-Player &amp; Turn Calling</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Mendukung mode Individual, Cooperative, dan Team Battle dengan mekanisme pemanggilan
              nama siswa secara bergantian pada layar sentuh.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <div className="bg-emerald-100 w-14 h-14 rounded-2xl flex items-center justify-center text-emerald-700 mb-6">
              <BookOpen className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Monitoring &amp; Evaluasi</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Pencatatan skor, akurasi, dan progres belajar yang dapat dipantau langsung oleh guru
              dan wali murid dengan sistem isolasi multi-sekolah.
            </p>
          </div>
        </div>

        {/* Multi-School Info Banner */}
        <div className="mt-12 bg-indigo-50 border border-indigo-200 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-indigo-600 text-white p-3 rounded-2xl">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-indigo-950 text-lg">Penerapan Awal: TK Al Kautsar</h4>
              <p className="text-indigo-800 text-sm">
                Arsitektur database dan backend dirancang siap multi-sekolah (Multi-School Multi-Tenant).
              </p>
            </div>
          </div>

          <Link to="/login">
            <Button variant="primary" size="md">
              Masuk ke Portal
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};
