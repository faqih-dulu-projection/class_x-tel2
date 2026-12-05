const daftarFotoBersama = [
    {
        title: "Maulid Nabi Muhammad SAW",
        images: ["maulidnabi.jpg", "maulid2.jpg", "maulid3.jpg"] // Bisa isi banyak foto sekaligus!
    },
    {
        title: "Masa MPLS",
        images: ["mpls.jpg"]
    },
    {
        title: "Saat Karnaval!",
        images: ["karnaval.jpg", "karnaval2.jpg", "karnaval3.jpg", "karnaval4.jpg"] // Bisa isi banyak foto sekaligus!
    },
    {
        title: "Potret Di Hari Anti Korupsi",
        images: ["antikorup.jpg", "antikorup2.jpg", "antikorup3.jpg", "antikorup4.jpg", "antikorup5.jpg"] // Bisa isi banyak foto sekaligus!
    }
];

/* ==========================================
   1. FUNGSI TAB JADWAL PELAJARAN (TEORI & PRAKTIK)
   ========================================== */
function openSchedule(evt, scheduleName) {
    let i, tabcontent, tablinks;

    tabcontent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].classList.remove("active");
    }

    tablinks = document.getElementsByClassName("tab-btn");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].classList.remove("active");
    }

    const targetTab = document.getElementById(scheduleName);
    if (targetTab) {
        targetTab.classList.add("active");
    }
    if (evt && evt.currentTarget) {
        evt.currentTarget.classList.add("active");
    }
}


/* ==========================================
   2. RENDER GALERI ALBUM, SENSOR NAMA & UNLOCK
   ========================================== */
