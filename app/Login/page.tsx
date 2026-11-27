
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  GraduationCap,
  ArrowRight,
  Home,
  ClipboardList,
  UserRound,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [destination, setDestination] = useState("/");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Email dan password wajib diisi!");
      return;
    }

    setError("");

    // Navigasi ke halaman yang dipilih
    router.push(destination);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F4F6FB] px-4 py-10">

      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">

        {/* BAGIAN KIRI */}
        <section className="relative hidden flex-col justify-between overflow-hidden bg-blue-700 p-12 text-white md:flex">

          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-500 opacity-40" />

          <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-blue-600 opacity-60" />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-white/20 p-3">
                <GraduationCap size={30} />
              </div>

              <div>
                <h1 className="text-2xl font-bold">SchoolApp</h1>
                <p className="text-sm text-blue-200">
                  Sistem Informasi Sekolah
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10">
            <h2 className="text-4xl font-bold leading-tight">
              Selamat Datang Kembali!
            </h2>

            <p className="mt-5 leading-relaxed text-blue-100">
              Kelola aktivitas sekolah dengan mudah melalui
              satu platform. Akses informasi, absensi, dan
              profil sekolah dalam satu tempat.
            </p>
          </div>

          <div className="relative z-10 text-sm text-blue-200">
            © 2026 SchoolApp. All rights reserved.
          </div>
        </section>

        {/* BAGIAN KANAN */}
        <section className="flex flex-col justify-center px-7 py-12 sm:px-12">

          {/* HEADER */}
          <div className="mb-8">
            <div className="mb-5 inline-flex rounded-xl bg-blue-50 p-3 text-blue-600 md:hidden">
              <GraduationCap size={30} />
            </div>

            <h2 className="text-3xl font-bold text-gray-800">
              Login
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Silakan masuk untuk mengakses sistem sekolah.
            </p>
          </div>

          {/* FORM LOGIN */}
          <form onSubmit={handleLogin} className="space-y-5">

            {/* EMAIL */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Email
              </label>

              <div className="flex items-center rounded-xl border border-gray-200 px-4 transition focus-within:border-blue-500">
                <Mail size={19} className="text-gray-400" />

                <input
                  type="email"
                  placeholder="Masukkan email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent px-3 py-3.5 text-sm text-gray-800 outline-none"
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Password
              </label>

              <div className="flex items-center rounded-xl border border-gray-200 px-4 transition focus-within:border-blue-500">
                <Lock size={19} className="text-gray-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Masukkan password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-transparent px-3 py-3.5 text-sm text-gray-800 outline-none"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-blue-600"
                  aria-label="Tampilkan password"
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* PILIH HALAMAN */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Masuk ke halaman
              </label>

              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-gray-700 outline-none transition focus:border-blue-500"
              >
                <option value="/">Home</option>
                <option value="/absensi">Absensi</option>
                <option value="/profil">Profil</option>
              </select>
            </div>

            {/* ERROR */}
            {error && (
              <p className="text-sm text-red-500">
                {error}
              </p>
            )}

            {/* TOMBOL LOGIN */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-700"
            >
              Masuk
              <ArrowRight size={19} />
            </button>
          </form>

          {/* NAVIGASI HALAMAN */}
          <div className="mt-8 border-t border-gray-100 pt-6">

            <p className="mb-4 text-center text-xs font-semibold uppercase tracking-wider text-gray-400">
              Akses halaman lainnya
            </p>

            <div className="grid grid-cols-3 gap-3">

              <Link
                href="/"
                className="flex flex-col items-center gap-2 rounded-xl bg-gray-50 p-3 text-gray-600 transition hover:bg-blue-50 hover:text-blue-600"
              >
                <Home size={20} />
                <span className="text-xs font-medium">Home</span>
              </Link>

              <Link
                href="/absensi"
                className="flex flex-col items-center gap-2 rounded-xl bg-gray-50 p-3 text-gray-600 transition hover:bg-blue-50 hover:text-blue-600"
              >
                <ClipboardList size={20} />
                <span className="text-xs font-medium">Absensi</span>
              </Link>

              <Link
                href="/profil"
                className="flex flex-col items-center gap-2 rounded-xl bg-gray-50 p-3 text-gray-600 transition hover:bg-blue-50 hover:text-blue-600"
              >
                <UserRound size={20} />
                <span className="text-xs font-medium">Profil</span>
              </Link>

            </div>
          </div>

          <p className="mt-8 text-center text-xs text-gray-400">
            © 2026 SchoolApp
          </p>

        </section>
      </div>
    </main>
  );
}
