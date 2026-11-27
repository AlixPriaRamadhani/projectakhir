
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 px-6 py-10">

      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <header className="mb-10 flex items-center justify-between rounded-xl bg-white p-5 shadow-sm">
          <h1 className="text-xl font-bold text-blue-600">
            SchoolApp
          </h1>

          <Link
            href="/Login"
            className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Login
          </Link>
        </header>

        {/* Judul */}
        <section className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-gray-800">
            Selamat Datang
          </h2>

          <p className="mt-3 text-gray-500">
            Sistem Informasi Sekolah
          </p>
        </section>

        {/* Menu Navigasi */}
        <section className="grid gap-6 sm:grid-cols-2">

          {/* Absensi */}
          <Link
            href="/absensi"
            className="rounded-xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <h3 className="text-xl font-bold text-blue-600">
              Absensi
            </h3>

            <p className="mt-3 text-sm text-gray-500">
              Lihat dan kelola informasi kehadiran siswa.
            </p>

            <p className="mt-5 font-semibold text-blue-600">
              Buka Halaman →
            </p>
          </Link>

          {/* Profil */}
          <Link
            href="/profil"
            className="rounded-xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <h3 className="text-xl font-bold text-blue-600">
              Profil
            </h3>

            <p className="mt-3 text-sm text-gray-500">
              Lihat informasi profil sekolah.
            </p>

            <p className="mt-5 font-semibold text-blue-600">
              Buka Halaman →
            </p>
          </Link>

        </section>

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-gray-400">
          © 2026 SchoolApp. All rights reserved.
        </footer>

      </div>
    </main>
  );
}
