(() => {
  const musicKey = "galleryMusicEnabled";
  const volumeKey = "galleryMusicVolume";

  document.body.insertAdjacentHTML("beforeend", `
    <div class="audio-controls">
      <div class="audio-volume-menu">
        <button id="volume-toggle" class="audio-icon-button" type="button" aria-label="Open volume controls" aria-expanded="false" aria-controls="audio-volume-panel" title="Volume controls">
          <svg viewBox="0 0 36 24" aria-hidden="true">
            <g id="speaker-glyph">
              <path id="music-speaker" d="M4 10v4h4l5 4V6l-5 4H4z"></path>
              <path id="music-muted" d="M4.6 7h3.8l6.5-5.2c.8-.6 1.9 0 1.9 1.1v18.2c0 1.1-1.1 1.7-1.9 1.1L8.4 17H4.6A1.6 1.6 0 0 1 3 15.4V8.6A1.6 1.6 0 0 1 4.6 7zm17.3-1.7a1.8 1.8 0 0 1 2.5 0l3.4 3.4 3.4-3.4a1.8 1.8 0 1 1 2.5 2.5l-3.4 3.4 3.4 3.4a1.8 1.8 0 0 1-2.5 2.5l-3.4-3.4-3.4 3.4a1.8 1.8 0 0 1-2.5-2.5l3.4-3.4-3.4-3.4a1.8 1.8 0 0 1 0-2.5z" fill="currentColor" stroke="none" hidden></path>
              <path class="music-wave" d="M17 9a5 5 0 0 1 0 6"></path>
              <path class="music-wave" d="M19.5 6.5a9 9 0 0 1 0 11"></path>
              <path class="music-wave" d="M22 4a12 12 0 0 1 0 16" hidden></path>
              <path class="music-wave" d="M24.5 2a15 15 0 0 1 0 20" hidden></path>
            </g>
          </svg>
        </button>
        <section id="audio-volume-panel" class="audio-volume-panel" aria-label="Background music controls" hidden>
          <div class="audio-volume-heading">
            <strong>Background music</strong>
          </div>
          <label class="audio-volume-label" for="music-volume">
            <span>Volume</span>
            <output id="music-volume-value" for="music-volume">40%</output>
          </label>
          <input id="music-volume" type="range" min="0" max="100" value="50" aria-label="Background music volume">
          <p id="music-status" class="audio-status" role="status" aria-live="polite">Background music is off.</p>
        </section>
      </div>
      <button id="settings-toggle" class="audio-icon-button" type="button" aria-label="Open audio settings" aria-expanded="false" aria-controls="audio-settings" title="Audio settings">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"></path>
          <path transform="translate(-2.5 -2.15)" d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.6.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.6-.9l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.9l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.6-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.6.9l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1 0 1.8z"></path>
        </svg>
      </button>
      <section id="audio-settings" class="audio-settings" aria-label="Settings menu" hidden>
        <h2 class="settings-menu-heading">Settings</h2>
        <ul class="settings-menu-list">
          <li class="settings-menu-item">
            <svg class="settings-menu-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"></circle><path d="M5 20a7 7 0 0 1 14 0"></path></svg>
            <span>Account</span>
          </li>
          <li class="settings-menu-item">
            <svg class="settings-menu-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"></circle><circle cx="17" cy="9" r="2.5"></circle><path d="M3 19a6 6 0 0 1 12 0m0-4a5 5 0 0 1 6 4"></path></svg>
            <span>Followers</span>
          </li>
          <li class="settings-menu-item">
            <svg class="settings-menu-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v12H9l-5 3z"></path></svg>
            <span>Messages</span>
          </li>
          <li class="settings-menu-item">
            <svg class="settings-menu-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v12h-9l-5 3v-3H4z"></path><path d="M8 11h.01M12 11h.01M16 11h.01"></path></svg>
            <span>Comments</span>
          </li>
          <li class="settings-menu-item">
            <svg class="settings-menu-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.8c0 5.2-8.8 10-8.8 10s-8.8-4.8-8.8-10a4.5 4.5 0 0 1 8.8-1.3 4.5 4.5 0 0 1 8.8 1.3z"></path></svg>
            <span>Likes</span>
          </li>
          <li class="settings-menu-item">
            <svg class="settings-menu-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2"></rect><path d="M8 21h8m-4-4v4"></path></svg>
            <span>Display</span>
          </li>
          <li class="settings-menu-item">
            <svg class="settings-menu-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13v-2a8 8 0 0 1 16 0v2"></path><rect x="3" y="12" width="4" height="7" rx="2"></rect><rect x="17" y="12" width="4" height="7" rx="2"></rect><path d="M17 19a5 5 0 0 1-5 3h-2"></path></svg>
            <span>Support</span>
          </li>
        </ul>
      </section>
    </div>
  `);

  const volumeToggle = document.getElementById("volume-toggle");
  const audioVolumePanel = document.getElementById("audio-volume-panel");
  const speakerGlyph = document.getElementById("speaker-glyph");
  const musicSpeaker = document.getElementById("music-speaker");
  const musicWaves = Array.from(document.querySelectorAll(".music-wave"));
  const musicMuted = document.getElementById("music-muted");
  const settingsToggle = document.getElementById("settings-toggle");
  const audioSettings = document.getElementById("audio-settings");
  const musicVolume = document.getElementById("music-volume");
  const musicVolumeValue = document.getElementById("music-volume-value");
  const musicStatus = document.getElementById("music-status");
  const musicBars = [
    { bass: 38, fifth: 45, third: 42, chord: [62, 66, 69, 74], melody: [78, 81, 86, 83, 81, 78] },
    { bass: 35, fifth: 42, third: 38, chord: [59, 62, 66, 71], melody: [78, 83, 86, 83, 81, 78] },
    { bass: 31, fifth: 38, third: 35, chord: [55, 59, 62, 67], melody: [79, 83, 86, 90, 86, 83] },
    { bass: 33, fifth: 40, third: 37, chord: [57, 61, 64, 67], melody: [81, 85, 88, 85, 83, 81] }
  ];
  const beatLength = 60 / 84;
  let audioContext;
  let musicMaster;
  let musicScheduler;
  let nextBarTime = 0;
  let currentMusicBar = 0;
  let musicIsPlaying = false;
  let musicEnabled = false;

  const persistAudioSettings = () => {
    try {
      sessionStorage.setItem(musicKey, String(musicEnabled));
      sessionStorage.setItem(volumeKey, musicVolume.value);
    } catch (error) {
      console.error("Could not save audio settings for this browser session.", error);
    }
  };

  try {
    musicEnabled = sessionStorage.getItem(musicKey) === "true";
    const savedVolume = Number(sessionStorage.getItem(volumeKey));
    if (sessionStorage.getItem(volumeKey) !== null && Number.isFinite(savedVolume)) {
      musicVolume.value = String(Math.max(0, Math.min(100, savedVolume)));
    }
  } catch (error) {
    console.error("Could not load audio settings from this browser session.", error);
  }
  musicVolumeValue.textContent = `${musicVolume.value}%`;

  const updateSpeakerIcon = () => {
    const volume = Number(musicVolume.value);
    const waveCount = Math.ceil(volume / 25);
    volumeToggle.setAttribute("aria-label", `${audioVolumePanel.hidden ? "Open" : "Close"} volume controls, ${volume}% volume`);
    volumeToggle.title = volume === 0 ? "Muted; open volume controls" : `Volume ${volume}%; open controls`;
    musicWaves.forEach((wave, index) => {
      wave.hidden = index >= waveCount;
    });
    musicSpeaker.hidden = volume === 0;
    musicMuted.hidden = volume > 0;
    speakerGlyph.removeAttribute("transform");
    const bounds = speakerGlyph.getBBox();
    const shiftX = 18 - (bounds.x + bounds.width / 2);
    const shiftY = 12 - (bounds.y + bounds.height / 2);
    speakerGlyph.setAttribute("transform", `translate(${shiftX} ${shiftY})`);
  };

  const updateMusicStatus = () => {
    if (!musicIsPlaying) {
      musicStatus.textContent = "Background music is off.";
    } else if (Number(musicVolume.value) === 0) {
      musicStatus.textContent = "Background music is playing but muted.";
    } else {
      musicStatus.textContent = "Playing an original violin-and-piano waltz.";
    }
  };

  const playPianoNote = (note, startTime, duration, volume) => {
    const oscillator = audioContext.createOscillator();
    const overtone = audioContext.createOscillator();
    const overtoneGain = audioContext.createGain();
    const envelope = audioContext.createGain();
    const endTime = startTime + duration;
    const frequency = 440 * Math.pow(2, (note - 69) / 12);
    const decayEnd = Math.min(startTime + 0.24, endTime - 0.02);
    oscillator.type = "triangle";
    oscillator.frequency.value = frequency;
    overtone.type = "sine";
    overtone.frequency.value = frequency * 2;
    overtoneGain.gain.setValueAtTime(0.2, startTime);
    overtoneGain.gain.exponentialRampToValueAtTime(0.025, Math.min(startTime + 0.12, endTime - 0.01));
    envelope.gain.setValueAtTime(0.001, startTime);
    envelope.gain.linearRampToValueAtTime(volume, startTime + 0.01);
    envelope.gain.exponentialRampToValueAtTime(Math.max(volume * 0.18, 0.001), decayEnd);
    envelope.gain.exponentialRampToValueAtTime(0.001, endTime);
    oscillator.connect(envelope);
    overtone.connect(overtoneGain);
    overtoneGain.connect(envelope);
    envelope.connect(musicMaster);
    oscillator.start(startTime);
    overtone.start(startTime);
    oscillator.stop(endTime + 0.02);
    overtone.stop(endTime + 0.02);
  };

  const playViolinNote = (note, startTime, duration, volume) => {
    const oscillator = audioContext.createOscillator();
    const filter = audioContext.createBiquadFilter();
    const envelope = audioContext.createGain();
    const vibrato = audioContext.createOscillator();
    const vibratoDepth = audioContext.createGain();
    const endTime = startTime + duration;
    const attackEnd = Math.min(startTime + 0.055, endTime - 0.03);
    oscillator.type = "sawtooth";
    oscillator.frequency.value = 440 * Math.pow(2, (note - 69) / 12);
    filter.type = "lowpass";
    filter.frequency.value = 1900;
    filter.Q.value = 0.7;
    vibrato.frequency.value = 5.2;
    vibratoDepth.gain.value = 3.5;
    envelope.gain.setValueAtTime(0.001, startTime);
    envelope.gain.linearRampToValueAtTime(volume, attackEnd);
    envelope.gain.setValueAtTime(volume, Math.max(attackEnd, endTime - 0.06));
    envelope.gain.exponentialRampToValueAtTime(0.001, endTime);
    oscillator.connect(filter);
    filter.connect(envelope);
    envelope.connect(musicMaster);
    vibrato.connect(vibratoDepth);
    vibratoDepth.connect(oscillator.frequency);
    oscillator.start(startTime);
    vibrato.start(attackEnd);
    oscillator.stop(endTime + 0.02);
    vibrato.stop(endTime + 0.02);
  };

  const scheduleMusic = () => {
    const lookAhead = 0.2;
    while (nextBarTime < audioContext.currentTime + lookAhead) {
      const bar = musicBars[currentMusicBar % musicBars.length];
      const barDuration = beatLength * 3;
      bar.chord.forEach((note) => playPianoNote(note, nextBarTime, barDuration * 0.94, 0.045));
      playPianoNote(bar.bass, nextBarTime, beatLength * 0.82, 0.1);
      playPianoNote(bar.fifth, nextBarTime + beatLength, beatLength * 0.62, 0.075);
      playPianoNote(bar.third, nextBarTime + beatLength * 2, beatLength * 0.62, 0.075);
      bar.melody.forEach((note, index) => {
        playViolinNote(note, nextBarTime + index * beatLength / 2, beatLength * 0.42, 0.055);
      });
      nextBarTime += barDuration;
      currentMusicBar += 1;
    }
  };

  const startBackgroundMusic = async () => {
    const AudioContextType = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextType) throw new Error("This browser does not support background music.");
    if (!audioContext) {
      audioContext = new AudioContextType();
      musicMaster = audioContext.createGain();
      musicMaster.gain.value = 0;
      musicMaster.connect(audioContext.destination);
    }
    await audioContext.resume();
    if (audioContext.state !== "running") {
      throw new Error("The browser blocked audio playback. Open the speaker panel to try again.");
    }
    musicIsPlaying = true;
    musicEnabled = true;
    currentMusicBar = 0;
    nextBarTime = audioContext.currentTime + 0.05;
    musicMaster.gain.setTargetAtTime(Number(musicVolume.value) / 100 * 0.45, audioContext.currentTime, 0.08);
    musicScheduler = window.setInterval(scheduleMusic, 50);
    scheduleMusic();
    updateMusicStatus();
    persistAudioSettings();
  };

  const startMusicWithFeedback = async () => {
    try {
      await startBackgroundMusic();
    } catch (error) {
      musicStatus.textContent = error instanceof Error
        ? `Could not start background music: ${error.message}`
        : "Could not start background music.";
      console.error("Could not start background music.", error);
    }
  };

  updateSpeakerIcon();

  volumeToggle.addEventListener("click", () => {
    audioVolumePanel.hidden = !audioVolumePanel.hidden;
    volumeToggle.setAttribute("aria-expanded", String(!audioVolumePanel.hidden));
    updateSpeakerIcon();
    audioSettings.hidden = true;
    settingsToggle.setAttribute("aria-expanded", "false");
    if (!audioVolumePanel.hidden && !musicIsPlaying && Number(musicVolume.value) > 0) {
      musicEnabled = true;
      persistAudioSettings();
      startMusicWithFeedback();
    }
  });
  settingsToggle.addEventListener("click", () => {
    audioSettings.hidden = !audioSettings.hidden;
    settingsToggle.setAttribute("aria-expanded", String(!audioSettings.hidden));
    audioVolumePanel.hidden = true;
    volumeToggle.setAttribute("aria-expanded", "false");
    updateSpeakerIcon();
  });
  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Node)) return;
    if (!settingsToggle.contains(target) && !audioSettings.contains(target)) {
      audioSettings.hidden = true;
      settingsToggle.setAttribute("aria-expanded", "false");
    }
  });
  musicVolume.addEventListener("input", () => {
    musicVolumeValue.textContent = `${musicVolume.value}%`;
    if (audioContext && musicMaster) {
      const volume = musicIsPlaying ? Number(musicVolume.value) / 100 * 0.45 : 0;
      musicMaster.gain.setTargetAtTime(volume, audioContext.currentTime, 0.05);
    }
    updateSpeakerIcon();
    updateMusicStatus();
    if (musicEnabled && !musicIsPlaying && Number(musicVolume.value) > 0) {
      startMusicWithFeedback();
    }
    persistAudioSettings();
  });

  const startButton = document.querySelector(".start-button");
  if (startButton) {
    startButton.addEventListener("click", () => {
      musicEnabled = true;
      persistAudioSettings();
      if (!musicIsPlaying && Number(musicVolume.value) > 0) {
        startMusicWithFeedback();
      }
    });
  }

  if (musicEnabled && Number(musicVolume.value) > 0) {
    startMusicWithFeedback();
  }
})();

