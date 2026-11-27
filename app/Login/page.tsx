
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Email dan password harus diisi!");
      return;
    }

    // Contoh login sederhana
    router.push("/");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 px-4">

      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">

        {/* Judul */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800">
            Login
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Sistem Informasi Sekolah
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-5">

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Email
            </label>

            <input
              type="email"
              placeholder="Masukkan email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Password
            </label>

            <div className="flex rounded-lg border border-gray-300 focus-within:border-blue-500">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Masukkan password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg px-4 py-3 text-sm text-gray-800 outline-none"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="px-4 text-sm text-blue-600"
              >
                {showPassword ? "Sembunyikan" : "Lihat"}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <p className="text-sm text-red-500">
              {error}
            </p>
          )}

          {/* Tombol */}
          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Masuk
          </button>

        </form>

        {/* Navigasi */}
        <div className="mt-7 border-t pt-5">

          <p className="mb-3 text-center text-xs text-gray-400">
            Navigasi halaman
          </p>

          <div className="flex justify-center gap-5 text-sm font-medium">

            <Link href="/" className="text-blue-600 hover:underline">
              Home
            </Link>

            <Link href="/absensi" className="text-blue-600 hover:underline">
              Absensi
            </Link>

            <Link href="/profil" className="text-blue-600 hover:underline">
              Profil
            </Link>

          </div>
        </div>

      </div>
    </main>
  );
}
