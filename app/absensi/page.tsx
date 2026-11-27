"use client";

import Link from "next/link";
import "./absensi.css";
import { useEffect, useState } from "react";

type Status = "H" | "I" | "S" | "A";

const LABEL: Record<Status, string> = { H: "Hadir", I: "Izin", S: "Sakit", A: "Alpa" };
const ORDER: Status[] = ["H", "I", "S", "A"];
// Warna saat aktif: abu tua, abu sedang, abu muda, merah hati
const BG: Record<Status, string> = { H: "#4A4A50", I: "#8A8A91", S: "#D4D4D8", A: "#7F1D2D" };
const FG: Record<Status, string> = { H: "#fff", I: "#fff", S: "#2B2B2E", A: "#fff" };

const SISWA = [
  "Alfian", "Alix Pria", "Arya Tobyn", "Azzam Gading",
  "Azka Rullah", "Robial", "Zeindra Dwi", "Khair",
  "Baihaki", "Raditya", "Zildan", "Pria Solo",
];

const hariIni = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export default function AbsensiPage() {
  const [tanggal, setTanggal] = useState("");
  const [data, setData] = useState<Record<string, Record<string, Status>>>({});

  // Tanggal diisi di browser agar tidak berbeda dengan hasil render server
  useEffect(() => setTanggal(hariIni()), []);

  const hari = data[tanggal] ?? {};

  const tandai = (nama: string, status: Status) =>
    setData((prev) => {
      const baru = { ...(prev[tanggal] ?? {}) };
      if (baru[nama] === status) delete baru[nama];
      else baru[nama] = status;
      return { ...prev, [tanggal]: baru };
    });

  const semuaHadir = () =>
    setData((prev) => {
      const baru = { ...(prev[tanggal] ?? {}) };
      SISWA.forEach((n) => {
        if (!baru[n]) baru[n] = "H";
      });
      return { ...prev, [tanggal]: baru };
    });

  const jumlah = (s: Status) => SISWA.filter((n) => hari[n] === s).length;
  const belum = SISWA.filter((n) => !hari[n]).length;
  const persenHadir = Math.round((jumlah("H") / SISWA.length) * 100);

  if (!tanggal) return null;

  const tanggalPanjang = new Intl.DateTimeFormat("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  }).format(new Date(tanggal + "T00:00:00"));

  return (
    <main className="abs">
      
<header className="banner">
  <div>
    <h1>Absensi XI RPL 5</h1>
    <p>{tanggalPanjang}</p>
  </div>

  <div className="banner-actions">
    <input
      type="date"
      value={tanggal}
      onChange={(e) => e.target.value && setTanggal(e.target.value)}
      aria-label="Pilih tanggal"
    />

    <Link href="/profil" className="profil-icon" title="Profil Saya" aria-label="Buka profil">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="23"
        height="23"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="8" r="4" />
        <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
      </svg>
    </Link>
  </div>
</header>


      <div className="layout">
        <aside className="panel">
          <h2>Ringkasan hari ini</h2>
          <div className="stats">
            {ORDER.map((s) => (
              <div key={s} className="stat" style={{ background: BG[s], color: FG[s] }}>
                <b>{jumlah(s)}</b>
                <span>{LABEL[s]}</span>
              </div>
            ))}
          </div>

          <div className="meter" aria-label={`Kehadiran ${persenHadir} persen`}>
            <div style={{ width: `${persenHadir}%` }} />
          </div>
          <p className="note">
            {persenHadir}% hadir. {belum > 0 ? `${belum} siswa belum dicatat.` : "Semua siswa sudah dicatat."}
          </p>

          <button className="go" onClick={semuaHadir} disabled={belum === 0}>
            Tandai sisanya hadir
          </button>
        </aside>

        <section className="panel table-wrap">
          <table>
            <thead>
              <tr>
                <th className="nama">Nama siswa</th>
                {ORDER.map((s) => (
                  <th key={s}>{LABEL[s]}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SISWA.map((nama, i) => (
                <tr key={nama}>
                  <td className="nama">
                    <span className="no">{i + 1}</span>
                    {nama}
                  </td>
                  {ORDER.map((s) => {
                    const aktif = hari[nama] === s;
                    return (
                      <td key={s}>
                        <button
                          aria-label={`${LABEL[s]}: ${nama}`}
                          aria-pressed={aktif}
                          onClick={() => tandai(nama, s)}
                          style={aktif ? { background: BG[s], color: FG[s], borderColor: BG[s] } : undefined}
                        >
                          {aktif ? "✓" : ""}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </main>
  );
}