/**
 * Official NBCFC Worship Catalog and Interactive Core Engine
 * Catalog is injected from src/data/worshipCatalog.js before this script loads.
 */
(function () {
    if (window.WorshipEngine) {
        if (Array.isArray(window.__WORSHIP_CATALOG__) && window.__WORSHIP_CATALOG__.length > 0) {
            window.WorshipEngine.setCatalog(window.__WORSHIP_CATALOG__);
        }
        return;
    }

    const worshipCatalog =
  (typeof window !== 'undefined' && Array.isArray(window.__WORSHIP_CATALOG__) && window.__WORSHIP_CATALOG__.length > 0)
    ? window.__WORSHIP_CATALOG__
    : [];

// Web Audio Synthesizer State
let activeTrack = worshipCatalog[0] || null;
let isPlaying = false;
let audioCtx = null;
let synthOscillators = [];
let padGainNode = null;
let biquadFilter = null;
let analyserNode = null;
let audioEl = null;
let mediaElementSource = null;

// Helper to read CSS accent color and return rgba(...) string
function getAccentRGBA(alpha = 1, fallback = '#458787') {
    try {
        const root = getComputedStyle(document.documentElement);
        let accent = root.getPropertyValue('--worship-accent') || root.getPropertyValue('--accent-color') || fallback;
        accent = accent.trim();
        if (!accent) accent = fallback;
        if (accent.startsWith('rgba') || accent.startsWith('hsla')) {
            return accent.replace(/\)$/, `, ${alpha})`);
        }
        const hex = accent.replace('#','');
        const h = hex.length === 3 ? hex.split('').map(c => c + c).join('') : hex;
        const int = parseInt(h, 16);
        const r = (int >> 16) & 255;
        const g = (int >> 8) & 255;
        const b = int & 255;
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    } catch (e) {
        return `rgba(69,135,135, ${alpha})`;
    }
}

function startWorshipSynth(chordFrequencies) {
    try {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        stopWorshipSynth();

        biquadFilter = audioCtx.createBiquadFilter();
        biquadFilter.type = 'lowpass';
        biquadFilter.frequency.setValueAtTime(450, audioCtx.currentTime);

        analyserNode = audioCtx.createAnalyser();
        analyserNode.fftSize = 64;

        padGainNode = audioCtx.createGain();
        padGainNode.gain.setValueAtTime(0, audioCtx.currentTime);

        chordFrequencies.forEach((freq, index) => {
            const osc = audioCtx.createOscillator();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            osc.detune.setValueAtTime((index % 2 === 0 ? 6 : -6), audioCtx.currentTime);
            osc.connect(biquadFilter);
            osc.start();
            synthOscillators.push(osc);
        });

        biquadFilter.connect(analyserNode);
        analyserNode.connect(padGainNode);
        padGainNode.connect(audioCtx.destination);

        padGainNode.gain.linearRampToValueAtTime(0.20, audioCtx.currentTime + 1.2);
        isPlaying = true;
    } catch (e) {
        console.error("Synthesizer could not boot: ", e);
    }
}

async function fetchPreviewForTrack(track) {
    try {
        if (!track || !track.title) return null;
        if (track.previewUrl) return track.previewUrl;

        const baseTerm = track.previewQuery || `${track.title} ${track.artist || 'NBCFC Worship'} ${track.album || ''}`.trim();
        const term = encodeURIComponent(baseTerm);
        const proxyPath = `/search?term=${term}&entity=song&limit=8&country=za`;
        const url = `/api/itunes?path=${encodeURIComponent(proxyPath)}`;
        const res = await fetch(url);
        if (!res.ok) return null;
        const data = await res.json();
        if (data.resultCount > 0) {
            const candidates = data.results.filter(r => r.wrapperType === 'track' && r.previewUrl);
            const best = candidates.find(r => {
                const artistMatch = track.artist ? r.artistName.toLowerCase().includes('nbcfc') : true;
                const titleMatch = r.trackName.toLowerCase().includes(track.title.toLowerCase().split('(')[0].trim());
                return artistMatch && titleMatch;
            }) || candidates.find(r => r.artistName.toLowerCase().includes('nbcfc')) || candidates[0];
            if (best && best.previewUrl) {
                track.previewUrl = best.previewUrl;
                if (!track.artist && best.artistName) track.artist = best.artistName;
                if (!track.album && best.collectionName) track.album = best.collectionName;
                return track.previewUrl;
            }
        }
    } catch (e) {
        console.warn('Preview fetch failed', e);
    }
    return null;
}

async function playTrack(trackOrId) {
    const track = typeof trackOrId === 'number'
        ? worshipCatalog.find(t => t.id === trackOrId)
        : trackOrId;
    if (!track) return;

    try {
        stopWorshipSynth();
        stopPlayback();

        const preview = track.previewUrl || await fetchPreviewForTrack(track);
        if (preview) {
            if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            if (audioCtx.state === 'suspended') {
                try { await audioCtx.resume(); } catch (_) {}
            }
            audioEl = new Audio(preview);
            audioEl.crossOrigin = 'anonymous';
            audioEl.onended = () => { isPlaying = false; };
            await audioEl.play().catch(() => {});

            try {
                mediaElementSource = audioCtx.createMediaElementSource(audioEl);
                if (!analyserNode) {
                    analyserNode = audioCtx.createAnalyser();
                    analyserNode.fftSize = 64;
                }
                mediaElementSource.connect(analyserNode);
                analyserNode.connect(audioCtx.destination);
            } catch (e) {
                await audioEl.play().catch(() => {});
            }

            isPlaying = true;
            activeTrack = track;
            return;
        }

        startWorshipSynth(track.chordHz || [130.81, 164.81, 196.00]);
        activeTrack = track;
    } catch (e) {
        console.error('playTrack error', e);
    }
}

function stopPlayback() {
    try {
        if (audioEl) {
            try { audioEl.pause(); } catch (e) {}
            audioEl.src = '';
            audioEl.onended = null;
            audioEl = null;
        }
        if (mediaElementSource && analyserNode) {
            try { mediaElementSource.disconnect(); } catch (e) {}
            mediaElementSource = null;
        }
    } catch (e) {}
    isPlaying = false;
}

function stopWorshipSynth() {
    if (padGainNode && audioCtx) {
        try {
            padGainNode.gain.cancelScheduledValues(audioCtx.currentTime);
            padGainNode.gain.setValueAtTime(padGainNode.gain.value, audioCtx.currentTime);
            padGainNode.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.6);

            const oscsToStop = [...synthOscillators];
            synthOscillators = [];

            setTimeout(() => {
                oscsToStop.forEach(osc => {
                    try { osc.stop(); } catch(err){}
                });
            }, 700);
        } catch (err) {}
    }
    isPlaying = false;
}