document.addEventListener("DOMContentLoaded", function () {
    // --- A. RENDER GALERI ALBUM FOTO BERSAMA ---
    const galleryGrid = document.getElementById("galleryGrid");
    if (galleryGrid && daftarFotoBersama.length > 0) {
        galleryGrid.innerHTML = "";
        daftarFotoBersama.forEach((album, albumIndex) => {
            const coverImg = album.images[0]; // Foto pertama jadi cover depan
            const totalFoto = album.images.length;
            const badgeHTML = totalFoto > 1 
                ? `<div class="album-badge"><i class="fa-solid fa-images"></i> ${totalFoto} Foto</div>` 
                : "";

            const card = document.createElement("div");
            card.className = "gallery-card";
            card.innerHTML = `
                <img src="${coverImg}" alt="${album.title}" class="gallery-img" data-album-index="${albumIndex}">
                ${badgeHTML}
                <div class="gallery-caption-overlay">${album.title}</div>
            `;
            galleryGrid.appendChild(card);
        });
    }

    // --- B. FUNGSI SENSOR NAMA SISWA ---
    function sensorNama(fullName) {
        const parts = fullName.trim().split(/\s+/);
        if (parts.length === 1) {
            return parts[0][0] + "*".repeat(Math.max(parts[0].length - 1, 3));
        }
        return parts.map((word, index) => {
            if (index === 0) return word;
            return word[0] + "***";
        }).join(" ");
    }

    const unlockBtn = document.getElementById("unlockBtn");
    const lockStatus = document.getElementById("lockStatus");
    const studentsGrid = document.getElementById("studentsGrid");
    const searchInput = document.getElementById("searchInput");
    const studentCards = document.querySelectorAll(".student-card");
    const noResult = document.getElementById("noResult");

    let isUnlocked = false;

    studentCards.forEach(card => {
        const nameEl = card.querySelector("h4");
        if (nameEl) {
            const originalName = nameEl.textContent.trim();
            card.setAttribute("data-fullname", originalName);
            nameEl.textContent = sensorNama(originalName);
        }
    });

    // --- C. LOGIKA BUKA AKSES SANDI ---
    if (unlockBtn) {
        unlockBtn.addEventListener("click", function () {
            if (isUnlocked) {
                alert("Akses profil sudah terbuka!");
                return;
            }

            const password = prompt("🔑 Masukkan Kata Sandi untuk Akses Profil & Nama Lengkap:");

            if (password && password.toLowerCase().trim() === "tel 2 jaya") {
                isUnlocked = true;
                if (studentsGrid) studentsGrid.classList.remove("locked");

                studentCards.forEach(card => {
                    const nameEl = card.querySelector("h4");
                    const fullName = card.getAttribute("data-fullname");
                    if (nameEl && fullName) {
                        nameEl.textContent = fullName;
                    }
                });

                if (lockStatus) {
                    lockStatus.innerHTML = '<i class="fa-solid fa-lock-open"></i> Akses Profil & Nama Lengkap Terbuka';
                    lockStatus.classList.add("unlocked");
                }
                unlockBtn.style.display = "none";
                alert("Sandi benar! Profil, dokumen & nama lengkap berhasil dibuka. ✨");
            } else if (password !== null) {
                alert("Sandi salah! Akses ditolak. ❌");
            }
        });
    }

    // --- D. LOGIKA LIVE SEARCH SISWA ---
    if (searchInput) {
        searchInput.addEventListener("input", function () {
            const query = this.value.toLowerCase().trim();
            let matches = 0;

            studentCards.forEach(card => {
                const searchableText = isUnlocked
                    ? (card.getAttribute("data-name") || card.getAttribute("data-fullname").toLowerCase())
                    : card.querySelector("h4").textContent.toLowerCase();

                if (searchableText.includes(query)) {
                    card.style.display = "block";
                    matches++;
                } else {
                    card.style.display = "none";
                }
            });

            if (noResult) {
                noResult.style.display = (matches === 0) ? "block" : "none";
            }
        });
    }


    /* ==========================================
       3. POPUP LIGHTBOX & SLIDER ALBUM FOTO
       ========================================== */
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("imgFull");
    const captionText = document.getElementById("modalCaption");
    const counterText = document.getElementById("modalCounter");
    const closeBtn = document.querySelector(".modal-close");
    const prevBtn = document.getElementById("modalPrev");
    const nextBtn = document.getElementById("modalNext");

    let currentAlbumImages = [];
    let currentAlbumTitle = "";
    let currentSlideIndex = 0;

    function updateModalSlide() {
        if (!modalImg) return;
        modalImg.src = currentAlbumImages[currentSlideIndex];
        
        if (captionText) {
            captionText.textContent = currentAlbumTitle;
        }

        if (currentAlbumImages.length > 1) {
            if (prevBtn) prevBtn.style.display = "flex";
            if (nextBtn) nextBtn.style.display = "flex";
            if (counterText) {
                counterText.style.display = "block";
                counterText.textContent = `${currentSlideIndex + 1} / ${currentAlbumImages.length}`;
            }
        } else {
            if (prevBtn) prevBtn.style.display = "none";
            if (nextBtn) nextBtn.style.display = "none";
            if (counterText) counterText.style.display = "none";
        }
    }

    function nextSlide() {
        if (currentAlbumImages.length <= 1) return;
        currentSlideIndex = (currentSlideIndex + 1) % currentAlbumImages.length;
        updateModalSlide();
    }

    function prevSlide() {
        if (currentAlbumImages.length <= 1) return;
        currentSlideIndex = (currentSlideIndex - 1 + currentAlbumImages.length) % currentAlbumImages.length;
        updateModalSlide();
    }

    if (nextBtn) nextBtn.addEventListener("click", (e) => { e.stopPropagation(); nextSlide(); });
    if (prevBtn) prevBtn.addEventListener("click", (e) => { e.stopPropagation(); prevSlide(); });

    // Buka Modal saat foto diklik
    document.addEventListener("click", function (e) {
        const img = e.target.closest(".student-img-box img, .teacher-img img, .schedule-img, .gallery-img");
        if (!img) return;

        const studentCard = img.closest('.student-card');
        if (studentCard && studentsGrid && studentsGrid.classList.contains("locked")) {
            e.preventDefault();
            e.stopPropagation();
            if (unlockBtn) unlockBtn.click();
            return;
        }

        if (!modal || !modalImg) return;

        // Jika yang diklik adalah Galeri Foto Bersama (Mode Album)
        if (img.classList.contains('gallery-img')) {
            const albumIdx = img.getAttribute("data-album-index");
            const album = daftarFotoBersama[albumIdx];
            if (album) {
                currentAlbumImages = album.images;
                currentAlbumTitle = `Dokumentasi — ${album.title}`;
                currentSlideIndex = 0;
                updateModalSlide();
                modal.classList.add("show");
            }
            return;
        }

        // Jika yang diklik adalah foto tunggal (Siswa, Guru, Jadwal)
        currentAlbumImages = [img.src];
        currentSlideIndex = 0;

        if (studentCard) {
            const nameEl = studentCard.querySelector('h4');
            const noEl = studentCard.querySelector('.student-no');
            currentAlbumTitle = `${noEl ? noEl.textContent : ''} — ${nameEl ? nameEl.textContent : ''}`;
        } else if (img.closest('.teacher-card')) {
            const teacherName = img.closest('.teacher-card').querySelector('h3');
            currentAlbumTitle = teacherName ? `Wali Kelas — ${teacherName.textContent}` : "Wali Kelas";
        } else if (img.classList.contains('schedule-img')) {
            currentAlbumTitle = `Jadwal Pelajaran — ${img.alt}`;
        } else {
            currentAlbumTitle = img.alt || "Foto X TEL 2";
        }

        updateModalSlide();
        modal.classList.add("show");
    });

    function closeModal() {
        if (modal) modal.classList.remove("show");
    }

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (modal) {
        modal.addEventListener("click", function (e) {
            if (e.target === modal) closeModal();
        });
    }

    // Navigasi Keyboard (Panah Kiri, Kanan, Escape)
    document.addEventListener("keydown", function (e) {
        if (!modal || !modal.classList.contains("show")) return;
        if (e.key === "Escape") closeModal();
        if (e.key === "ArrowRight") nextSlide();
        if (e.key === "ArrowLeft") prevSlide();
    });

    // Dukungan Swipe / Geser Layar di HP
    let touchStartX = 0;
    let touchEndX = 0;

    if (modal) {
        modal.addEventListener("touchstart", e => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        modal.addEventListener("touchend", e => {
            touchEndX = e.changedTouches[0].screenX;
            if (touchStartX - touchEndX > 50) nextSlide();      // Geser ke kiri -> Foto selanjutnya
            if (touchEndX - touchStartX > 50) prevSlide();      // Geser ke kanan -> Foto sebelumnya
        }, { passive: true });
    }


    /* ==========================================
       4. NAVIGASI, LOGO WISH & TANGGAL REALTIME
       ========================================== */
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");

    if (hamburger && navMenu) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });

        document.querySelectorAll(".nav-menu a").forEach(link => {
            link.addEventListener("click", () => {
                hamburger.classList.remove("active");
                navMenu.classList.remove("active");
            });
        });
    }

    const mobileNavItems = document.querySelectorAll('.mobile-nav-item');
    mobileNavItems.forEach(item => {
        item.addEventListener('click', function () {
            mobileNavItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });

    const logo = document.getElementById("logoWish");
    if (logo) {
        logo.addEventListener("click", function (e) {
            e.preventDefault();
            setTimeout(() => {
                const harapan = prompt("✨ Apa harapan kamu untuk kelas X TEL 2 ke depannya?");
                if (harapan && harapan.trim() !== "") {
                    alert(`Terima kasih! Harapan kamu:\n"${harapan.trim()}"\n\nSemoga X TEL 2 makin solid dan sukses! 🚀`);
                } else if (harapan !== null) {
                    alert("Harapan tidak boleh kosong yaa! 😉");
                }
            }, 100);
        });
    }

    const dateEl = document.getElementById("rt-date");
    const statusEl = document.getElementById("rt-status");
    if (dateEl) {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateEl.textContent = now.toLocaleDateString('id-ID', options);
    }
    if (statusEl) {
        const day = new Date().getDay();
        statusEl.textContent = (day === 0 || day === 6) ? "Libur Akhir Pekan 🏖️" : "Kegiatan Belajar Mengajar 📚";
    }
});

window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    if (navbar) {
        if (window.scrollY > 40) {
            navbar.style.boxShadow = "0 10px 25px rgba(0, 0, 0, 0.5)";
            navbar.style.background = "rgba(11, 15, 25, 0.95)";
        } else {
            navbar.style.boxShadow = "none";
            navbar.style.background = "rgba(11, 15, 25, 0.85)";
        }
    }
});