(() => {
const page = document.body;
    const panorama = document.querySelector(".panorama-image");
    if (!panorama) return;
    const panoramaScene = document.querySelector(".panorama-scene");
    const startButton = document.querySelector(".start-button");
    const uploadedPainting = document.getElementById("uploaded-painting");
    const paintingLabel = document.getElementById("painting-label");
    const paintingTitle = document.getElementById("painting-title");
    const uploadedFrame = { left: 1016, top: 246, right: 1123, bottom: 405 };
    const uploadedTitleX = 1069.5;
    const uploadedLabelY = 220;
    const galleryPaintings = [
      {
        image: document.getElementById("left-painting"),
        title: document.getElementById("left-painting-title"),
        label: document.getElementById("left-painting-label"),
        frame: { left: 359, top: 262, right: 540, bottom: 386 },
        titleX: 449.5,
        titleY: 397,
        labelY: 236
      },
      {
        image: document.getElementById("center-painting"),
        title: document.getElementById("center-painting-title"),
        label: document.getElementById("center-painting-label"),
        frame: { left: 704, top: 232, right: 839, bottom: 418 },
        titleX: 771.5,
        titleY: 428,
        labelY: 206
      },
      {
        image: document.getElementById("right-painting"),
        title: document.getElementById("right-painting-title"),
        label: document.getElementById("right-painting-label"),
        frame: { left: 1307, top: 261, right: 1479, bottom: 387 },
        titleX: 1393,
        titleY: 397,
        labelY: 235
      }
    ];
    const leftButton = document.getElementById("pan-left");
    const rightButton = document.getElementById("pan-right");
    let offset = 0;
    let startX;

    const positionGalleryPaintings = () => {
      if (!panorama.naturalWidth) return;
      const width = panoramaScene.clientWidth;
      const height = panoramaScene.clientHeight;
      const scale = Math.max(width / panorama.naturalWidth, height / panorama.naturalHeight);
      const renderedWidth = panorama.naturalWidth * scale;
      const renderedHeight = panorama.naturalHeight * scale;
      const imageLeft = (width - renderedWidth) * 0.5;
      const imageTop = (height - renderedHeight) * 0.35;
      const paintings = [...galleryPaintings];
      paintingLabel.style.left = `${imageLeft + uploadedTitleX * scale}px`;
      paintingLabel.style.top = `${imageTop + uploadedLabelY * scale}px`;
      paintingLabel.style.fontSize = `${12 * scale}px`;
      paintingLabel.hidden = false;

      if (!uploadedPainting.hidden) {
        paintings.push({
          image: uploadedPainting,
          title: paintingTitle,
          frame: uploadedFrame,
          titleX: uploadedTitleX,
          titleY: 416
        });
      }

      paintings.forEach(({ image, title, label, frame, titleX, titleY, labelY }) => {
        image.style.left = `${imageLeft + frame.left * scale}px`;
        image.style.top = `${imageTop + frame.top * scale}px`;
        image.style.width = `${(frame.right - frame.left) * scale}px`;
        image.style.height = `${(frame.bottom - frame.top) * scale}px`;
        if (label) {
          label.style.left = `${imageLeft + titleX * scale}px`;
          label.style.top = `${imageTop + labelY * scale}px`;
          label.style.fontSize = `${12 * scale}px`;
          label.hidden = false;
        }
        title.style.left = `${imageLeft + titleX * scale}px`;
        title.style.top = `${imageTop + titleY * scale}px`;
        title.style.width = `${240 * scale}px`;
        title.style.fontSize = `${18 * scale}px`;
        image.hidden = false;
        title.hidden = false;
      });
    };

    try {
      const savedImage = sessionStorage.getItem("submittedImage");
      const upload = savedImage ? JSON.parse(savedImage) : null;
      if (upload && typeof upload.data === "string" && upload.data.startsWith("data:image/")) {
        uploadedPainting.src = upload.data;
        uploadedPainting.alt = typeof upload.title === "string" && upload.title.trim()
          ? `Uploaded painting: ${upload.title.trim()}`
          : "Uploaded painting";
        uploadedPainting.hidden = false;
        startButton.href = "social media.html";
        if (typeof upload.title === "string" && upload.title.trim()) {
          paintingTitle.textContent = upload.title.trim();
          paintingTitle.hidden = false;
        }
      }
    } catch (error) {
      console.error("Could not load the uploaded painting from this browser session.", error);
    }

    panorama.addEventListener("load", positionGalleryPaintings);

    const movePanorama = (nextOffset) => {
      const maxOffset = Math.max(0, (panoramaScene.getBoundingClientRect().width - window.innerWidth) / 2);
      const minOffset = -maxOffset;
      offset = Math.max(minOffset, Math.min(maxOffset, nextOffset));
      panoramaScene.style.setProperty("--panorama-offset", `${offset}px`);
      leftButton.disabled = offset >= maxOffset;
      rightButton.disabled = offset <= minOffset;
      positionGalleryPaintings();
    };

    page.addEventListener("pointerdown", (event) => {
      if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
      if (event.target.closest(".panorama-controls, .audio-controls, .start-button")) return;
      startX = event.clientX;
      page.classList.add("dragging");
      page.setPointerCapture(event.pointerId);
    });

    page.addEventListener("pointermove", (event) => {
      if (startX === undefined) return;
      movePanorama(offset + event.clientX - startX);
      startX = event.clientX;
    });

    const endSwipe = () => {
      startX = undefined;
      page.classList.remove("dragging");
    };

    page.addEventListener("pointerup", endSwipe);
    page.addEventListener("pointercancel", endSwipe);
    page.addEventListener("lostpointercapture", endSwipe);

    leftButton.addEventListener("click", () => movePanorama(offset + window.innerWidth * 0.75));
    rightButton.addEventListener("click", () => movePanorama(offset - window.innerWidth * 0.75));

    window.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        if (event.target instanceof Element && event.target.closest("a, button, input, textarea, select, [contenteditable]")) return;
        event.preventDefault();
        startButton.click();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        movePanorama(offset + window.innerWidth * 0.75);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        movePanorama(offset - window.innerWidth * 0.75);
      }
    });

    window.addEventListener("resize", () => movePanorama(offset));
    movePanorama(0);
})();

