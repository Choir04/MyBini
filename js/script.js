/**
 * ============================================================================
 * OUR LITTLE UNIVERSE — Main Application Controller
 * ============================================================================
 * Handles configuration hydration, opening envelope intro, timeline rendering,
 * love letter modal, future dreams rendering, floating hearts, navigation,
 * and scroll reveal animations.
 */

(function () {
    "use strict";

    const INTRO_SESSION_KEY = "our_little_universe_intro_seen";
    let revealObserver = null;

    function observeElements(elements) {
        if (!elements || elements.length === 0) {
            return;
        }

        const prefersReducedMotion = window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (prefersReducedMotion || !("IntersectionObserver" in window)) {
            elements.forEach(function (el) {
                el.classList.add("is-visible");
            });
            return;
        }

        if (!revealObserver) {
            revealObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        revealObserver.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.12,
                rootMargin: "0px 0px -36px 0px"
            });
        }

        elements.forEach(function (el) {
            revealObserver.observe(el);
        });
    }

    window.OurUniverseReveal = {
        observe: observeElements
    };

    function hydrateConfigContent() {
        if (typeof CONFIG === "undefined") {
            return;
        }

        const coupleLabel = CONFIG.partnerOne + " & " + CONFIG.partnerTwo;
        const initials = (CONFIG.partnerOne ? CONFIG.partnerOne.charAt(0) : "A") +
            " & " +
            (CONFIG.partnerTwo ? CONFIG.partnerTwo.charAt(0) : "J");

        // Document title & navbar brand
        document.title = CONFIG.siteTitle + " — " + coupleLabel;
        const brandTitle = document.getElementById("brand-site-title");
        if (brandTitle) brandTitle.textContent = CONFIG.siteTitle;

        // Intro text
        const introEyebrow = document.getElementById("intro-eyebrow");
        const introHeading = document.getElementById("intro-heading");
        const introSubtext = document.getElementById("intro-subtext");
        const introSeal = document.getElementById("intro-seal");
        const openHeartBtn = document.getElementById("open-heart-btn");
        const skipIntroBtn = document.getElementById("skip-intro-btn");

        if (CONFIG.intro) {
            if (introEyebrow) introEyebrow.textContent = CONFIG.intro.eyebrow || "For Two Hearts Only";
            if (introHeading) introHeading.textContent = CONFIG.intro.heading || "A Little Something For You";
            if (introSubtext) introSubtext.textContent = CONFIG.intro.subtext || "";
            if (openHeartBtn) {
                const labelSpan = openHeartBtn.querySelector("span:first-child");
                if (labelSpan) labelSpan.textContent = CONFIG.intro.buttonText || "Open My Heart";
            }
            if (skipIntroBtn) skipIntroBtn.textContent = CONFIG.intro.skipText || "Skip Intro";
        }
        if (introSeal) introSeal.textContent = (CONFIG.letter && CONFIG.letter.sealText) || initials;

        // Hero content
        const partnerOneEl = document.getElementById("partner-one-name");
        const partnerTwoEl = document.getElementById("partner-two-name");
        const heroEyebrowEl = document.getElementById("hero-eyebrow");
        const heroTaglineEl = document.getElementById("hero-tagline");
        const heroQuoteEl = document.getElementById("hero-quote");
        const heroDateBadgeEl = document.getElementById("hero-date-badge");
        const heroImageEl = document.getElementById("hero-image");
        const heroFrameEl = document.getElementById("hero-photo-frame");

        if (partnerOneEl) partnerOneEl.textContent = CONFIG.partnerOne;
        if (partnerTwoEl) partnerTwoEl.textContent = CONFIG.partnerTwo;
        if (heroEyebrowEl) heroEyebrowEl.textContent = CONFIG.heroEyebrow || "Our Private Digital Journal";
        if (heroTaglineEl) heroTaglineEl.textContent = CONFIG.tagline || "A little universe, created by two hearts.";
        if (heroQuoteEl) heroQuoteEl.textContent = "“" + CONFIG.heroQuote + "”";
        if (heroDateBadgeEl && CONFIG.anniversaryLabel) heroDateBadgeEl.textContent = CONFIG.anniversaryLabel;

        if (heroImageEl && heroFrameEl) {
            const fallbackEl = heroFrameEl.querySelector(".image-placeholder-fallback");
            if (window.OurUniverseGallery && fallbackEl) {
                window.OurUniverseGallery.attachImageFallback(heroImageEl, fallbackEl);
            }
            if (CONFIG.heroImage) {
                heroImageEl.src = CONFIG.heroImage;
                heroImageEl.alt = CONFIG.heroImageAlt || coupleLabel;
            } else if (fallbackEl) {
                heroImageEl.hidden = true;
                fallbackEl.hidden = false;
            }
        }

        // Love Letter content
        if (CONFIG.letter) {
            const sealText = CONFIG.letter.sealText || initials;
            const previewSeal = document.getElementById("letter-preview-seal");
            const previewGreeting = document.getElementById("letter-preview-greeting");
            const modalSeal = document.getElementById("letter-modal-seal");
            const modalDate = document.getElementById("letter-modal-date");
            const modalGreeting = document.getElementById("letter-modal-greeting");
            const modalBody = document.getElementById("letter-modal-body");
            const modalClosing = document.getElementById("letter-modal-closing");
            const modalSignature = document.getElementById("letter-modal-signature");

            if (previewSeal) previewSeal.textContent = sealText;
            if (previewGreeting) previewGreeting.textContent = CONFIG.letter.greeting;
            if (modalSeal) modalSeal.textContent = sealText;
            if (modalDate) modalDate.textContent = CONFIG.letter.dateLabel || "";
            if (modalGreeting) modalGreeting.textContent = CONFIG.letter.greeting || "Dear My Love,";
            if (modalClosing) modalClosing.textContent = CONFIG.letter.closing || "With Love,";
            if (modalSignature) modalSignature.textContent = CONFIG.letter.signature || CONFIG.partnerOne;

            if (modalBody && Array.isArray(CONFIG.letter.content)) {
                modalBody.innerHTML = "";
                CONFIG.letter.content.forEach(function (paragraph) {
                    const p = document.createElement("p");
                    p.textContent = paragraph;
                    modalBody.appendChild(p);
                });
            }
        }

        // Footer
        const footerYearEl = document.getElementById("footer-year");
        const footerNamesEl = document.getElementById("footer-couple-names");
        if (footerYearEl) footerYearEl.textContent = String(new Date().getFullYear());
        if (footerNamesEl) footerNamesEl.textContent = coupleLabel;
    }

    function initOpeningExperience() {
        const overlay = document.getElementById("intro-overlay");
        const envelope = document.getElementById("intro-envelope");
        const openBtn = document.getElementById("open-heart-btn");
        const skipBtn = document.getElementById("skip-intro-btn");
        const replayBtn = document.getElementById("replay-intro-btn");

        if (!overlay || !openBtn || !skipBtn) {
            return;
        }

        const showOnce = !(typeof CONFIG !== "undefined" && CONFIG.intro && CONFIG.intro.showOncePerSession === false);
        let alreadySeen = false;

        try {
            alreadySeen = showOnce && sessionStorage.getItem(INTRO_SESSION_KEY) === "true";
        } catch (err) {
            alreadySeen = false;
        }

        function markIntroSeen() {
            try {
                sessionStorage.setItem(INTRO_SESSION_KEY, "true");
            } catch (err) {
                // Storage blocked or unavailable; ignore gracefully
            }
        }

        function showIntro() {
            if (envelope) {
                envelope.classList.remove("is-opening");
            }
            overlay.classList.remove("is-leaving");
            overlay.hidden = false;
            document.body.classList.add("intro-active");
            openBtn.focus();
        }

        function dismissIntro(animateEnvelope) {
            markIntroSeen();

            if (animateEnvelope && envelope) {
                envelope.classList.add("is-opening");
                window.setTimeout(function () {
                    overlay.classList.add("is-leaving");
                }, 650);
                window.setTimeout(function () {
                    overlay.hidden = true;
                    document.body.classList.remove("intro-active");
                }, 1350);
            } else {
                overlay.classList.add("is-leaving");
                window.setTimeout(function () {
                    overlay.hidden = true;
                    document.body.classList.remove("intro-active");
                }, 420);
            }
        }

        if (!alreadySeen) {
            showIntro();
        } else {
            overlay.hidden = true;
            document.body.classList.remove("intro-active");
        }

        openBtn.addEventListener("click", function () {
            dismissIntro(true);
        });

        skipBtn.addEventListener("click", function () {
            dismissIntro(false);
        });

        if (replayBtn) {
            replayBtn.addEventListener("click", function () {
                window.scrollTo({ top: 0, behavior: "smooth" });
                showIntro();
            });
        }
    }

    function renderTimeline() {
        const listEl = document.getElementById("timeline-list");
        if (!listEl || typeof TIMELINE_DATA === "undefined" || !Array.isArray(TIMELINE_DATA)) {
            return;
        }

        listEl.innerHTML = "";

        TIMELINE_DATA.forEach(function (story) {
            const item = document.createElement("li");
            item.className = "timeline-item reveal";

            const marker = document.createElement("span");
            marker.className = "timeline-marker";
            marker.setAttribute("aria-hidden", "true");

            const card = document.createElement("article");
            card.className = "timeline-card";

            const meta = document.createElement("div");
            meta.className = "timeline-meta";

            const chapterEl = document.createElement("span");
            chapterEl.className = "timeline-chapter";
            chapterEl.textContent = story.chapter || "";

            const dateEl = document.createElement("span");
            dateEl.className = "timeline-date";
            dateEl.textContent = story.date || "";

            meta.appendChild(chapterEl);
            meta.appendChild(dateEl);

            const titleEl = document.createElement("h3");
            titleEl.className = "timeline-title";
            titleEl.textContent = story.title || "";

            const descEl = document.createElement("p");
            descEl.className = "timeline-desc";
            descEl.textContent = story.description || "";

            card.appendChild(meta);
            card.appendChild(titleEl);
            card.appendChild(descEl);

            if (story.image) {
                const photoWrap = document.createElement("div");
                photoWrap.className = "timeline-photo-wrap";

                const img = document.createElement("img");
                img.src = story.image;
                img.alt = story.imageAlt || story.title || "Story memory";
                img.loading = "lazy";

                if (window.OurUniverseGallery) {
                    const fallback = window.OurUniverseGallery.createPlaceholderFallback(story.title);
                    window.OurUniverseGallery.attachImageFallback(img, fallback);
                    photoWrap.appendChild(img);
                    photoWrap.appendChild(fallback);
                } else {
                    photoWrap.appendChild(img);
                }

                card.appendChild(photoWrap);
            }

            item.appendChild(marker);
            item.appendChild(card);
            listEl.appendChild(item);
        });
    }

    function renderFutureDreams() {
        const gridEl = document.getElementById("future-grid");
        if (!gridEl || typeof FUTURE_DREAMS === "undefined" || !Array.isArray(FUTURE_DREAMS)) {
            return;
        }

        gridEl.innerHTML = "";

        FUTURE_DREAMS.forEach(function (dream) {
            const card = document.createElement("article");
            card.className = "future-card reveal";

            const tagEl = document.createElement("span");
            tagEl.className = "future-tag";
            tagEl.textContent = dream.tag || "Dream";

            const titleEl = document.createElement("h3");
            titleEl.className = "future-title";
            titleEl.textContent = dream.title || "";

            const descEl = document.createElement("p");
            descEl.className = "future-desc";
            descEl.textContent = dream.description || "";

            card.appendChild(tagEl);
            card.appendChild(titleEl);
            card.appendChild(descEl);
            gridEl.appendChild(card);
        });
    }

    function initLoveLetterModal() {
        const openBtn = document.getElementById("open-letter-btn");
        const modal = document.getElementById("letter-modal");
        const closeBtn = document.getElementById("letter-close-btn");

        if (!openBtn || !modal) {
            return;
        }

        let lastTrigger = null;

        function openLetterModal() {
            lastTrigger = document.activeElement;
            modal.hidden = false;
            document.body.classList.add("modal-open");

            window.requestAnimationFrame(function () {
                modal.classList.add("is-open");
                if (closeBtn) {
                    closeBtn.focus();
                }
            });
        }

        function closeLetterModal() {
            if (modal.hidden) {
                return;
            }
            modal.classList.remove("is-open");
            document.body.classList.remove("modal-open");

            window.setTimeout(function () {
                modal.hidden = true;
                if (lastTrigger && typeof lastTrigger.focus === "function") {
                    lastTrigger.focus();
                }
            }, 300);
        }

        openBtn.addEventListener("click", openLetterModal);
        if (closeBtn) {
            closeBtn.addEventListener("click", closeLetterModal);
        }

        modal.addEventListener("click", function (event) {
            if (event.target && event.target.getAttribute("data-close-letter") === "true") {
                closeLetterModal();
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && !modal.hidden) {
                closeLetterModal();
            }
        });
    }

    function initNavigationAndHeader() {
        const header = document.getElementById("site-header");
        const toggleBtn = document.getElementById("mobile-menu-toggle");
        const drawer = document.getElementById("mobile-nav-drawer");
        const mobileLinks = document.querySelectorAll(".mobile-nav-link");
        const desktopLinks = document.querySelectorAll(".nav-link");
        const sections = document.querySelectorAll("main section[id]");

        function setDrawerOpen(isOpen) {
            if (!toggleBtn || !drawer) {
                return;
            }
            toggleBtn.setAttribute("aria-expanded", String(isOpen));
            drawer.hidden = !isOpen;
        }

        if (toggleBtn && drawer) {
            toggleBtn.addEventListener("click", function () {
                const isOpen = toggleBtn.getAttribute("aria-expanded") === "true";
                setDrawerOpen(!isOpen);
            });

            mobileLinks.forEach(function (link) {
                link.addEventListener("click", function () {
                    setDrawerOpen(false);
                });
            });

            document.addEventListener("keydown", function (event) {
                if (event.key === "Escape" && !drawer.hidden) {
                    setDrawerOpen(false);
                    toggleBtn.focus();
                }
            });

            document.addEventListener("click", function (event) {
                if (!drawer.hidden && header && !header.contains(event.target)) {
                    setDrawerOpen(false);
                }
            });
        }

        function updateScrollState() {
            if (header) {
                header.classList.toggle("is-scrolled", window.scrollY > 24);
            }

            const scrollPos = window.scrollY + 140;
            let activeId = "";
            sections.forEach(function (section) {
                if (section.offsetTop <= scrollPos) {
                    activeId = section.id;
                }
            });

            desktopLinks.forEach(function (link) {
                const href = link.getAttribute("href");
                link.classList.toggle("is-active", href === "#" + activeId);
            });
        }

        window.addEventListener("scroll", updateScrollState, { passive: true });
        updateScrollState();
    }

    function initFloatingHearts() {
        const container = document.getElementById("floating-hearts");
        if (!container) {
            return;
        }

        const prefersReducedMotion = window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReducedMotion) {
            return;
        }

        const heartCount = 10;
        for (let i = 0; i < heartCount; i += 1) {
            const heart = document.createElement("span");
            heart.className = "floating-heart";
            heart.innerHTML = "&#10084;";

            const leftPercent = 6 + ((i * 9.3) % 88);
            const sizePx = 10 + (i % 4) * 3;
            const durationSec = 14 + (i % 5) * 3;
            const delaySec = -(i * 2.1);

            heart.style.left = leftPercent + "%";
            heart.style.fontSize = sizePx + "px";
            heart.style.setProperty("--float-duration", durationSec + "s");
            heart.style.setProperty("--float-delay", delaySec + "s");

            container.appendChild(heart);
        }
    }

    document.addEventListener("DOMContentLoaded", function () {
        hydrateConfigContent();
        initOpeningExperience();
        renderTimeline();
        renderFutureDreams();
        initLoveLetterModal();
        initNavigationAndHeader();
        initFloatingHearts();

        if (window.OurUniverseCounter) {
            window.OurUniverseCounter.init();
        }
        if (window.OurUniverseGallery) {
            window.OurUniverseGallery.init();
        }
        if (window.OurUniverseMusic) {
            window.OurUniverseMusic.init();
        }

        observeElements(document.querySelectorAll(".reveal"));
    });
})();
