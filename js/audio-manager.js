// js/audio-manager.js
const GlobalAudio = {
    audio: null,
    isPlaying: false,

    init() {
        // --- THE DYNAMIC PATH FIX ---
        // 1. Check if the current URL contains the word "destinations"
        const isSubPage = window.location.pathname.includes('destinations');
        
        // 2. Set the path: if in sub-folder, go up one level (../). If not, stay here.
        const audioPath = isSubPage ? '../assets/bg-music.mp3' : 'assets/bg-music.mp3';
        
        console.log("Loading audio from:", audioPath); // Helpful for debugging in browser console

        this.audio = new Audio(audioPath);
        this.audio.loop = true;

        // Restore saved time/state
        const savedTime = localStorage.getItem('audio_current_time');
        if (savedTime) this.audio.currentTime = parseFloat(savedTime);

        const savedState = localStorage.getItem('audio_is_playing');
        this.isPlaying = savedState === 'true';

        // Auto-save progress
        setInterval(() => {
            if (this.audio && !this.audio.paused) {
                localStorage.setItem('audio_current_time', this.audio.currentTime);
            }
        }, 1000);

        this.updateUI();

        if (this.isPlaying) {
            this.audio.play().catch(() => {
                this.isPlaying = false;
                this.updateUI();
            });
        }
    },

    toggle() {
        if (!this.audio) return;
        if (this.audio.paused) {
            this.audio.play();
            this.isPlaying = true;
        } else {
            this.audio.pause();
            this.isPlaying = false;
        }
        localStorage.setItem('audio_is_playing', this.isPlaying);
        this.updateUI();
    },

    updateUI() {
        const icon = document.getElementById('music-icon');
        const text = document.getElementById('music-text');
        if (icon && text) {
            icon.innerText = this.isPlaying ? "🔊" : "🔈";
            text.innerText = this.isPlaying ? "SOUND OFF" : "SOUND ON";
        }
    }
};

window.addEventListener('DOMContentLoaded', () => {
    GlobalAudio.init();
    const btn = document.getElementById('music-control');
    if (btn) btn.addEventListener('click', () => GlobalAudio.toggle());
});