function renderWaveformVisualizer(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;
    let phase = 0;

    function draw() {
        requestAnimationFrame(draw);
        ctx.clearRect(0, 0, width, height);

        if (isPlaying && analyserNode) {
            const bufferLength = analyserNode.frequencyBinCount;
            const dataArray = new Uint8Array(bufferLength);
            analyserNode.getByteTimeDomainData(dataArray);

            ctx.lineWidth = 2.0;
            ctx.strokeStyle = getAccentRGBA(1);
            ctx.beginPath();

            const sliceWidth = width / bufferLength;
            let x = 0;

            for (let i = 0; i < bufferLength; i++) {
                const v = dataArray[i] / 128.0;
                const y = (v * height) / 2;
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
                x += sliceWidth;
            }
            ctx.stroke();
        } else {
            phase += 0.02;
            ctx.lineWidth = 1.5;
            ctx.strokeStyle = getAccentRGBA(0.4);
            ctx.beginPath();
            for (let x = 0; x < width; x++) {
                const y = height / 2 + Math.sin(x * 0.05 + phase) * 3 * Math.sin(x * 0.01);
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
        }
    }
    draw();
}

function filterCatalogByCategory(category) {
    if (category === 'All') return worshipCatalog;
    return worshipCatalog.filter(track => track.category === category);
}

function getCatalogCategories() {
    const categories = [...new Set(worshipCatalog.map(track => track.category))];
    return ['All', ...categories];
}

function setCatalog(items) {
    worshipCatalog.length = 0;
    worshipCatalog.push(...items);
    if (!activeTrack && worshipCatalog[0]) {
        activeTrack = worshipCatalog[0];
    }
}

window.WorshipEngine = {
    catalog: worshipCatalog,
    setCatalog,
    startSynth: startWorshipSynth,
    stopSynth: stopWorshipSynth,
    playTrack,
    stopPlayback,
    fetchPreview: fetchPreviewForTrack,
    renderVisualizer: renderWaveformVisualizer,
    filterByCategory: filterCatalogByCategory,
    getCategories: getCatalogCategories,
    setActiveTrack: (track) => { activeTrack = track; },
    getActiveTrack: () => activeTrack,
    isPlaying: () => isPlaying,
    get _audioCtx() { return audioCtx; },
    get _analyserNode() { return analyserNode; }
};
})();
