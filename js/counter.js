/**
 * ============================================================================
 * OUR LITTLE UNIVERSE — Real-Time Love Counter Module
 * ============================================================================
 * Calculates elapsed days, hours, minutes, and seconds from CONFIG.anniversaryDate.
 * Never produces negative numbers if the configured date is in the future.
 */

(function () {
    "use strict";

    function padZero(value) {
        return String(value).padStart(2, "0");
    }

    function formatReadableDate(dateObj) {
        try {
            return dateObj.toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric"
            });
        } catch (err) {
            return "";
        }
    }

    function initLoveCounter() {
        if (typeof CONFIG === "undefined") {
            return;
        }

        const daysEl = document.getElementById("counter-days");
        const hoursEl = document.getElementById("counter-hours");
        const minutesEl = document.getElementById("counter-minutes");
        const secondsEl = document.getElementById("counter-seconds");
        const dateLabelEl = document.getElementById("counter-date-label");
        const statusNoteEl = document.getElementById("counter-status-note");

        if (!daysEl || !hoursEl || !minutesEl || !secondsEl) {
            return;
        }

        const startDate = new Date(CONFIG.anniversaryDate);
        if (Number.isNaN(startDate.getTime())) {
            daysEl.textContent = "0";
            hoursEl.textContent = "00";
            minutesEl.textContent = "00";
            secondsEl.textContent = "00";
            if (statusNoteEl) {
                statusNoteEl.textContent = "Please set a valid anniversaryDate in js/config.js.";
                statusNoteEl.hidden = false;
            }
            return;
        }

        const formattedDate = formatReadableDate(startDate);
        if (dateLabelEl) {
            dateLabelEl.textContent = CONFIG.anniversaryLabel || ("Together since " + formattedDate);
        }

        function updateCounter() {
            const now = new Date();
            const diffMs = now.getTime() - startDate.getTime();

            // Guard against negative counts if the target date has not arrived yet
            if (diffMs < 0) {
                daysEl.textContent = "0";
                hoursEl.textContent = "00";
                minutesEl.textContent = "00";
                secondsEl.textContent = "00";

                if (statusNoteEl) {
                    statusNoteEl.textContent = "Counting the quiet moments until " + formattedDate + " arrives.";
                    statusNoteEl.hidden = false;
                }
                return;
            }

            if (statusNoteEl) {
                statusNoteEl.hidden = true;
            }

            const totalSeconds = Math.floor(diffMs / 1000);
            const days = Math.floor(totalSeconds / 86400);
            const hours = Math.floor((totalSeconds % 86400) / 3600);
            const minutes = Math.floor((totalSeconds % 3600) / 60);
            const seconds = totalSeconds % 60;

            daysEl.textContent = days.toLocaleString("en-US");
            hoursEl.textContent = padZero(hours);
            minutesEl.textContent = padZero(minutes);
            secondsEl.textContent = padZero(seconds);
        }

        updateCounter();
        window.setInterval(updateCounter, 1000);
    }

    window.OurUniverseCounter = {
        init: initLoveCounter
    };
})();
