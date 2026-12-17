/**
 * ============================================================================
 * OUR LITTLE UNIVERSE — Memories Gallery & Lightbox Module
 * ============================================================================
 */

(function () {
    "use strict";

    let activeFilter = "all";
    let filteredItems = [];
    let currentIndex = 0;
    let lastFocusedElement = null;

    function createPlaceholderFallback(labelText) {
        const fallback = document.createElement("div");
        fallback.className = "image-placeholder-fallback";
        fallback.hidden = true;

        const icon = document.createElement("span");
        icon.className = "placeholder-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.innerHTML = "&#10084;";

        const text = document.createElement("p");
        text.className = "placeholder-text";
        text.textContent = labelText || "A cherished memory";

        fallback.appendChild(icon);
        fallback.appendChild(text);
        return fallback;
    }

    function attachImageFallback(imgEl, fallbackEl) {
        if (!imgEl || !fallbackEl) {
            return;
        }

        imgEl.addEventListener("error", function () {
            imgEl.hidden = true;
            fallbackEl.hidden = false;
        });

        imgEl.addEventListener("load", function () {
            imgEl.hidden = false;
            fallbackEl.hidden = true;
        });
    }

    function getFilteredData(filterKey) {
        if (typeof GALLERY_DATA === "undefined" || !Array.isArray(GALLERY_DATA)) {
            return [];
        }
        if (filterKey === "all") {
            return GALLERY_DATA.slice();
        }
        return GALLERY_DATA.filter(function (item) {
            return item.category === filterKey;
        });
    }

    function renderGalleryGrid(gridEl) {
        filteredItems = getFilteredData(activeFilter);
        gridEl.innerHTML = "";

        if (filteredItems.length === 0) {
            const emptyState = document.createElement("p");
            emptyState.className = "gallery-empty-state";
            emptyState.textContent = "No memories in this category yet—more moments are on their way.";
            gridEl.appendChild(emptyState);
            return;
        }

        filteredItems.forEach(function (item, index) {
            const card = document.createElement("article");
            const layoutClass = item.layout ? "layout-" + item.layout : "layout-portrait";
            card.className = "gallery-card reveal " + layoutClass;
            card.setAttribute("tabindex", "0");
            card.setAttribute("role", "button");
            card.setAttribute("aria-label", "View memory: " + (item.caption || "Photo"));

            const thumb = document.createElement("div");
            thumb.className = "gallery-thumb";

            const fallback = createPlaceholderFallback(item.caption);

            if (item.src) {
                const img = document.createElement("img");
                img.src = item.src;
                img.alt = item.alt || item.caption || "Couple memory";
                img.loading = "lazy";
                attachImageFallback(img, fallback);
                thumb.appendChild(img);
            } else {
                fallback.hidden = false;
            }

            thumb.appendChild(fallback);

            const overlayHint = document.createElement("div");
            overlayHint.className = "gallery-overlay-hint";
            overlayHint.innerHTML = '<span class="gallery-zoom-tag">View Moment</span>';
            thumb.appendChild(overlayHint);

            const captionBox = document.createElement("div");
            captionBox.className = "gallery-caption-box";

            const categoryEl = document.createElement("p");
            categoryEl.className = "gallery-category-label";
            categoryEl.textContent = item.categoryLabel || "Memory";

            const captionEl = document.createElement("h3");
            captionEl.className = "gallery-caption-text";
            captionEl.textContent = item.caption || "";

            captionBox.appendChild(categoryEl);
            captionBox.appendChild(captionEl);

            card.appendChild(thumb);
            card.appendChild(captionBox);

            card.addEventListener("click", function () {
                openLightbox(index, card);
            });

            card.addEventListener("keydown", function (event) {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openLightbox(index, card);
                }
            });

            gridEl.appendChild(card);
        });

        if (window.OurUniverseReveal && typeof window.OurUniverseReveal.observe === "function") {
            window.OurUniverseReveal.observe(gridEl.querySelectorAll(".reveal"));
        }
    }

    function updateLightboxContent() {
        const item = filteredItems[currentIndex];
        if (!item) {
            return;
        }

        const imgEl = document.getElementById("lightbox-img");
        const placeholderEl = document.getElementById("lightbox-placeholder");
        const categoryEl = document.getElementById("lightbox-category");
        const captionEl = document.getElementById("lightbox-caption");
        const dateEl = document.getElementById("lightbox-date");
        const counterEl = document.getElementById("lightbox-counter");
        const prevBtn = document.getElementById("lightbox-prev");
        const nextBtn = document.getElementById("lightbox-next");

        if (categoryEl) {
            categoryEl.textContent = item.categoryLabel || "Memory";
        }
        if (captionEl) {
            captionEl.textContent = item.caption || "";
        }
        if (dateEl) {
            dateEl.textContent = item.date || "";
        }
        if (counterEl) {
            counterEl.textContent = (currentIndex + 1) + " / " + filteredItems.length;
        }

        const hasMultiple = filteredItems.length > 1;
        if (prevBtn) prevBtn.disabled = !hasMultiple;
        if (nextBtn) nextBtn.disabled = !hasMultiple;

        if (imgEl && placeholderEl) {
            if (item.src) {
                imgEl.hidden = false;
                placeholderEl.hidden = true;
                imgEl.alt = item.alt || item.caption || "Memory photograph";
                imgEl.src = item.src;
            } else {
                imgEl.hidden = true;
                imgEl.removeAttribute("src");
                placeholderEl.hidden = false;
            }
        }
    }

    function openLightbox(index, triggerEl) {
        const modal = document.getElementById("lightbox-modal");
        const closeBtn = document.getElementById("lightbox-close");
        if (!modal || filteredItems.length === 0) {
            return;
        }

        currentIndex = index;
        lastFocusedElement = triggerEl || document.activeElement;
        updateLightboxContent();

        modal.hidden = false;
        document.body.classList.add("modal-open");

        window.requestAnimationFrame(function () {
            modal.classList.add("is-open");
            if (closeBtn) {
                closeBtn.focus();
            }
        });
    }

    function closeLightbox() {
        const modal = document.getElementById("lightbox-modal");
        if (!modal || modal.hidden) {
            return;
        }

        modal.classList.remove("is-open");
        document.body.classList.remove("modal-open");

        window.setTimeout(function () {
            modal.hidden = true;
            if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
                lastFocusedElement.focus();
            }
        }, 280);
    }

    function stepLightbox(direction) {
        if (filteredItems.length <= 1) {
            return;
        }
        currentIndex = (currentIndex + direction + filteredItems.length) % filteredItems.length;
        updateLightboxContent();
    }

    function initGallery() {
        const gridEl = document.getElementById("gallery-grid");
        const filterButtons = document.querySelectorAll(".filter-btn");
        const modal = document.getElementById("lightbox-modal");
        const closeBtn = document.getElementById("lightbox-close");
        const prevBtn = document.getElementById("lightbox-prev");
        const nextBtn = document.getElementById("lightbox-next");
        const lightboxImg = document.getElementById("lightbox-img");
        const lightboxPlaceholder = document.getElementById("lightbox-placeholder");

        if (!gridEl) {
            return;
        }

        attachImageFallback(lightboxImg, lightboxPlaceholder);
        renderGalleryGrid(gridEl);

        filterButtons.forEach(function (btn) {
            btn.addEventListener("click", function () {
                const nextFilter = btn.getAttribute("data-filter") || "all";
                if (nextFilter === activeFilter) {
                    return;
                }

                activeFilter = nextFilter;
                filterButtons.forEach(function (otherBtn) {
                    const isSelected = otherBtn === btn;
                    otherBtn.classList.toggle("is-active", isSelected);
                    otherBtn.setAttribute("aria-pressed", String(isSelected));
                });

                renderGalleryGrid(gridEl);
            });
        });

        if (closeBtn) {
            closeBtn.addEventListener("click", closeLightbox);
        }
        if (prevBtn) {
            prevBtn.addEventListener("click", function () {
                stepLightbox(-1);
            });
        }
        if (nextBtn) {
            nextBtn.addEventListener("click", function () {
                stepLightbox(1);
            });
        }

        if (modal) {
            modal.addEventListener("click", function (event) {
                if (event.target && event.target.getAttribute("data-close-lightbox") === "true") {
                    closeLightbox();
                }
            });
        }

        document.addEventListener("keydown", function (event) {
            if (!modal || modal.hidden) {
                return;
            }
            if (event.key === "Escape") {
                closeLightbox();
            } else if (event.key === "ArrowLeft") {
                stepLightbox(-1);
            } else if (event.key === "ArrowRight") {
                stepLightbox(1);
            }
        });
    }

    window.OurUniverseGallery = {
        init: initGallery,
        attachImageFallback: attachImageFallback,
        createPlaceholderFallback: createPlaceholderFallback
    };
})();