(() => {
const uploadButton = document.getElementById("upload-button");
      const imageInput = document.getElementById("image-input");
      const imagePreview = document.getElementById("image-preview");
      const uploadStatus = document.getElementById("upload-status");
      const uploadForm = document.getElementById("upload-form");
      const submitButton = document.getElementById("submit-button");
      const imageTitle = document.getElementById("image-title");
      const titleEnterButton = document.getElementById("title-enter-button");
      const titleStatus = document.getElementById("title-status");
      if (!uploadButton) return;
      let previewUrl = "";
      let selectedFile = null;

      uploadButton.addEventListener("click", () => imageInput.click());

      titleEnterButton.addEventListener("click", () => {
        const title = imageTitle.value.trim();
        if (!title) {
          titleStatus.textContent = "Enter a title first.";
          imageTitle.focus();
          return;
        }

        try {
          sessionStorage.setItem("submittedTitle", title);
          titleStatus.textContent = "Title saved. You can now choose an image.";
        } catch (error) {
          titleStatus.textContent = "Could not save the title in this browser session.";
        }
      });

      imageTitle.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          if (selectedFile && !submitButton.disabled) {
            uploadForm.requestSubmit();
            return;
          }
          titleEnterButton.click();
        }
      });

      uploadForm.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" || !selectedFile || submitButton.disabled || event.target === imageTitle) return;
        event.preventDefault();
        uploadForm.requestSubmit();
      });

      imageInput.addEventListener("change", () => {
        const file = imageInput.files && imageInput.files[0];
        imageInput.value = "";
        if (!file) return;

        if (file.type && !file.type.startsWith("image/")) {
          uploadStatus.textContent = "Please choose an image file.";
          selectedFile = null;
          submitButton.disabled = true;
          imagePreview.hidden = true;
          imagePreview.removeAttribute("src");
          if (previewUrl) URL.revokeObjectURL(previewUrl);
          previewUrl = "";
          return;
        }

        selectedFile = file;
        submitButton.disabled = true;
        if (previewUrl) URL.revokeObjectURL(previewUrl);
        previewUrl = URL.createObjectURL(file);
        imagePreview.hidden = true;
        imagePreview.alt = `Preview of ${file.name}`;
        imagePreview.onload = () => {
          imagePreview.hidden = false;
          submitButton.disabled = false;
          uploadStatus.textContent = `Displaying ${file.name}`;
        };
        imagePreview.onerror = () => {
          imagePreview.hidden = true;
          selectedFile = null;
          submitButton.disabled = true;
          imagePreview.removeAttribute("src");
          URL.revokeObjectURL(previewUrl);
          previewUrl = "";
          uploadStatus.textContent = "The selected file could not be displayed as an image.";
        };
        imagePreview.src = previewUrl;
      });

      uploadForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!selectedFile) {
          uploadStatus.textContent = "Choose an image before submitting.";
          return;
        }

        const fileToShare = selectedFile;
        const reader = new FileReader();
        submitButton.disabled = true;
        uploadStatus.textContent = "Preparing your image...";

        reader.addEventListener("load", () => {
          if (typeof reader.result !== "string") {
            uploadStatus.textContent = "Could not read the selected image.";
            submitButton.disabled = false;
            return;
          }

          try {
            const title = imageTitle.value.trim() || sessionStorage.getItem("submittedTitle") || "";
            sessionStorage.setItem(
              "submittedImage",
              JSON.stringify({
                name: fileToShare.name,
                data: reader.result,
                title
              })
            );
            sessionStorage.removeItem("submittedTitle");
          } catch (error) {
            uploadStatus.textContent = error && error.name === "QuotaExceededError"
              ? "This image is too large to submit. Try a smaller image."
              : "Could not save the image for the next page.";
            submitButton.disabled = false;
            return;
          }

          window.location.href = "sharing area.html";
        });

        reader.addEventListener("error", () => {
          uploadStatus.textContent = "Could not read the selected image.";
          submitButton.disabled = false;
        });

        reader.readAsDataURL(fileToShare);
      });
})();

