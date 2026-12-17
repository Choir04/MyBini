/**
 * ============================================================================
 * OUR LITTLE UNIVERSE — Music Player Module
 * ============================================================================
 * Provides play/pause, seekable progress bar, volume/mute control,
 * visual equalizer state, and graceful missing-file notification.
 * Strictly respects browser autoplay rules (user interaction required).
 */

(function () {
    "use strict";

    function formatAudioTime(seconds) {
        if (!Number.isFinite(seconds) || seconds < 0) {
            return "0:00";
        }
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return mins + ":" + String(secs).padStart(2, "0");
    }

    function initMusicPlayer() {
        const card = document.getElementById("music-player-card");
        const audio = document.getElementById("bg-audio");
        const playBtn = document.getElementById("music-play-btn");
        const playLabel = document.getElementById("music-play-label");
        const iconPlay = playBtn ? playBtn.querySelector(".icon-play") : null;
        const iconPause = playBtn ? playBtn.querySelector(".icon-pause") : null;
        const progressInput = document.getElementById("music-progress");
        const currentTimeEl = document.getElementById("music-current-time");
        const durationEl = document.getElementById("music-duration");
        const volumeInput = document.getElementById("music-volume");
        const muteBtn = document.getElementById("music-mute-btn");
        const volumeIcon = document.getElementById("volume-icon");
        const titleEl = document.getElementById("music-title");
        const artistEl = document.getElementById("music-artist");
        const noticeEl = document.getElementById("music-notice");

        if (!card || !audio || !playBtn || !progressInput) {
            return;
        }

        const musicConfig = (typeof CONFIG !== "undefined" && CONFIG.music) ? CONFIG.music : {};
        if (titleEl) {
            titleEl.textContent = musicConfig.title || "Our Favorite Song";
        }
        if (artistEl) {
            artistEl.textContent = musicConfig.artist || "A Quiet Melody For Two";
        }

        const audioFile = musicConfig.file || "assets/music/our-song.mp3";
        let audioFailed = false;
        let isSeeking = false;
        let savedVolume = 0.7;

        audio.volume = savedVolume;
        audio.src = audioFile;

        function showNotice(message) {
            if (!noticeEl) {
                return;
            }
            noticeEl.textContent = message;
            noticeEl.hidden = false;
        }

        function clearNotice() {
            if (!noticeEl) {
                return;
            }
            noticeEl.hidden = true;
            noticeEl.textContent = "";
        }

        function setPlayingUI(isPlaying) {
            card.classList.toggle("is-playing", isPlaying);
            playBtn.setAttribute("aria-pressed", String(isPlaying));
            playBtn.setAttribute("aria-label", isPlaying ? "Pause music" : "Play music");

            if (playLabel) {
                playLabel.textContent = isPlaying ? "Pause Song" : "Play Song";
            }
            if (iconPlay) {
                iconPlay.hidden = isPlaying;
            }
            if (iconPause) {
                iconPause.hidden = !isPlaying;
            }
        }

        function updateVolumeUI() {
            const muted = audio.muted || audio.volume === 0;
            if (muteBtn) {
                muteBtn.setAttribute("aria-pressed", String(muted));
            }
            if (volumeIcon) {
                volumeIcon.innerHTML = muted ? "&#128263;" : "&#128266;";
            }
        }

        audio.addEventListener("loadedmetadata", function () {
            audioFailed = false;
            clearNotice();
            if (durationEl) {
                durationEl.textContent = formatAudioTime(audio.duration);
            }
        });

        audio.addEventListener("timeupdate", function () {
            if (isSeeking || !Number.isFinite(audio.duration) || audio.duration <= 0) {
                return;
            }
            const pct = (audio.currentTime / audio.duration) * 100;
            progressInput.value = String(pct);
            if (currentTimeEl) {
                currentTimeEl.textContent = formatAudioTime(audio.currentTime);
            }
        });

        audio.addEventListener("ended", function () {
            setPlayingUI(false);
            progressInput.value = "0";
            if (currentTimeEl) {
                currentTimeEl.textContent = "0:00";
            }
        });

        audio.addEventListener("error", function () {
            audioFailed = true;
            setPlayingUI(false);
            showNotice(
                "Our song file (" + audioFile + ") couldn't be loaded yet. " +
                "Add your MP3 file to assets/music/our-song.mp3 or update CONFIG.music.file in js/config.js."
            );
        });

        playBtn.addEventListener("click", function () {
            if (audioFailed) {
                showNotice(
                    "Audio file not found at " + audioFile + ". " +
                    "Place your favorite song there to hear it here."
                );
                return;
            }

            if (audio.paused) {
                const playPromise = audio.play();
                if (playPromise && typeof playPromise.then === "function") {
                    playPromise
                        .then(function () {
                            clearNotice();
                            setPlayingUI(true);
                        })
                        .catch(function () {
                            setPlayingUI(false);
                            showNotice(
                                "Playback couldn't start. Please verify that " + audioFile + " is a valid audio file."
                            );
                        });
                } else {
                    setPlayingUI(true);
                }
            } else {
                audio.pause();
                setPlayingUI(false);
            }
        });

        progressInput.addEventListener("input", function () {
            isSeeking = true;
            if (Number.isFinite(audio.duration) && audio.duration > 0) {
                const targetTime = (Number(progressInput.value) / 100) * audio.duration;
                if (currentTimeEl) {
                    currentTimeEl.textContent = formatAudioTime(targetTime);
                }
            }
        });

        progressInput.addEventListener("change", function () {
            if (Number.isFinite(audio.duration) && audio.duration > 0) {
                audio.currentTime = (Number(progressInput.value) / 100) * audio.duration;
            }
            isSeeking = false;
        });

        if (volumeInput) {
            volumeInput.addEventListener("input", function () {
                const vol = Number(volumeInput.value);
                audio.volume = vol;
                audio.muted = vol === 0;
                if (vol > 0) {
                    savedVolume = vol;
                }
                updateVolumeUI();
            });
        }

        if (muteBtn) {
            muteBtn.addEventListener("click", function () {
                if (audio.muted || audio.volume === 0) {
                    audio.muted = false;
                    audio.volume = savedVolume > 0 ? savedVolume : 0.7;
                    if (volumeInput) {
                        volumeInput.value = String(audio.volume);
                    }
                } else {
                    savedVolume = audio.volume;
                    audio.muted = true;
                    if (volumeInput) {
                        volumeInput.value = "0";
                    }
                }
                updateVolumeUI();
            });
        }

        updateVolumeUI();
    }

    window.OurUniverseMusic = {
        init: initMusicPlayer
    };
})();
