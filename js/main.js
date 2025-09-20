
window.onload = function () {
    // Back key exits the app
    document.addEventListener('tizenhwkey', function (e) {
        if (e.keyName === 'back') {
            try {
                tizen.application.getCurrentApplication().exit();
            } catch (ignore) {}
        }
    });

    // Elements
    var bpmEl = document.getElementById('bpm');
    var statusEl = document.getElementById('status');
    var touchArea = document.querySelector('.contents');

    // State
    var bpm = 120;
    var minBpm = 30;
    var maxBpm = 240;
    var isRunning = false;

    // Audio scheduling (Web Audio API)
    var audioCtx = null;
    var nextNoteTime = 0; // when the next note is due (in audioCtx time)
    var timerID = null;
    var lookahead = 25; // how frequently to call scheduling function (ms)
    var scheduleAheadTime = 0.1; // how far ahead to schedule audio (sec)

    function updateBpmDisplay() {
        bpmEl.textContent = Math.round(bpm);
    }

    function updateStatus(text) {
        if (statusEl) statusEl.textContent = text;
    }

    function vibrateBeat() {
        try {
            if (navigator && navigator.vibrate) {
                navigator.vibrate(20);
            }
        } catch (ignore) {}
    }

    function scheduleClick(time) {
        if (!audioCtx) return;

        // Create a short click sound using an oscillator and gain envelope
        var osc = audioCtx.createOscillator();
        var gain = audioCtx.createGain();

        osc.type = 'square';
        osc.frequency.value = 1000; // click frequency

        gain.gain.setValueAtTime(0.0001, time);
        gain.gain.exponentialRampToValueAtTime(0.6, time + 0.001);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.03);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(time);
        osc.stop(time + 0.05);

        // Schedule haptic vibration aligned with the audio click
        var delayMs = Math.max(0, (time - audioCtx.currentTime) * 1000);
        setTimeout(vibrateBeat, delayMs);
    }

    function nextNote() {
        // 60 seconds per minute divided by BPM = seconds per beat
        var secondsPerBeat = 60.0 / bpm;
        nextNoteTime += secondsPerBeat;
    }

    function scheduler() {
        // while there are notes that will need to play before the next interval,
        // schedule them and advance the pointer.
        while (audioCtx && nextNoteTime < audioCtx.currentTime + scheduleAheadTime) {
            scheduleClick(nextNoteTime);
            nextNote();
        }
    }

    function start() {
        if (isRunning) return;
        if (!audioCtx) {
            // Some platforms require a user gesture to start/resume audio
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        } else if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        isRunning = true;
        updateStatus('Tap to Stop • Rotate bezel to change BPM');

        nextNoteTime = audioCtx.currentTime + 0.05; // slight delay before first click
        // Kick an immediate click so user hears start
        scheduleClick(nextNoteTime);
        nextNote();

        if (timerID) clearInterval(timerID);
        timerID = setInterval(scheduler, lookahead);
    }

    function stop() {
        if (!isRunning) return;
        isRunning = false;
        updateStatus('Tap to Start • Rotate bezel to change BPM');
        if (timerID) {
            clearInterval(timerID);
            timerID = null;
        }
        // Optionally suspend audio to save power
        if (audioCtx && audioCtx.state === 'running') {
            audioCtx.suspend();
        }
    }

    function toggle() {
        if (isRunning) stop(); else start();
    }

    function setBpm(newBpm) {
        bpm = Math.min(maxBpm, Math.max(minBpm, newBpm));
        updateBpmDisplay();
    }

    // Tap to start/stop
    if (touchArea) {
        touchArea.addEventListener('click', function () {
            toggle();
        });
    }

    // Bezel rotation: rotarydetent
    document.addEventListener('rotarydetent', function (e) {
        var direction = e.detail && e.detail.direction;
        if (direction === 'CW') {
            setBpm(bpm + 1);
        } else if (direction === 'CCW') {
            setBpm(bpm - 1);
        }
    });

    // Initialize UI
    updateBpmDisplay();
    updateStatus('Tap to Start • Rotate bezel to change BPM');
};