(() => {
const sharingStatus = document.getElementById("sharing-status");
      const sharedImage = document.getElementById("shared-image");
      const postCaption = document.getElementById("post-caption");
      const postStats = document.getElementById("post-stats");
      const postActions = document.getElementById("post-actions");
      const postLink = document.querySelector(".post-link");
      if (!sharingStatus) return;
      const reactionOptions = [
        { type: "like", label: "Like", emoji: "👍" },
        { type: "love", label: "Love", emoji: "❤️" },
        { type: "haha", label: "Haha", emoji: "😂" },
        { type: "sad", label: "Sad", emoji: "😢" },
        { type: "angry", label: "Angry", emoji: "😡" },
        { type: "wow", label: "Wow", emoji: "😮" }
      ];
      let upload;
      let imageInserted = false;

      const setReactionCount = (button, count) => {
        button.dataset.count = String(count);
        button.querySelector(".reaction-count").textContent = String(count);
        button.setAttribute("aria-label", `${button.dataset.label} reaction, ${count}`);
      };

      const createCommentEntry = (authorName, text) => {
        const comment = document.createElement("div");
        comment.className = "comment-entry";
        const author = document.createElement("strong");
        author.className = "comment-author";
        author.textContent = authorName;
        const content = document.createElement("p");
        content.className = "comment-text";
        content.textContent = text;
        const reactions = document.createElement("div");
        reactions.className = "comment-reactions";
        reactions.setAttribute("role", "group");
        reactions.setAttribute("aria-label", `Reactions to ${authorName}'s comment`);

        reactionOptions.forEach((option) => {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "comment-reaction";
          button.dataset.reaction = option.type;
          button.dataset.label = option.label;
          button.dataset.count = "0";
          button.title = option.label;
          button.setAttribute("aria-label", `${option.label} reaction, 0`);
          button.setAttribute("aria-pressed", "false");
          const emoji = document.createElement("span");
          emoji.textContent = option.emoji;
          emoji.setAttribute("aria-hidden", "true");
          const count = document.createElement("span");
          count.className = "reaction-count";
          count.textContent = "0";
          button.append(emoji, count);
          button.addEventListener("click", () => {
            const currentReaction = comment.dataset.myReaction;
            if (currentReaction === option.type) {
              setReactionCount(button, Number(button.dataset.count) - 1);
              button.setAttribute("aria-pressed", "false");
              delete comment.dataset.myReaction;
              return;
            }
            if (currentReaction) {
              const previousButton = reactions.querySelector(`[data-reaction="${currentReaction}"]`);
              setReactionCount(previousButton, Number(previousButton.dataset.count) - 1);
              previousButton.setAttribute("aria-pressed", "false");
            }
            setReactionCount(button, Number(button.dataset.count) + 1);
            button.setAttribute("aria-pressed", "true");
            comment.dataset.myReaction = option.type;
          });
          reactions.append(button);
        });

        comment.append(author, content, reactions);
        return comment;
      };

      try {
        const savedImage = sessionStorage.getItem("submittedImage");
        upload = savedImage ? JSON.parse(savedImage) : null;
      } catch (error) {
        sharingStatus.textContent = "Could not load the submitted image from this browser session.";
      }

      if (upload && typeof upload.name === "string" && typeof upload.data === "string" && upload.data.startsWith("data:image/")) {
        sharedImage.addEventListener("load", () => {
          imageInserted = true;
        }, { once: true });
        sharedImage.src = upload.data;
        sharedImage.alt = "Shared image";
        sharedImage.hidden = false;
        sharingStatus.hidden = true;
        postCaption.textContent = typeof upload.title === "string" && upload.title.trim()
          ? upload.title.trim()
          : "A moment from my day";
        postCaption.hidden = false;
        postStats.hidden = false;
        postActions.hidden = false;
      } else if (!sharingStatus.textContent || sharingStatus.textContent === "Loading your image...") {
        sharingStatus.textContent = "No image has been submitted yet. Upload one to create a post.";
      }

      document.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" || !imageInserted || !(event.target instanceof Element)) return;
        if (event.target.closest("a, button, input, textarea, select, [contenteditable]")) return;
        event.preventDefault();
        postLink.click();
      });

      document.querySelectorAll(".post").forEach((post) => {
        post.append(document.getElementById("post-panels-template").content.cloneNode(true));

        const commentForm = post.querySelector(".comment-form");
        const commentInput = post.querySelector(".comment-input");
        const commentList = post.querySelector(".comment-list");
        const commentFeedback = commentForm.nextElementSibling;
        commentForm.addEventListener("submit", (event) => {
          event.preventDefault();
          const text = commentInput.value.trim();
          if (!text) {
            commentFeedback.textContent = "Write a comment before adding it.";
            commentInput.focus();
            return;
          }

          commentList.append(createCommentEntry("You", text));
          commentInput.value = "";
          commentFeedback.textContent = "";

          const countElement = post.querySelector(".comment-count");
          const nextCount = Number(countElement.dataset.count) + 1;
          countElement.dataset.count = String(nextCount);
          countElement.textContent = `${nextCount} ${nextCount === 1 ? "comment" : "comments"}`;
        });

        const shareUrl = post.querySelector(".share-url");
        const shareFeedback = shareUrl.closest(".share-panel").querySelector(".panel-feedback");
        shareUrl.value = `${window.location.href.split("#")[0]}#${post.id}`;
        post.querySelector(".copy-link").addEventListener("click", async () => {
          try {
            if (!navigator.clipboard || !navigator.clipboard.writeText) {
              throw new Error("Clipboard access is unavailable.");
            }
            await navigator.clipboard.writeText(shareUrl.value);
            shareFeedback.textContent = "Local link copied.";
          } catch (error) {
            shareUrl.focus();
            shareUrl.select();
            shareFeedback.textContent = "Clipboard unavailable. Select and copy the local link above.";
          }
        });
      });
})();

