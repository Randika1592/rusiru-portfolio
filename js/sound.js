/**
 * Sound Synthesis Controller (Web Audio API)
 * Generates lightweight, tactile UI audio feedback without external audio asset downloads.
 */
class SoundEffects {
  constructor() {
    this.SOUND_KEY = 'portfolio_sound_enabled';
    this.enabled = localStorage.getItem(this.SOUND_KEY) === 'true'; // Disabled by default for best user experience
    this.ctx = null;
    this.soundToggleBtn = document.getElementById('sound-toggle-btn');
    this.init();
  }

  init() {
    this.updateIcon();

    if (this.soundToggleBtn) {
      this.soundToggleBtn.addEventListener('click', () => {
        this.enabled = !this.enabled;
        localStorage.setItem(this.SOUND_KEY, this.enabled ? 'true' : 'false');
        this.updateIcon();
        if (this.enabled) {
          this.initAudioContext();
          this.play('beep');
        }
      });
    }
  }

  initAudioContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  play(type = 'click') {
    if (!this.enabled) return;
    this.initAudioContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      if (type === 'click') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(800, now + 0.04);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
        osc.start(now);
        osc.stop(now + 0.04);
      } else if (type === 'hover') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440, now);
        gain.gain.setValueAtTime(0.02, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
        osc.start(now);
        osc.stop(now + 0.03);
      } else if (type === 'beep') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.setValueAtTime(659.25, now + 0.06); // E5
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (type === 'success') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
        osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
      }
    } catch (e) {
      console.warn('Audio playback error:', e);
    }
  }

  updateIcon() {
    const soundOnIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>`;
    const soundOffIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>`;

    const label = this.enabled ? 'Mute sound effects' : 'Enable sound effects';
    if (this.soundToggleBtn) {
      this.soundToggleBtn.innerHTML = this.enabled ? soundOnIcon : soundOffIcon;
      this.soundToggleBtn.setAttribute('aria-label', label);
      this.soundToggleBtn.setAttribute('title', label);
      if (this.enabled) {
        this.soundToggleBtn.style.color = 'var(--accent-primary)';
      } else {
        this.soundToggleBtn.style.color = '';
      }
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.soundFX = new SoundEffects();
});
