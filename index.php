<?php
// ===============================
// SIGMA(Sistem Identifikasi Gangguan dan Masalah)
// Dominant theme: Red & White (inspired by INDONESIA RAGHHHHHHH)
// ===============================

// ---------- CONFIG ---------- //
$brand = 'SIGMA';
$brand_long = 'Sistem Identifikasi Gangguan & Masalah';
$cta_url = '#buat-laporan'; // change to your report form route
$login_url = '#login';      // change to your login route

$stats = [
  ['value' => '500+', 'label' => 'Siswa Teredukasi'],
  ['value' => '95%',  'label' => 'Tingkat Kepuasan'],
  ['value' => '24h',  'label' => 'Respon Maksimal'],
];

$features = [
  [
    'title' => 'Anonimitas Terjaga',
    'desc'  => 'Laporkan tanpa mencantumkan identitas. Data pribadi tidak kami simpan.',
    'icon'  => 'shield'
  ],
  [
    'title' => 'Proses Cepat',
    'desc'  => 'Alur ringkas: buat laporan, verifikasi, tindak lanjut, selesai.',
    'icon'  => 'zap'
  ],
  [
    'title' => 'Pelacakan Real‑time',
    'desc'  => 'Cek status laporan kapan saja dengan kode pelacakan.',
    'icon'  => 'radar'
  ],
  [
    'title' => 'Akses Multi‑Peran',
    'desc'  => 'Siswa, guru BK, dan admin memiliki akses sesuai perannya.',
    'icon'  => 'users'
  ],
  [
    'title' => 'Bukti & Lampiran',
    'desc'  => 'Unggah foto atau dokumen pendukung agar penanganan lebih akurat.',
    'icon'  => 'paperclip'
  ],
  [
    'title' => 'Notifikasi',
    'desc'  => 'Dapatkan pemberitahuan saat ada perkembangan laporan.',
    'icon'  => 'bell'
  ],
];

$steps = [
  ['no' => 1, 'title' => 'Daftar / Masuk',   'desc' => 'Buat akun atau masuk agar progres tersinkron. (opsional untuk anonim)'],
  ['no' => 2, 'title' => 'Buat Laporan',     'desc' => 'Isi ringkas masalah, lokasi, bukti, dan kategori.'],
  ['no' => 3, 'title' => 'Verifikasi',       'desc' => 'Tim memvalidasi isi dan mengonfirmasi penerimaan.'],
  ['no' => 4, 'title' => 'Tindak Lanjut',    'desc' => 'Koordinasi pihak terkait dan rencana penanganan.'],
  ['no' => 5, 'title' => 'Selesai & Arsip',  'desc' => 'Laporan ditutup, hasil terekam untuk evaluasi sekolah.'],
];