(() => {
const feedStatus = document.getElementById("feed-status");
      const yourPost = document.getElementById("your-post");
      const yourImage = document.getElementById("your-image");
      const yourCaption = document.getElementById("your-caption");
      if (!feedStatus) return;
      const reactionOptions = [
        { type: "like", label: "Like", emoji: "👍" },
        { type: "love", label: "Love", emoji: "❤️" },
        { type: "haha", label: "Haha", emoji: "😂" },
        { type: "sad", label: "Sad", emoji: "😢" },
        { type: "angry", label: "Angry", emoji: "😡" },
        { type: "wow", label: "Wow", emoji: "😮" }
      ];
      let upload;

      const setReactionCount = (button, count) => {
        button.dataset.count = String(count);
        button.querySelector(".reaction-count").textContent = String(count);
        button.setAttribute("aria-label", `${button.dataset.label} reaction, ${count}`);
      };

      const createCommentEntry = (authorName, text) => {
        const comment = document.createElement("div");
        comment.className = "comment-entry";
        const author = document.createElement("strong");
        author.className = "comment-author";
        author.textContent = authorName;
        const content = document.createElement("p");
        content.className = "comment-text";
        content.textContent = text;
        const reactions = document.createElement("div");
        reactions.className = "comment-reactions";
        reactions.setAttribute("role", "group");
        reactions.setAttribute("aria-label", `Reactions to ${authorName}'s comment`);

        reactionOptions.forEach((option) => {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "comment-reaction";
          button.dataset.reaction = option.type;
          button.dataset.label = option.label;
          button.dataset.count = "0";
          button.title = option.label;
          button.setAttribute("aria-label", `${option.label} reaction, 0`);
          button.setAttribute("aria-pressed", "false");
          const emoji = document.createElement("span");
          emoji.textContent = option.emoji;
          emoji.setAttribute("aria-hidden", "true");
          const count = document.createElement("span");
          count.className = "reaction-count";
          count.textContent = "0";
          button.append(emoji, count);
          button.addEventListener("click", () => {
            const currentReaction = comment.dataset.myReaction;
            if (currentReaction === option.type) {
              setReactionCount(button, Number(button.dataset.count) - 1);
              button.setAttribute("aria-pressed", "false");
              delete comment.dataset.myReaction;
              return;
            }
            if (currentReaction) {
              const previousButton = reactions.querySelector(`[data-reaction="${currentReaction}"]`);
              setReactionCount(previousButton, Number(previousButton.dataset.count) - 1);
              previousButton.setAttribute("aria-pressed", "false");
            }
            setReactionCount(button, Number(button.dataset.count) + 1);
            button.setAttribute("aria-pressed", "true");
            comment.dataset.myReaction = option.type;
          });
          reactions.append(button);
        });

        comment.append(author, content, reactions);
        return comment;
      };

      try {
        const savedImage = sessionStorage.getItem("submittedImage");
        upload = savedImage ? JSON.parse(savedImage) : null;
      } catch (error) {
        feedStatus.textContent = "Could not load your post from this browser session.";
      }

      if (upload && typeof upload.name === "string" && typeof upload.data === "string" && upload.data.startsWith("data:image/")) {
        yourImage.src = upload.data;
        yourCaption.textContent = typeof upload.title === "string" && upload.title.trim()
          ? upload.title.trim()
          : "A moment from my day";
        yourPost.hidden = false;
        feedStatus.hidden = true;
      } else if (!feedStatus.textContent || feedStatus.textContent === "Loading your post...") {
        feedStatus.textContent = "No post found. Upload an image to add your post to the feed.";
      }

      document.querySelectorAll(".like-button").forEach((button) => {
        button.addEventListener("click", () => {
          const liked = button.getAttribute("aria-pressed") === "true";
          const count = Number(button.dataset.likes);
          const nextCount = count + (liked ? -1 : 1);
          button.dataset.likes = String(nextCount);
          button.setAttribute("aria-pressed", String(!liked));
          button.classList.toggle("liked", !liked);
          button.textContent = liked ? "♡ Like" : "♥ Liked";
          button.closest(".post").querySelector(".like-count").textContent =
            `${nextCount} ${nextCount === 1 ? "like" : "likes"}`;
        });
      });

      document.querySelectorAll(".post").forEach((post) => {
        post.append(document.getElementById("post-panels-template").content.cloneNode(true));

        const previewComment = post.dataset.commentPreview;
        if (previewComment) {
          post.querySelector(".comment-list").append(
            createCommentEntry(post.dataset.commentAuthor, previewComment)
          );
        }

        post.querySelectorAll(".section-toggle").forEach((button) => {
          const panel = post.querySelector(`.${button.dataset.panel}-panel`);
          button.addEventListener("click", () => {
            const shouldOpen = panel.hidden;
            post.querySelectorAll(".post-panel").forEach((otherPanel) => {
              otherPanel.hidden = true;
            });
            post.querySelectorAll(".section-toggle").forEach((otherButton) => {
              otherButton.setAttribute("aria-expanded", "false");
            });
            panel.hidden = !shouldOpen;
            button.setAttribute("aria-expanded", String(shouldOpen));
          });
        });

        const commentForm = post.querySelector(".comment-form");
        const commentInput = post.querySelector(".comment-input");
        const commentList = post.querySelector(".comment-list");
        const commentFeedback = commentForm.nextElementSibling;
        commentForm.addEventListener("submit", (event) => {
          event.preventDefault();
          const text = commentInput.value.trim();
          if (!text) {
            commentFeedback.textContent = "Write a comment before adding it.";
            commentInput.focus();
            return;
          }

          commentList.append(createCommentEntry("You", text));
          commentInput.value = "";
          commentFeedback.textContent = "";

          const countElement = post.querySelector(".comment-count");
          const nextCount = Number(countElement.dataset.count) + 1;
          countElement.dataset.count = String(nextCount);
          countElement.textContent = `${nextCount} ${nextCount === 1 ? "comment" : "comments"}`;
        });

        const shareUrl = post.querySelector(".share-url");
        const shareFeedback = shareUrl.closest(".share-panel").querySelector(".panel-feedback");
        shareUrl.value = `${window.location.href.split("#")[0]}#${post.id}`;
        post.querySelector(".copy-link").addEventListener("click", async () => {
          try {
            if (!navigator.clipboard || !navigator.clipboard.writeText) {
              throw new Error("Clipboard access is unavailable.");
            }
            await navigator.clipboard.writeText(shareUrl.value);
            shareFeedback.textContent = "Local link copied.";
          } catch (error) {
            shareUrl.focus();
            shareUrl.select();
            shareFeedback.textContent = "Clipboard unavailable. Select and copy the local link above.";
          }
        });
      });
})();
