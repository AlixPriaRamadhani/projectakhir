
import Link from "next/link";
import "./profil.css";

export default function ProfilPage() {
  return (
    <main className="profil-container">

      {/* Navigasi */}
      <nav className="profil-nav">

        <Link href="/absensi" className="nav-home">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m3 10 9-7 9 7" />
            <path d="M5 9v12h14V9" />
            <path d="M9 21v-8h6v8" />
          </svg>
          Kembali ke Halaman Utama
        </Link>

        <Link href="/absensi">Absensi</Link>

        <Link href="/profil">Profil</Link>

      </nav>

      {/* Header */}
      <header className="profil-header">
        <div>
          <h1>Profil Siswa</h1>
          <p>Informasi akun dan data diri siswa</p>
        </div>

        <span className="profil-status">● Aktif</span>
      </header>

      {/* Konten Profil */}
      <section className="profil-content">

        {/* Kartu Identitas */}
        <div className="profil-card profil-identitas">

          <div className="profil-avatar">AP</div>

          <h2>Alix Pria</h2>
          <p className="profil-jurusan">XI RPL 5</p>

          <span className="profil-label">Siswa</span>

          <div className="profil-divider"></div>

          <div className="profil-info">

            <div>
              <span>NIS</span>
              <strong>12345678</strong>
            </div>

            <div>
              <span>Kelas</span>
              <strong>XI RPL 5</strong>
            </div>

            <div>
              <span>Jurusan</span>
              <strong>Rekayasa Perangkat Lunak</strong>
            </div>

          </div>
        </div>

        {/* Informasi Pribadi */}
        <div className="profil-card profil-detail">

          <h2>Informasi Pribadi</h2>

          <p className="profil-subtitle">
            Data diri yang terdaftar dalam sistem
          </p>

          <div className="profil-grid">

            <div className="profil-field">
              <label>Nama Lengkap</label>
              <p>Alix Pria Ramadhani</p>
            </div>

            <div className="profil-field">
              <label>Jenis Kelamin</label>
              <p>Laki-laki</p>
            </div>

            <div className="profil-field">
              <label>Tempat, Tanggal Lahir</label>
              <p>Tulungagung, 00 Januari 2010</p>
            </div>

            <div className="profil-field">
              <label>Email</label>
              <p>alix@student.sch.id</p>
            </div>

            <div className="profil-field">
              <label>No. Telepon</label>
              <p>08xxxxxxxxxx</p>
            </div>

            <div className="profil-field">
              <label>Status Siswa</label>
              <p>Aktif</p>
            </div>

          </div>

          <div className="profil-divider"></div>

          <h2>Informasi Akademik</h2>

          <div className="profil-grid">

            <div className="profil-field">
              <label>Sekolah</label>
              <p>SMK Telkom Malang</p>
            </div>

            <div className="profil-field">
              <label>Kelas</label>
              <p>XI RPL 5</p>
            </div>

            <div className="profil-field">
              <label>Tahun Ajaran</label>
              <p>2026/2027</p>
            </div>

            <div className="profil-field">
              <label>Wali Kelas</label>
              <p>Nama Wali Kelas</p>
            </div>

          </div>

          <button className="profil-button">
            Edit Profil
          </button>

        </div>

      </section>
    </main>
  );
}