function icon_svg($name) {
  // Minimal inline SVG icon set (no external libs)
  $icons = [
    'shield' => '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 2l7 3v6c0 5.25-3.5 9.69-7 11-3.5-1.31-7-5.75-7-11V5l7-3z"/></svg>',
    'zap'    => '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M13 2L3 14h7l-1 8 11-14h-7l0-6z"/></svg>',
    'radar'  => '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke-width="2" stroke="currentColor"/><path d="M12 3v9l6 6" fill="none" stroke-width="2" stroke="currentColor"/></svg>',
    'users'  => '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="8" cy="8" r="4"/><circle cx="17" cy="9" r="3"/><path d="M2 20c1-3 4-5 7-5s6 2 7 5M14 20c.6-1.8 2.2-3 4-3" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    'paperclip'=>'<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M21 8l-9.5 9.5a5 5 0 01-7-7L12 3a3.5 3.5 0 115 5l-8.5 8.5a2 2 0 11-3-3L14 5" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    'bell'   => '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M18 8a6 6 0 10-12 0c0 7-3 6-3 8h18c0-2-3  -1-3-8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="20" r="2"/></svg>',
    'check'  => '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M20 6L9 17l-5-5" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    'menu'   => '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    'close'  => '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  ];
  return $icons[$name] ?? '';
}
?>

<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title><?= htmlspecialchars($brand) ?> — <?= htmlspecialchars($brand_long) ?></title>
  <meta name="description" content="Laporkan masalah sekolah dengan aman & anonim. <?= htmlspecialchars($brand) ?> membantu menindaklanjuti laporan secara cepat dan terukur." />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    :root{
      --red-50:#fff5f5; --red-100:#ffe3e3; --red-200:#ffc9c9; --red-300:#ffa8a8;
      --red-400:#ff8787; --red-500:#ff6b6b; --red-600:#fa5252; --red-700:#e03131; --red-800:#c92a2a; --red-900:#a51111;
      --bg:#ffffff; --text:#111827; --muted:#6b7280; --card:#ffffff; --line:#f1f5f9;
      --radius:18px; --shadow:0 10px 30px rgba(229,57,53,.15);
    }
    *{box-sizing:border-box}
    html,body{height:100%}
    body{margin:0;font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,Ubuntu,"Helvetica Neue",Arial,ui-sans-serif,sans-serif;color:var(--text);background:linear-gradient(180deg,#fff 0%, #fff 60%, var(--red-50) 100%);}    
    a{color:inherit;text-decoration:none}
    img{max-width:100%;display:block}
    .container{width:min(1140px,92vw);margin-inline:auto}

    /* ---------- HEADER ---------- */
    .nav{position:sticky;top:0;background:#fff/90;backdrop-filter:saturate(180%) blur(6px);border-bottom:1px solid var(--line);z-index:40}
    .nav-inner{display:flex;align-items:center;justify-content:space-between;padding:14px 0}
    .brand{display:flex;gap:10px;align-items:center;font-weight:800;letter-spacing:.2px}
    .brand-logo{width:36px;height:36px;border-radius:50%;background:radial-gradient(circle at 35% 35%, var(--red-300), var(--red-700));box-shadow:0 6px 18px rgba(229,57,53,.35)}
    .brand-text{display:flex;flex-direction:column;line-height:1}
    .brand-text small{font-size:10px;color:var(--muted);letter-spacing:.4px}

    .nav-links{display:flex;gap:18px;align-items:center}
    .nav-links a{font-weight:600;color:#991b1b;padding:8px 10px;border-radius:10px}
    .nav-links a:hover{background:var(--red-50)}
    .btn{display:inline-flex;align-items:center;gap:10px;border:none;cursor:pointer;font-weight:700;border-radius:14px;padding:12px 18px}
    .btn-primary{background:linear-gradient(135deg,var(--red-600),var(--red-700));color:#fff;box-shadow:0 10px 20px rgba(229,57,53,.35)}
    .btn-primary:hover{filter:brightness(.98)}
    .btn-outline{background:#fff;color:var(--red-700);border:2px solid var(--red-200)}
    .btn-outline:hover{background:var(--red-50)}
    .menu-btn{display:none;align-items:center;justify-content:center;width:42px;height:42px;border-radius:12px;border:1px solid var(--line)}

    /* ---------- HERO ---------- */
    .hero{padding:64px 0 16px 0}
    .hero-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:28px;align-items:center}
    .badge{display:inline-flex;gap:10px;align-items:center;background:var(--red-50);color:#a11; border:1px solid var(--red-100);padding:8px 12px;border-radius:999px;font-weight:700}
    .hero h1{font-size:clamp(32px,5vw,54px);line-height:1.05;margin:14px 0;color:#8a1111}
    .hero p{font-size:clamp(14px,2.2vw,18px);color:#6b1a1a;max-width:60ch}
    .hero-cta{display:flex;gap:12px;margin-top:18px;flex-wrap:wrap}
    .stats{display:flex;gap:26px;margin-top:28px;flex-wrap:wrap}
    .stat{background:linear-gradient(180deg,#fff,var(--red-50));border:1px solid var(--red-100);border-radius:16px;padding:14px 18px;min-width:160px;box-shadow:var(--shadow)}
    .stat b{display:block;font-size:22px;color:#a51111}
    .stat span{color:#a94444;font-weight:600}

    .hero-card{position:relative;background:#fff;border:1px solid var(--red-100);border-radius:22px;padding:24px;box-shadow:var(--shadow)}
    .hero-avatar{width:88px;height:88px;border-radius:50%;background:radial-gradient(circle at 35% 35%, var(--red-300), var(--red-700));box-shadow:0 12px 32px rgba(229,57,53,.45);border:6px solid #fff}
    .hero-illus{position:absolute;right:-18px;top:-18px;opacity:.08;filter:blur(.3px)}

    /* ---------- FEATURES ---------- */
    .section{padding:56px 0}
    .section h2{font-size:clamp(26px,3.6vw,36px);margin:0 0 14px 0;color:#8a1111}
    .section p.lead{color:#7a1b1b;max-width:70ch}

    .grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:18px}
    .card{background:var(--card);border:1px solid var(--red-100);border-radius:18px;padding:18px;box-shadow:var(--shadow)}
    .card h3{margin:10px 0 8px 0;font-size:18px;color:#8a1111}
    .muted{color:#8e4d4d}
    .icon{width:34px;height:34px;color:var(--red-700)}
    .icon svg{width:100%;height:100%}

    /* ---------- STEPS ---------- */
    .steps{display:grid;grid-template-columns:repeat(5,1fr);gap:16px;margin-top:22px}
    .step{position:relative;padding:18px;border-radius:16px;border:1px dashed var(--red-200);background:linear-gradient(180deg,#fff, var(--red-50))}
    .step .num{width:34px;height:34px;display:inline-flex;align-items:center;justify-content:center;border-radius:10px;background:var(--red-600);color:#fff;font-weight:800;box-shadow:0 8px 18px rgba(229,57,53,.35)}
    .step h4{margin:12px 0 6px 0;color:#8a1111}

    /* ---------- CTA BAND ---------- */
    .cta{background:linear-gradient(135deg,var(--red-600),var(--red-800));color:#fff;border-radius:22px;padding:28px 24px;display:flex;align-items:center;justify-content:space-between;gap:18px;box-shadow:0 14px 40px rgba(229,57,53,.35)}
    .cta h3{margin:0;font-size:clamp(22px,3.8vw,30px)}

    /* ---------- FOOTER ---------- */
    footer{margin-top:56px;background:#8a1111;color:#ffecec}
    .footer-top{padding:36px 0}
    .footer-grid{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:24px}
    .footer-grid h5{margin:0 0 10px 0;color:#fff}
    .footer-grid a{display:block;color:#ffecec;opacity:.9;padding:6px 0}
    .footer-base{border-top:1px solid #b34c4c;padding:18px 0;color:#ffefef;display:flex;align-items:center;justify-content:space-between;gap:12px}

    /* ---------- RESPONSIVE ---------- */
    @media (max-width: 980px){
      .hero-grid{grid-template-columns:1fr}
      .steps{grid-template-columns:repeat(2,1fr)}
      .grid-3{grid-template-columns:repeat(2,1fr)}
      .footer-grid{grid-template-columns:1fr 1fr}
    }
    @media (max-width: 620px){
      .menu-btn{display:flex}
      .nav-links{display:none}
      .grid-3{grid-template-columns:1fr}
      .steps{grid-template-columns:1fr}
      .footer-grid{grid-template-columns:1fr}
      .cta{flex-direction:column;align-items:flex-start}
    }
  </style>
</head>
<body>
  <!-- ========== NAVBAR ========== -->
  <nav class="nav" aria-label="Utama">
    <div class="container nav-inner">
      <a href="#" class="brand" aria-label="Beranda <?= htmlspecialchars($brand) ?>">
        <span class="brand-logo" aria-hidden="true"></span>
        <span class="brand-text"><span><?= htmlspecialchars($brand) ?></span><small><?= htmlspecialchars($brand_long) ?></small></span>
      </a>
      <button class="menu-btn" id="menuBtn" aria-label="Buka menu"><?= icon_svg('menu') ?></button>
      <div class="nav-links" id="navLinks">
        <a href="#fitur">Fitur</a>
        <a href="#cara-kerja">Cara Kerja</a>
        <a href="#dukungan">Dukungan</a>
        <a class="btn btn-outline" href="<?= htmlspecialchars($login_url) ?>">Masuk</a>
        <a class="btn btn-primary" href="<?= htmlspecialchars($cta_url) ?>">Buat Laporan</a>
      </div>
    </div>
  </nav>

  <!-- ========== HERO ========== -->
  <header class="hero">
    <div class="container hero-grid">
      <div>
        <span class="badge"><?= icon_svg('check') ?> Aman & Anonim</span>
        <h1>Laporkan Masalah Sekolah dengan <em style="font-style:normal;color:var(--red-700)">Aman</em> & <em style="font-style:normal;color:var(--red-700)">Anonim</em></h1>
        <p>Sampaikan gangguan, kekerasan, perundungan, atau pelanggaran secara <strong>privat</strong>. Tim sekolah akan menindaklanjuti secara terukur dan berkeadilan.
        Kami menjaga kerahasiaan identitas pelapor.</p>
        <div class="hero-cta">
          <a class="btn btn-primary" href="<?= htmlspecialchars($cta_url) ?>">Buat Laporan Sekarang</a>
          <a class="btn btn-outline" href="#cara-kerja">Lihat Cara Kerja</a>
        </div>
        <div class="stats" aria-label="Statistik ringkas">
          <?php foreach($stats as $s): ?>
            <div class="stat" role="group" aria-label="<?= htmlspecialchars($s['label']) ?>">
              <b><?= htmlspecialchars($s['value']) ?></b>
              <span><?= htmlspecialchars($s['label']) ?></span>
            </div>
          <?php endforeach; ?>
        </div>
      </div>

      <div>
        <div class="hero-card">
          <img class="hero-illus" alt="ornamen" src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><defs><linearGradient id='g' x1='0' x2='1' y1='0' y2='1'><stop stop-color='%23ffa8a8' offset='0'/><stop stop-color='%23e03131' offset='1'/></linearGradient></defs><circle cx='100' cy='100' r='90' fill='url(%23g)' opacity='0.3'/></svg>"/>
          <div style="display:flex;align-items:center;gap:16px">
            <div class="hero-avatar" aria-hidden="true"></div>
            <div>
              <strong style="color:#8a1111;display:block">Kenali & Beri Tindak Lanjut</strong>
              <span class="muted">Dashboard ringkas untuk memantau setiap laporan.</span>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px">
            <div class="card">
              <div class="muted" style="font-size:12px">Kode Laporan</div>
              <div style="font-weight:800;color:#a51111;font-size:20px">#SGM‑2025‑1092</div>
              <div class="muted" style="font-size:12px;margin-top:4px">Status: <b style="color:#a51111">Diproses</b></div>
            </div>
            <div class="card">
              <div class="muted" style="font-size:12px">Kategori</div>
              <div style="font-weight:800;color:#a51111">Perundungan / Bullying</div>
              <div class="muted" style="font-size:12px;margin-top:4px">Tgl: 14 Agu 2025</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>

  <!-- ========== FEATURES ========== -->
  <section id="fitur" class="section">
    <div class="container">
      <h2>Fitur Utama</h2>
      <p class="lead">Semua yang Anda perlukan untuk menyampaikan laporan secara aman, ringkas, dan dapat ditindaklanjuti oleh pihak sekolah.</p>
      <div class="grid-3">
        <?php foreach($features as $f): ?>
          <article class="card">
            <div class="icon" aria-hidden="true"><?= icon_svg($f['icon']) ?></div>
            <h3><?= htmlspecialchars($f['title']) ?></h3>
            <p class="muted"><?= htmlspecialchars($f['desc']) ?></p>
          </article>
        <?php endforeach; ?>
      </div>
    </div>
  </section>

  <!-- ========== STEPS (HOW IT WORKS) ========== -->
  <section id="cara-kerja" class="section" style="padding-top:0">
    <div class="container">
      <h2>Bagaimana <?= htmlspecialchars($brand) ?> Bekerja?</h2>
      <p class="lead">Alur sederhana dari membuat laporan hingga penyelesaian.</p>
      <div class="steps">
        <?php foreach($steps as $s): ?>
          <div class="step">
            <span class="num" aria-hidden="true"><?= (int)$s['no'] ?></span>
            <h4><?= htmlspecialchars($s['title']) ?></h4>
            <p class="muted"><?= htmlspecialchars($s['desc']) ?></p>
          </div>
        <?php endforeach; ?>
      </div>
    </div>
  </section>

  <!-- ========== CTA ========== -->
  <section id="buat-laporan" class="section">
    <div class="container cta">
      <h3>Siap Melaporkan Masalah di Sekolah Anda?</h3>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <a class="btn btn-primary" href="<?= htmlspecialchars($cta_url) ?>">Mulai Buat Laporan</a>
        <a class="btn btn-outline" href="#dukungan">Butuh Bantuan?</a>
      </div>
    </div>
  </section>

  <!-- ========== FOOTER ========== -->
  <footer id="dukungan">
    <div class="container footer-top">
      <div class="footer-grid">
        <div>
          <div class="brand" style="color:#fff">
            <span class="brand-logo" aria-hidden="true" style="box-shadow:none"></span>
            <span class="brand-text"><span><?= htmlspecialchars($brand) ?></span><small style="color:#ffd1d1"><?= htmlspecialchars($brand_long) ?></small></span>
          </div>
          <p style="margin-top:10px;max-width:46ch">Platform pelaporan masalah sekolah berbasis web dengan fokus pada <b>keamanan</b>, <b>kerahasiaan</b>, dan <b>akuntabilitas</b>.</p>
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
    <div class="footer-base">
      <div class="container" style="display:flex;justify-content:space-between;align-items:center;gap:12px">
        <small>© <?= date('Y') ?> <?= htmlspecialchars($brand) ?>. Footersigma.</small>
        <small>Sigmafooter.</small>
      </div>
    </div>
  </footer>

  <script>
    // Mobile menu toggle
    const btn = document.getElementById('menuBtn');
    const links = document.getElementById('navLinks');
    btn?.addEventListener('click', ()=>{
      const open = links.style.display === 'flex';
      links.style.display = open ? 'none' : 'flex';
      links.style.flexDirection = 'column';
      links.style.alignItems = 'flex-start';
      links.style.gap = '10px';
      btn.innerHTML = open ? `<?= str_replace('`','\`',icon_svg('menu')) ?>` : `<?= str_replace('`','\`',icon_svg('close')) ?>`;
    });

    // Smooth scroll for in-page anchors
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const id = a.getAttribute('href');
        if(id.length>1 && document.querySelector(id)){
          e.preventDefault();
          document.querySelector(id).scrollIntoView({behavior:'smooth', block:'start'});
        }
      });
    });
  </script>
</body>
</html>
