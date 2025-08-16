
import { Category } from './types';
import type { Track } from './types';

export const TRACKS: Record<Category, Track[]> = {
  [Category.Sovereignty]: [
    { title: 'Center of Me', url: 'https://justyoungdaddy.github.io/MeditationAppMusic/Center%20of%20Me.mp3' },
    { title: 'Unshaken Roots', url: 'https://justyoungdaddy.github.io/MeditationAppMusic/Unshaken%20Roots.mp3' },
  ],
  [Category.Flow]: [
    { title: 'Effortless Drift', url: 'https://justyoungdaddy.github.io/MeditationAppMusic/Effortless%20Drift.mp3' },
    { title: 'Center of Me', url: 'https://justyoungdaddy.github.io/MeditationAppMusic/Center%20of%20Me.mp3' },
  ],
};

export const CATEGORY_DETAILS: Record<Category, { title: string; description: string; image: string; }> = {
    [Category.Sovereignty]: {
        title: "Sovereignty",
        description: "Cultivate inner strength and self-possession. These meditations guide you to your unshakeable core.",
        image: "https://images.unsplash.com/photo-1542644237-33e2150373d3?q=80&w=1287&auto=format&fit=crop"
    },
    [Category.Flow]: {
        title: "Flow",
        description: "Surrender to the current of being. Embrace effortless movement and gentle release with these fluid soundscapes.",
        image: "https://images.unsplash.com/photo-1502657877623-f66bf489d236?q=80&w=1469&auto=format&fit=crop"
    }
}
