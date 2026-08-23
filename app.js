/* =====================================================
   OUR GALLERY
   MAIN JAVASCRIPT
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
    
    // ----------------------
    // Music: persistent state across pages
    // ----------------------
    (function initMusic() {
        const basePath = window.location.pathname.includes("/pages/") ? "../" : "";
        const tracks = [
            { src: basePath + "assets/background.mp3", name: "Our music" },
            { src: basePath + "assets/music/track2.mp3", name: "Track 2" },
            { src: basePath + "assets/music/track3.mp3", name: "Track 3" },
            { src: basePath + "assets/music/track4.mp3", name: "Track 4" },
            { src: basePath + "assets/music/track5.mp3", name: "Track 5" },
            { src: basePath + "assets/music/track6.mp3", name: "Track 6" },
            { src: basePath + "assets/music/track7.mp3", name: "Track 7" },
            { src: basePath + "assets/music/track8.mp3", name: "Track 8" },
            { src: basePath + "assets/music/track9.mp3", name: "Track 9" }
        ];

        let audio = document.getElementById("backgroundMusic");
        let btn = document.getElementById("musicButton");

        if (!audio) {
            audio = document.createElement("audio");
            audio.id = "backgroundMusic";
            audio.loop = true;
            document.body.appendChild(audio);
        }

        // create button if missing; include caret for opening selector
        if (!btn) {
            btn = document.createElement("button");
            btn.id = "musicButton";
            btn.className = "music-button";
            btn.innerHTML = '<span class="music-label">🎵 Music</span><span class="music-caret">▾</span>';
            document.body.appendChild(btn);
        } else {
            const clean = btn.cloneNode(true);
            clean.innerHTML = '<span class="music-label">🎵 Music</span><span class="music-caret">▾</span>';
            btn.parentNode.replaceChild(clean, btn);
            btn = clean;
        }

        // create selector panel
        let panel = document.querySelector(".music-panel");
        if (!panel) {
            panel = document.createElement("div");
            panel.className = "music-panel";
            panel.innerHTML = tracks.map((t, i) =>
                `<button class="music-track" data-index="${i}">${i+1}. ${t.name}</button>`
            ).join("");
            document.body.appendChild(panel);
        }

        const savedIndex = parseInt(localStorage.getItem("musicTrackIndex"), 10);
        let trackIndex = Number.isInteger(savedIndex) && savedIndex >= 0 && savedIndex < tracks.length ? savedIndex : 0;

        function applyTrack(index) {
            trackIndex = index;
            audio.src = tracks[trackIndex].src;
            localStorage.setItem("musicTrackIndex", String(trackIndex));
            updateButton();
        }

        audio.volume = 0.5;

        audio.addEventListener("error", () => {
            localStorage.setItem("musicPlaying", "false");
            updateButton("Audio unavailable");
        });

        function updateButton(status) {
            const label = btn.querySelector(".music-label");
            label.textContent = status || (audio.paused ? `🎵 ${tracks[trackIndex].name}` : `🔊 ${tracks[trackIndex].name}`);
            // highlight selected in panel
            panel.querySelectorAll(".music-track").forEach(b => b.classList.toggle("active", Number(b.dataset.index) === trackIndex));
        }

        // click logic: clicking caret opens selector, clicking main toggles play
        btn.addEventListener("click", (e) => {
            if (e.target.classList.contains("music-caret")) {
                panel.classList.toggle("show");
                return;
            }
            if (audio.paused) {
                audio.play().then(() => {
                    localStorage.setItem("musicPlaying", "true");
                    updateButton();
                }).catch(() => {
                    localStorage.setItem("musicPlaying", "false");
                    updateButton();
                });
            } else {
                audio.pause();
                localStorage.setItem("musicPlaying", "false");
                updateButton();
            }
        });

        // track selection
        panel.addEventListener("click", (e) => {
            const btnTrack = e.target.closest(".music-track");
            if (!btnTrack) return;
            const idx = Number(btnTrack.dataset.index);
            const wasPlaying = !audio.paused;
            applyTrack(idx);
            // if audio was playing previously, continue playing new track
            if (wasPlaying) {
                audio.play().then(() => {
                    localStorage.setItem("musicPlaying", "true");
                    updateButton();
                }).catch(() => {
                    localStorage.setItem("musicPlaying", "false");
                    updateButton();
                });
            }
            panel.classList.remove("show");
        });

        // click outside closes panel
        document.addEventListener("click", (e) => {
            if (!panel.contains(e.target) && !btn.contains(e.target)) {
                panel.classList.remove("show");
            }
        });

        // restore selected track & play state
        applyTrack(trackIndex);
        const shouldPlay = localStorage.getItem("musicPlaying") === "true";
        if (shouldPlay) {
            audio.play().catch(() => {});
        }
        updateButton();
    })();


    /* =================================================
       NAVBAR
    ================================================= */
    
    const menuButton =
        document.getElementById("menuButton");

    const navMenu =
        document.querySelector(".nav-menu");

    if (menuButton && navMenu) {

        menuButton.addEventListener("click", () => {

            navMenu.classList.toggle("mobile-open");

        });

    }


    const navbar =
        document.querySelector(".navbar");

    if (navbar) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 50) {

                navbar.classList.add("scrolled");

            } else {

                navbar.classList.remove("scrolled");

            }

        });

    }


    /* =================================================
       HOME SPOTLIGHT
    ================================================= */

    const spotlightGallery =
        document.querySelector("[data-spotlight-gallery]");

    if (spotlightGallery) {
        const spotlightImage =
            spotlightGallery.querySelector("[data-spotlight-image]");
        const spotlightTitle =
            spotlightGallery.querySelector("[data-spotlight-title]");
        const spotlightDate =
            spotlightGallery.querySelector("[data-spotlight-date]");
        const spotlightChoices =
            spotlightGallery.querySelectorAll(".spotlight-choice");

        spotlightChoices.forEach(choice => {
            choice.addEventListener("click", () => {
                spotlightImage.src = choice.dataset.image;
                spotlightImage.alt = choice.dataset.title;
                spotlightTitle.textContent = choice.dataset.title;
                spotlightDate.textContent = choice.dataset.date;

                spotlightChoices.forEach(item => {
                    item.classList.toggle("active", item === choice);
                });
            });
        });
    }


    /* =================================================
       GALLERY
    ================================================= */

    const galleryGrid =
        document.getElementById("galleryGrid");

    if (!galleryGrid) {
        return;
    }


    const items =
        Array.from(
            galleryGrid.querySelectorAll(".gallery-item")
        );


    const filterButtons =
        document.querySelectorAll(".filter-btn");

    const searchInput =
        document.getElementById("gallerySearch");

    const photoCount =
        document.getElementById("photoCount");

    const emptyState =
        document.getElementById("galleryEmpty");

    const sortSelect =
        document.getElementById("sortGallery");


    let currentFilter = "all";


    /* =================================================
       FILTER
    ================================================= */

    function updateGallery() {

        const search =
            searchInput.value
                .toLowerCase()
                .trim();


        let visibleItems = [];


        items.forEach(item => {

            const category =
                item.dataset.category;

            const title =
                item.dataset.title
                    .toLowerCase();


            const filterMatch =
                currentFilter === "all" ||
                category === currentFilter;


            const searchMatch =
                title.includes(search);


            if (filterMatch && searchMatch) {

                item.style.display = "";

                visibleItems.push(item);

            } else {

                item.style.display = "none";

            }

        });


        photoCount.textContent =
            visibleItems.length;


        if (visibleItems.length === 0) {

            emptyState.classList.add("show");

        } else {

            emptyState.classList.remove("show");

        }

    }


    /* =================================================
       FILTER BUTTON
    ================================================= */

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn => {

                btn.classList.remove("active");

            });


            button.classList.add("active");


            currentFilter =
                button.dataset.filter;


            updateGallery();

        });

    });


    /* =================================================
       SEARCH
    ================================================= */

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            updateGallery
        );

    }


    /* =================================================
       SORT
    ================================================= */

    if (sortSelect) {

        sortSelect.addEventListener("change", () => {

            const value =
                sortSelect.value;


            const sorted =
                [...items].sort((a, b) => {

                    if (value === "newest") {

                        return (
                            new Date(b.dataset.date) -
                            new Date(a.dataset.date)
                        );

                    }


                    if (value === "oldest") {

                        return (
                            new Date(a.dataset.date) -
                            new Date(b.dataset.date)
                        );

                    }


                    if (value === "name") {

                        return a.dataset.title
                            .localeCompare(
                                b.dataset.title
                            );

                    }

                });


            sorted.forEach(item => {

                galleryGrid.appendChild(item);

            });

        });

    }


    /* =================================================
       LIGHTBOX
    ================================================= */

    const lightbox =
        document.getElementById("lightbox");

    const lightboxImage =
        document.getElementById("lightboxImage");

    const lightboxTitle =
        document.getElementById("lightboxTitle");

    const lightboxCategory =
        document.getElementById(
            "lightboxCategory"
        );


    const closeButton =
        document.getElementById(
            "lightboxClose"
        );

    const previousButton =
        document.getElementById(
            "lightboxPrev"
        );

    const nextButton =
        document.getElementById(
            "lightboxNext"
        );


    let currentIndex = 0;


    function getVisibleItems() {

        return items.filter(item => {

            return item.style.display !== "none";

        });

    }


    function openLightbox(item) {

        const visibleItems =
            getVisibleItems();


        currentIndex =
            visibleItems.indexOf(item);


        if (currentIndex < 0) {

            currentIndex = 0;

        }


        showLightboxImage();

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    }


    function showLightboxImage() {

        const visibleItems =
            getVisibleItems();


        if (!visibleItems.length) return;


        const item =
            visibleItems[currentIndex];


        const image =
            item.querySelector("img");


        lightboxImage.src =
            image.src;


        lightboxImage.alt =
            image.alt;


        lightboxTitle.textContent =
            item.dataset.title;


        lightboxCategory.textContent =
            item
                .querySelector(".gallery-item-overlay span")
                .textContent;

    }


    function closeLightbox() {

        lightbox.classList.remove("active");

        document.body.style.overflow = "";

    }


    function nextImage() {

        const visibleItems =
            getVisibleItems();


        if (!visibleItems.length) return;


        currentIndex =
            (currentIndex + 1) %
            visibleItems.length;


        showLightboxImage();

    }


    function previousImage() {

        const visibleItems =
            getVisibleItems();


        if (!visibleItems.length) return;


        currentIndex =
            (currentIndex - 1 +
                visibleItems.length) %
            visibleItems.length;


        showLightboxImage();

    }


    /* =================================================
       OPEN IMAGE
    ================================================= */

    items.forEach(item => {

        item.addEventListener("click", () => {

            openLightbox(item);

        });

    });


    /* =================================================
       BUTTONS
    ================================================= */

    closeButton.addEventListener(
        "click",
        closeLightbox
    );


    nextButton.addEventListener(
        "click",
        nextImage
    );


    previousButton.addEventListener(
        "click",
        previousImage
    );


    /* =================================================
       CLICK BACKDROP
    ================================================= */

    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {

            closeLightbox();

        }

    });


    /* =================================================
       KEYBOARD
    ================================================= */

    document.addEventListener("keydown", event => {

        if (!lightbox.classList.contains("active")) {
            return;
        }


        if (event.key === "Escape") {

            closeLightbox();

        }


        if (event.key === "ArrowRight") {

            nextImage();

        }


        if (event.key === "ArrowLeft") {

            previousImage();

        }

    });


    /* =================================================
       INITIALIZE
    ================================================= */

    updateGallery();


});
