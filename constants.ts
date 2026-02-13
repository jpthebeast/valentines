import { AudioConfig, PhotoMemory } from './types';

// NOTE: Please ensure you place your photo files in the 'public/images' folder 
// named 1.jpg, 2.jpg, 3.jpg, 4.jpg, and 5.jpg.
// The app will reference them directly via URL.

export const AUDIO_URLS: AudioConfig = {
  // A soft romantic piano track
  backgroundMusic: 'https://cdn.pixabay.com/download/audio/2022/10/25/audio_1f0e470817.mp3?filename=piano-moment-116323.mp3', 
  // Subtle UI click
  popSound: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
  // Whoosh for the moving button
  whooshSound: 'https://assets.mixkit.co/active_storage/sfx/2034/2034-preview.mp3',
  // Celebration firework
  fireworkSound: 'https://assets.mixkit.co/active_storage/sfx/2018/2018-preview.mp3',
  // Camera shutter
  shutterSound: 'https://assets.mixkit.co/active_storage/sfx/2558/2558-preview.mp3',
  // Replaced irritating heartbeat with a soft magical wind chime
  heartbeatSound: 'https://assets.mixkit.co/active_storage/sfx/144/144-preview.mp3',
  // Paper rustle for the letter
  paperSound: 'https://assets.mixkit.co/active_storage/sfx/2414/2414-preview.mp3'
};

export const INITIAL_PHOTOS: PhotoMemory[] = [
  {
    id: '1',
    url: '/images/1.jpg',
    caption: 'Grace and beauty, captured in a moment.',
    rotation: -2
  },
  {
    id: '2',
    url: '/images/2.jpg',
    caption: 'That smile has been lighting up the world since day one.',
    rotation: 2
  },
  {
    id: '3',
    url: '/images/3.jpg',
    caption: 'My favorite place is right next to you.',
    rotation: -1
  },
  {
    id: '4',
    url: '/images/4.jpg',
    caption: 'Pure innocence and joy.',
    rotation: 3
  },
  {
    id: '5',
    url: '/images/5.jpg',
    caption: 'Every day with you is a gift.',
    rotation: -2
  }
];

export const PARTICLE_COLORS = ['#ff0000', '#ff69b4', '#ffffff', '#ff1493'];