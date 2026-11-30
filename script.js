// 1. Tombol Ganti Tema (Mode Gelap / Terang)
const tombolTema = document.getElementById('tombolTema');
const statusTema = document.getElementById('statusTema');

function gantiTema() {
    document.body.classList.toggle('temaTerang');
    
    if (document.body.classList.contains('temaTerang')) {
        if (statusTema) statusTema.textContent = '☀️ Tema terang';
    } else {
        if (statusTema) statusTema.textContent = '🌙 Tema gelap';
    }
}

if (tombolTema) tombolTema.addEventListener('click', gantiTema);
if (statusTema) statusTema.addEventListener('click', gantiTema);

// 2. Indikator Progress Bar & Navigasi Aktif (Klik & Scroll)
const sections = document.querySelectorAll('main section');
const navLinks = document.querySelectorAll('nav ul li a');

// Fungsi saat menu diklik: pindahkan kelas aktif seketika
navLinks.forEach((link) => {
    link.addEventListener('click', function() {
        navLinks.forEach((item) => item.classList.remove('aktif'));
        this.classList.add('aktif');
    });
});

// Fungsi saat halaman di-scroll
window.addEventListener('scroll', () => {
    // Progress Bar
    const progress = document.getElementById('progressPorto');
    if (progress) {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const currentScroll = window.scrollY;
        const progressPercentage = (currentScroll / totalHeight) * 100;
        progress.style.width = progressPercentage + '%';
    }

    // Deteksi posisi section yang akurat di tengah/atas layar
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 300;

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (scrollPosition >= sectionTop && scrollPosition < (sectionTop + sectionHeight)) {
            currentSectionId = section.getAttribute('id');
        }
    });

    // Perbarui kelas aktif pada navigasi
    if (currentSectionId) {
        navLinks.forEach((link) => {
            link.classList.remove('aktif');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('aktif');
            }
        });
    }
});

// 3. Detail Keahlian Interaktif saat Diklik
function tampilDetail(keterangan) {
    const kotakDetail = document.getElementById('detailSkill');
    if (kotakDetail) {
        kotakDetail.innerHTML = `<strong>Detail Keahlian:</strong><br>${keterangan}`;
    }
}

// 4. Kirim Pesan Kontak Interaktif
const formKontak = document.getElementById('formKontak');
const notifPesan = document.getElementById('notifPesan');

if (formKontak) {
    formKontak.addEventListener('submit', (e) => {
        e.preventDefault();
        formKontak.reset();
        if (notifPesan) {
            notifPesan.style.display = 'block';
            setTimeout(() => {
                notifPesan.style.display = 'none';
            }, 4000);
        }
    });
}

// 5. Hamburger Menu untuk Tampilan HP

const tombolMenuMobile = document.getElementById('menuToggle');
const navigasiMobile = document.getElementById('navMenu');
const headerMobile = document.querySelector('header');

// Membuka dan menutup menu
if (tombolMenuMobile && navigasiMobile && headerMobile) {

    tombolMenuMobile.addEventListener('click', () => {

        const menuTerbuka = headerMobile.classList.toggle('menu-buka');

        tombolMenuMobile.setAttribute(
            'aria-expanded',
            menuTerbuka
        );

        tombolMenuMobile.setAttribute(
            'aria-label',
            menuTerbuka ? 'Tutup menu' : 'Buka menu'
        );
    });

    // Menutup menu setelah salah satu navigasi dipilih
    navigasiMobile.querySelectorAll('a').forEach((link) => {

        link.addEventListener('click', () => {

            headerMobile.classList.remove('menu-buka');

            tombolMenuMobile.setAttribute('aria-expanded', 'false');

            tombolMenuMobile.setAttribute('aria-label', 'Buka menu');
        });

    });
}
