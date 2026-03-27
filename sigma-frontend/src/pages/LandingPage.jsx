import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const brand = 'SIGMA';
  const brand_long = 'Sistem Informasi Gangguan & Masalah';
  const cta_url = '/login'; 
  const login_url = '/login'; 

  const stats = [
    { value: '500+', label: 'Siswa Teredukasi' },
    { value: '95%',  label: 'Tingkat Kepuasan' },
    { value: '24h',  label: 'Respon Maksimal' },
  ];

  const features = [
    {
      title: 'Anonimitas Terjaga',
      desc:  'Laporkan tanpa mencantumkan identitas. Data pribadi tidak kami simpan.',
      icon:  'shield'
    },
    {
      title: 'Proses Cepat',
      desc:  'Alur ringkas: buat laporan, verifikasi, tindak lanjut, selesai.',
      icon:  'zap'
    },
    {
      title: 'Pelacakan Real‑time',
      desc:  'Cek status laporan kapan saja dengan kode pelacakan.',
      icon:  'radar'
    },
    {
      title: 'Akses Multi‑Peran',
      desc:  'Siswa, guru BK, dan admin memiliki akses sesuai perannya.',
      icon:  'users'
    },
    {
      title: 'Bukti & Lampiran',
      desc:  'Unggah foto atau dokumen pendukung agar penanganan lebih akurat.',
      icon:  'paperclip'
    },
    {
      title: 'Notifikasi',
      desc:  'Dapatkan pemberitahuan saat ada perkembangan laporan.',
      icon:  'bell'
    },
  ];

  const steps = [
    { no: 1, title: 'Daftar / Masuk',   desc: 'Buat akun atau masuk agar progres tersinkron. (opsional untuk anonim)' },
    { no: 2, title: 'Buat Laporan',     desc: 'Isi ringkas masalah, lokasi, bukti, dan kategori.' },
    { no: 3, title: 'Verifikasi',       desc: 'Tim memvalidasi isi dan mengonfirmasi penerimaan.' },
    { no: 4, title: 'Tindak Lanjut',    desc: 'Koordinasi pihak terkait dan rencana penanganan.' },
    { no: 5, title: 'Selesai & Arsip',  desc: 'Laporan ditutup, hasil terekam untuk evaluasi sekolah.' },
  ];

  const icon_svg = (name) => {
    const icons = {
      shield: <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 2l7 3v6c0 5.25-3.5 9.69-7 11-3.5-1.31-7-5.75-7-11V5l7-3z"/></svg>,
      zap:    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M13 2L3 14h7l-1 8 11-14h-7l0-6z"/></svg>,
      radar:  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" strokeWidth="2" stroke="currentColor"/><path d="M12 3v9l6 6" fill="none" strokeWidth="2" stroke="currentColor"/></svg>,
      users:  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="8" cy="8" r="4"/><circle cx="17" cy="9" r="3"/><path d="M2 20c1-3 4-5 7-5s6 2 7 5M14 20c.6-1.8 2.2-3 4-3" fill="none" stroke="currentColor" strokeWidth="2"/></svg>,
      paperclip: <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M21 8l-9.5 9.5a5 5 0 01-7-7L12 3a3.5 3.5 0 115 5l-8.5 8.5a2 2 0 11-3-3L14 5" fill="none" stroke="currentColor" strokeWidth="2"/></svg>,
      bell:   <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M18 8a6 6 0 10-12 0c0 7-3 6-3 8h18c0-2-3  -1-3-8" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="20" r="2"/></svg>,
      check:  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M20 6L9 17l-5-5" fill="none" stroke="currentColor" strokeWidth="2"/></svg>,
      menu:   <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" fill="none" stroke="currentColor" strokeWidth="2"/></svg>,
      close:  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2"/></svg>,
    };
    return icons[name] || null;
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="landing-page">
      {/* ========== NAVBAR ========== */}
      <nav className="nav" aria-label="Utama">
        <div className="container nav-inner">
          <a href="#" className="brand" aria-label={`Beranda ${brand}`}>
            <span className="brand-logo" aria-hidden="true"></span>
            <span className="brand-text"><span>{brand}</span><small>{brand_long}</small></span>
          </a>
          <button 
            className="menu-btn" 
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Buka menu"
          >
            {icon_svg(menuOpen ? 'close' : 'menu')}
          </button>
          
          <div className={`nav-links ${menuOpen ? 'mobile-open' : ''}`}>
            <a href="#fitur">Fitur</a>
            <a href="#cara-kerja">Cara Kerja</a>
            <a href="#dukungan">Dukungan</a>
            <Link className="btn btn-outline" to={login_url}>Masuk</Link>
            <Link className="btn btn-primary" to={cta_url}>Buat Laporan</Link>
          </div>
        </div>
      </nav>

      {/* ========== HERO ========== */}
      <header className="hero">
        <div className="container hero-grid">
          <div>
            <span className="badge">{icon_svg('check')} Aman & Anonim</span>
            <h1>Laporkan Masalah Sekolah dengan <em style={{fontStyle:'normal',color:'var(--red-700)'}}>Aman</em> & <em style={{fontStyle:'normal',color:'var(--red-700)'}}>Anonim</em></h1>
            <p>Sampaikan gangguan, kekerasan, perundungan, atau pelanggaran secara <strong>privat</strong>. Tim sekolah akan menindaklanjuti secara terukur dan berkeadilan. Kami menjaga kerahasiaan identitas pelapor.</p>
            <div className="hero-cta">
              <Link className="btn btn-primary" to={cta_url}>Buat Laporan Sekarang</Link>
              <a className="btn btn-outline" href="#cara-kerja">Lihat Cara Kerja</a>
            </div>
            <div className="stats" aria-label="Statistik ringkas">
              {stats.map((s, idx) => (
                <div key={idx} className="stat" role="group" aria-label={s.label}>
                  <b>{s.value}</b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="hero-card">
              <img className="hero-illus" alt="ornamen" src={`data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><defs><linearGradient id='g' x1='0' x2='1' y1='0' y2='1'><stop stop-color='%23ffa8a8' offset='0'/><stop stop-color='%23e03131' offset='1'/></linearGradient></defs><circle cx='100' cy='100' r='90' fill='url(%23g)' opacity='0.3'/></svg>`}/>
              <div style={{display:'flex',alignItems:'center',gap:'16px'}}>
                <div className="hero-avatar" aria-hidden="true"></div>
                <div>
                  <strong style={{color:'#8a1111',display:'block'}}>Kenali & Beri Tindak Lanjut</strong>
                  <span className="muted">Dashboard ringkas untuk memantau setiap laporan.</span>
                </div>
              </div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'12px',marginTop:'16px'}}>
                <div className="card">
                  <div className="muted" style={{fontSize:'12px'}}>Kode Laporan</div>
                  <div style={{fontWeight:800,color:'#a51111',fontSize:'20px'}}>#SGM‑2025‑1092</div>
                  <div className="muted" style={{fontSize:'12px',marginTop:'4px'}}>Status: <b style={{color:'#a51111'}}>Diproses</b></div>
                </div>
                <div className="card">
                  <div className="muted" style={{fontSize:'12px'}}>Kategori</div>
                  <div style={{fontWeight:800,color:'#a51111'}}>Perundungan / Bullying</div>
                  <div className="muted" style={{fontSize:'12px',marginTop:'4px'}}>Tgl: 14 Agu 2025</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ========== FEATURES ========== */}
      <section id="fitur" className="section">
        <div className="container">
          <h2>Fitur Utama</h2>
          <p className="lead">Semua yang Anda perlukan untuk menyampaikan laporan secara aman, ringkas, dan dapat ditindaklanjuti oleh pihak sekolah.</p>
          <div className="grid-3">
            {features.map((f, idx) => (
              <article key={idx} className="card">
                <div className="icon" aria-hidden="true">{icon_svg(f.icon)}</div>
                <h3>{f.title}</h3>
                <p className="muted">{f.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========== STEPS (HOW IT WORKS) ========== */}
      <section id="cara-kerja" className="section" style={{paddingTop:0}}>
        <div className="container">
          <h2>Bagaimana {brand} Bekerja?</h2>
          <p className="lead">Alur sederhana dari membuat laporan hingga penyelesaian.</p>
          <div className="steps">
            {steps.map((s, idx) => (
              <div key={idx} className="step">
                <span className="num" aria-hidden="true">{s.no}</span>
                <h4>{s.title}</h4>
                <p className="muted">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section id="buat-laporan" className="section">
        <div className="container cta">
          <h3>Siap Melaporkan Masalah di Sekolah Anda?</h3>
          <div style={{display:'flex',gap:'10px',flexWrap:'wrap'}}>
            <Link className="btn btn-primary" to={cta_url}>Mulai Buat Laporan</Link>
            <a className="btn btn-outline" href="#dukungan">Butuh Bantuan?</a>
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer id="dukungan">
        <div className="container footer-top">
          <div className="footer-grid">
            <div>
              <div className="brand" style={{color:'#fff'}}>
                <span className="brand-logo" aria-hidden="true" style={{boxShadow:'none'}}></span>
                <span className="brand-text"><span>{brand}</span><small style={{color:'#ffd1d1'}}>{brand_long}</small></span>
              </div>
              <p style={{marginTop:'10px',maxWidth:'46ch'}}>Platform pelaporan masalah sekolah berbasis web dengan fokus pada <b>keamanan</b>, <b>kerahasiaan</b>, dan <b>akuntabilitas</b>.</p>
            </div>
            <div>
              <h5>Perusahaan</h5>
              <a href="#">Tentang Kami</a>
              <a href="#">Karier</a>
              <a href="#">Kebijakan Privasi</a>
            </div>
            <div>
              <h5>Produk</h5>
              <a href="#fitur">Fitur</a>
              <a href="#cara-kerja">Cara Kerja</a>
              <a href="#">Harga</a>
            </div>
            <div>
              <h5>Dukungan</h5>
              <a href="#">Pusat Bantuan</a>
              <a href="#">Kontak</a>
              <a href="#">Status Sistem</a>
            </div>
          </div>
        </div>
        <div className="footer-base">
          <div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:'12px'}}>
            <small>© {currentYear} {brand}. Footersigma.</small>
            <small>Sigmafooter.</small>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
