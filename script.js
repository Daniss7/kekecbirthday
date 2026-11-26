document.addEventListener("DOMContentLoaded", () => {
    const STORAGE_KEY = "slideTerakhirAktif";

    // Ambil semua elemen slide, audio, video, dan tombol
    const semuaSlide = document.querySelectorAll(".slide");
    const slide1 = document.getElementById("slide1");
    const slide2 = document.getElementById("slide2");
    const slide3 = document.getElementById("slide3");
    const slideSurat = document.getElementById("slide-surat");
    const slideFoto = document.getElementById("slide-foto");
    const slideVideo = document.getElementById("slide-video");
    const slidePenutup = document.getElementById("slide-penutup");

    const musikLatar = document.getElementById("musikLatar");
    const vidUcapan = document.getElementById("vidUcapan");
    const kotakUcapanPenutup = document.querySelector(".kotak-ucapan-penutup");

    const btnNext = document.getElementById("btnNext");
    const btnNext2 = document.getElementById("btnNext2");
    const btnBackTo1 = document.getElementById("btnBackTo1");
    const btnSurat = document.getElementById("btnSurat");
    const btnFoto = document.getElementById("btnFoto");
    const btnVideo = document.getElementById("btnVideo");
    const btnBackSurat = document.getElementById("btnBackSurat");
    const btnBackFoto = document.getElementById("btnBackFoto");
    const btnBackVideo = document.getElementById("btnBackVideo");
    const btnNextPenutup = document.getElementById("btnNextPenutup");
    const btnBackAwal = document.getElementById("btnBackAwal");
    const tombolKembali = document.querySelectorAll(".btn-kembali");

    let musikDiizinkan = false;

    // Fungsi untuk memutar musik latar jika bukan di slide video
    function sinkronkanMusik(targetSlide) {
        if (!musikLatar) return;

        if (targetSlide === slideVideo) {
            musikLatar.pause();
        } else if (musikDiizinkan) {
            musikLatar.play().catch(() => {});
        }
    }

    // Aktifkan pemutaran musik pada interaksi klik pertama pengguna
    function aktifkanMusikSaatInteraksi(targetSlide) {
        musikDiizinkan = true;
        sinkronkanMusik(targetSlide);
    }

    document.addEventListener("click", () => {
        musikDiizinkan = true;
        const slideAktifSekarang = document.querySelector(".slide.active") || slide1;
        sinkronkanMusik(slideAktifSekarang);
    }, { once: true });

    // Fungsi animasi masuk untuk semua jenis efek (.fade-up, .fade-dir, .fade-only)
    function jalankanAnimasi(slideElement) {
        if (!slideElement) return;
        const elemenAnimasi = slideElement.querySelectorAll(".fade-up, .fade-dir, .fade-only");

        elemenAnimasi.forEach((el) => {
            el.classList.remove("show");
        });

        elemenAnimasi.forEach((el, index) => {
            setTimeout(() => {
                el.classList.add("show");
            }, 300 + index * 250);
        });
    }

    // Fungsi pusat untuk berpindah slide, mengganti background, dan menyimpan posisi slide
    function bukaSlide(targetSlide) {
        if (!targetSlide) return;

        // Jika keluar dari slide video, hentikan pemutaran video
        if (targetSlide !== slideVideo && vidUcapan) {
            vidUcapan.pause();
        }

        // Reset posisi scroll kotak ucapan ke paling atas saat membuka slide penutup
        if (targetSlide === slidePenutup && kotakUcapanPenutup) {
            kotakUcapanPenutup.scrollTop = 0;
        }

        semuaSlide.forEach((s) => s.classList.remove("active"));
        targetSlide.classList.add("active");

        // Atur background sesuai slide yang aktif
        document.body.classList.remove(
            "bg-slide3",
            "bg-slide-surat",
            "bg-slide-foto",
            "bg-slide-video",
            "bg-slide-penutup"
        );

        if (targetSlide === slide3) {
            document.body.classList.add("bg-slide3");
        } else if (targetSlide === slideSurat) {
            document.body.classList.add("bg-slide-surat");
        } else if (targetSlide === slideFoto) {
            document.body.classList.add("bg-slide-foto");
        } else if (targetSlide === slideVideo) {
            document.body.classList.add("bg-slide-video");
        } else if (targetSlide === slidePenutup) {
            document.body.classList.add("bg-slide-penutup");
        }

        // Atur play/pause musik latar sesuai slide tujuan
        sinkronkanMusik(targetSlide);

        // Simpan ID slide aktif ke sessionStorage agar tidak reset ke Slide 1 saat di-refresh
        sessionStorage.setItem(STORAGE_KEY, targetSlide.id);

        jalankanAnimasi(targetSlide);
    }

    // Cek slide terakhir saat halaman dibuka atau di-refresh
    const savedSlideId = sessionStorage.getItem(STORAGE_KEY);
    const slideAwal = savedSlideId ? document.getElementById(savedSlideId) : slide1;
    bukaSlide(slideAwal || slide1);

    // Navigasi antar slide
    if (btnNext) {
        btnNext.addEventListener("click", () => {
            aktifkanMusikSaatInteraksi(slide2);
            bukaSlide(slide2);
        });
    }

    if (btnNext2) {
        btnNext2.addEventListener("click", () => {
            aktifkanMusikSaatInteraksi(slide3);
            bukaSlide(slide3);
        });
    }

    if (btnSurat) {
        btnSurat.addEventListener("click", () => {
            aktifkanMusikSaatInteraksi(slideSurat);
            bukaSlide(slideSurat);
        });
    }

    if (btnFoto) {
        btnFoto.addEventListener("click", () => {
            aktifkanMusikSaatInteraksi(slideFoto);
            bukaSlide(slideFoto);
        });
    }

    if (btnVideo) {
        btnVideo.addEventListener("click", () => {
            aktifkanMusikSaatInteraksi(slideVideo);
            bukaSlide(slideVideo);
        });
    }

    if (btnBackSurat) {
        btnBackSurat.addEventListener("click", () => {
            aktifkanMusikSaatInteraksi(slide3);
            bukaSlide(slide3);
        });
    }

    if (btnBackFoto) {
        btnBackFoto.addEventListener("click", () => {
            aktifkanMusikSaatInteraksi(slide3);
            bukaSlide(slide3);
        });
    }

    if (btnBackVideo) {
        btnBackVideo.addEventListener("click", () => {
            aktifkanMusikSaatInteraksi(slide3);
            bukaSlide(slide3);
        });
    }

    if (btnNextPenutup) {
        btnNextPenutup.addEventListener("click", () => {
            aktifkanMusikSaatInteraksi(slidePenutup);
            bukaSlide(slidePenutup);
        });
    }

    if (btnBackAwal) {
        btnBackAwal.addEventListener("click", () => {
            aktifkanMusikSaatInteraksi(slide1);
            bukaSlide(slide1);
        });
    }

    if (btnBackTo1) {
        btnBackTo1.addEventListener("click", () => {
            aktifkanMusikSaatInteraksi(slide1);
            bukaSlide(slide1);
        });
    }

    tombolKembali.forEach((btn) => {
        btn.addEventListener("click", () => {
            const tujuanId = btn.getAttribute("data-target");
            const tujuanEl = document.getElementById(tujuanId);
            if (tujuanEl) {
                aktifkanMusikSaatInteraksi(tujuanEl);
                bukaSlide(tujuanEl);
            }
        });
    });
});