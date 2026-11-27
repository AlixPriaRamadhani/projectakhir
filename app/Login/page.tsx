
"use client";

import { useState } from "react";


export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F4F6FB] px-4 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">

        {/* Bagian Kiri */}
        <div className="hidden flex-col justify-between bg-blue-600 p-12 text-white md:flex">
          <div>
            <h1 className="text-3xl font-bold">SchoolApp</h1>
            <p className="mt-2 text-sm text-blue-100">
              Sistem Informasi Sekolah
            </p>
          </div>

          <div>
            <h2 className="text-4xl font-bold leading-tight">
              Selamat Datang Kembali!
            </h2>
            <p className="mt-5 leading-relaxed text-blue-100">
              Kelola aktivitas sekolah dengan lebih mudah,
              cepat, dan terorganisir melalui satu platform.
            </p>
          </div>

          <p className="text-sm text-blue-200">
            © 2026 SchoolApp. All rights reserved.
          </p>
        </div>

        {/* Bagian Kanan */}
        <div className="flex flex-col justify-center px-7 py-12 sm:px-12">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800">
              Login
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Silakan masuk ke akun Anda untuk melanjutkan.
            </p>
          </div>

          <form className="space-y-5">
            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Email
              </label>

              <div className="flex items-center rounded-xl border border-gray-200 px-4 focus-within:border-blue-500">
                <input
                  type="email"
                  placeholder="Masukkan email Anda"
                  required
                  className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Password
              </label>

              <div className="flex items-center rounded-xl border border-gray-200 px-4 focus-within:border-blue-500">

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Masukkan password"
                  required
                  className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-gray-700"
                  aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                  aria-pressed={showPassword}
                >
                  {showPassword ? (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.2A10.7 10.7 0 0112 5c5 0 8.3 4.5 9 7-.3 1.1-1 2.3-2 3.3M6.2 6.2C3.9 7.7 2.4 10 2 12c.7 2.5 4 7 10 7 1.1 0 2.1-.2 3-.5" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-600">
                <input type="checkbox" className="accent-blue-600" />
                Ingat saya
              </label>

              <a href="#" className="font-medium text-blue-600 hover:underline">
                Lupa password?
              </a>
            </div>

            {/* Tombol Login */}
            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-700"
            >
              Masuk
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-gray-400">
            © 2026 SchoolApp. All rights reserved.
          </p>
        </div>
      </div>
    </main>
  );
}
