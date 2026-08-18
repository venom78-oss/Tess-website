/* =====================================================
   TESS PERSONAL WEBSITE
   JavaScript
===================================================== */


/* ================= LOADER ================= */

window.addEventListener("load", function () {
    const loader = document.getElementById("loader");
    if (!loader) return;

    setTimeout(function () {
        loader.classList.add("hidden");
    }, 700);
});


/* ================= MOBILE MENU ================= */

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", function () {
        navMenu.classList.toggle("active");

        const icon = menuBtn.querySelector("i");

        if (navMenu.classList.contains("active")) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");
        } else {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }
    });

    const navLinks = document.querySelectorAll(".nav-menu a");
    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navMenu.classList.remove("active");

            const icon = menuBtn.querySelector("i");
            if (!icon) return;

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        });
    });
}


/* ================= DARK MODE ================= */

const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {
    themeBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark");

        const icon = themeBtn.querySelector("i");

        if (document.body.classList.contains("dark")) {
            icon.classList.remove("fa-moon");
            icon.classList.add("fa-sun");
            localStorage.setItem("tessTheme", "dark");
        } else {
            icon.classList.remove("fa-sun");
            icon.classList.add("fa-moon");
            localStorage.setItem("tessTheme", "light");
        }
    });
}

/* Remember theme */

const savedTheme = localStorage.getItem("tessTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");

    if (themeBtn) {
        const icon = themeBtn.querySelector("i");
        if (icon) {
            icon.classList.remove("fa-moon");
            icon.classList.add("fa-sun");
        }
    }
}


/* ================= SCROLL REVEAL ================= */

const revealElements = document.querySelectorAll(".reveal");

const revealOnScroll = function () {
    const windowHeight = window.innerHeight;

    revealElements.forEach(function (element) {
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            element.classList.add("active");
        }
    });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);


/* ================= BACK TO TOP ================= */

const topBtn = document.getElementById("topBtn");

if (topBtn) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 500) {
            topBtn.classList.add("show");
        } else {
            topBtn.classList.remove("show");
        }
    });

    topBtn.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


/* ================= CURRENT YEAR ================= */

const yearEl = document.getElementById("year");
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}


/* ================= NAVBAR SCROLL EFFECT ================= */

const navbar = document.querySelector(".navbar");

if (navbar) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = "0 10px 35px rgba(80, 20, 50, 0.08)";
        } else {
            navbar.style.boxShadow = "none";
        }
    });
}


/* ================= IMAGE ERROR HANDLING ================= */

const images = document.querySelectorAll("img");

images.forEach(function (image) {
    image.addEventListener("error", function () {
        try {
            const originalSrc = image.getAttribute("src") || image.src || "";
            const url = new URL(originalSrc, window.location.href);
            const segments = url.pathname.split("/").filter(Boolean);
            const fileName = segments.length ? segments[segments.length - 1] : originalSrc;
            console.warn("Image not found:", fileName);
        } catch (e) {
            console.warn("Image not found");
        }

        image.src = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";
        image.alt = "Image not available";
    });
});

/* ================= BACKGROUND MUSIC ================= */
const musicBtn = document.getElementById("musicBtn");
const bgAudio = document.getElementById("bgAudio");
const savedMusic = localStorage.getItem("tessMusic");

function updateMusicIcon(isPlaying) {
    if (!musicBtn) return;

    const icon = musicBtn.querySelector("i");
    if (icon) {
        icon.classList.remove("fa-volume-high", "fa-volume-xmark");
        icon.classList.add(isPlaying ? "fa-volume-high" : "fa-volume-xmark");
    }

    musicBtn.classList.toggle("is-playing", isPlaying);
    musicBtn.setAttribute("aria-pressed", String(isPlaying));
}

function fixAudioSource() {
    if (!bgAudio) return Promise.resolve();

    const source = bgAudio.getAttribute("src");
    if (!source) return Promise.resolve();

    return fetch(source)
        .then(function (response) {
            if (!response.ok) throw new Error("Audio file could not be fetched");
            return response.blob();
        })
        .then(function (blob) {
            const fixedBlob = new Blob([blob], { type: "audio/mpeg" });
            const fixedUrl = URL.createObjectURL(fixedBlob);

            bgAudio.src = fixedUrl;
            bgAudio.type = "audio/mpeg";
            bgAudio.load();
            return fixedUrl;
        })
        .catch(function () {
            console.warn("Using original audio source as fallback.");
        });
}

function tryPlayMusic() {
    if (!bgAudio) return;

    bgAudio.muted = false;
    bgAudio.play().then(function () {
        updateMusicIcon(true);
        localStorage.setItem("tessMusic", "playing");
    }).catch(function () {
        updateMusicIcon(false);
        localStorage.setItem("tessMusic", "paused");
    });
}

if (bgAudio && musicBtn) {
    if (savedMusic === "paused") {
        updateMusicIcon(false);
        bgAudio.pause();
    } else {
        updateMusicIcon(true);
        fixAudioSource().then(function () {
            setTimeout(tryPlayMusic, 250);
        });
    }

    musicBtn.addEventListener("click", function () {
        if (bgAudio.paused) {
            fixAudioSource().then(function () {
                tryPlayMusic();
            });
        } else {
            bgAudio.pause();
            updateMusicIcon(false);
            localStorage.setItem("tessMusic", "paused");
        }
    });

    bgAudio.addEventListener("pause", function () {
        updateMusicIcon(false);
    });

    bgAudio.addEventListener("play", function () {
        updateMusicIcon(true);
    });

    bgAudio.addEventListener("error", function () {
        console.warn("Background music file could not be loaded:", bgAudio.src);
        updateMusicIcon(false);
    });
}

/* ================= SMOOTH SOCIAL LINKS ================= */

/*
   Replace the "#" values in index.html with
   Tess's actual TikTok and Instagram URLs.
*/


/* ================= CONSOLE MESSAGE ================= */

console.log(
    "🌸 Welcome to Tess's world."
);

console.log(
    "✨ Dream big. Stay strong. Keep becoming."
);