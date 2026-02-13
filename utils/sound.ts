class SoundManager {
  private sounds: Map<string, HTMLAudioElement> = new Map();
  private muted: boolean = true;

  preload(urls: Record<string, string>) {
    Object.entries(urls).forEach(([key, url]) => {
      const audio = new Audio(url);
      audio.preload = 'auto';
      this.sounds.set(key, audio);
    });
  }

  play(key: string, loop: boolean = false, volume: number = 1.0) {
    const sound = this.sounds.get(key);
    if (sound) {
      sound.currentTime = 0;
      sound.loop = loop;
      sound.volume = volume;
      sound.muted = this.muted;
      
      const playPromise = sound.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.warn(`Playback prevented for ${key}:`, error);
        });
      }
    }
  }

  stop(key: string) {
    const sound = this.sounds.get(key);
    if (sound) {
      sound.pause();
      sound.currentTime = 0;
    }
  }

  fadeTo(key: string, volume: number, duration: number = 1000) {
    const sound = this.sounds.get(key);
    if (!sound) return;
    
    // Simple linear fade not implemented for brevity, just setting volume
    // In a full implementation, use requestAnimationFrame for smooth fading
    sound.volume = volume;
  }

  setMute(mute: boolean) {
    this.muted = mute;
    this.sounds.forEach(sound => {
      sound.muted = mute;
    });
  }
  
  isMuted() {
    return this.muted;
  }
}

export const soundManager = new SoundManager();