// Video models available on Replicate, with the inputs each one accepts.
// Each model maps the app's generic form fields to that model's own input names.
// Schemas checked against replicate.com/<model>/api/schema (December 2026).

const pick = (value, allowed, fallback) => (allowed.includes(value) ? value : fallback);

const MODELS = [
  {
    id: 'google/veo-3.1-fast',
    label: 'Google Veo 3.1 Fast',
    description: 'Kualiti tinggi, dengan audio. Pantas.',
    aspectRatios: ['16:9', '9:16'],
    durations: [4, 6, 8],
    resolutions: ['720p', '1080p'],
    negativePrompt: true,
    audio: true,
    startImage: true,
    seed: true,
    build(f) {
      return {
        prompt: f.prompt,
        aspect_ratio: pick(f.aspectRatio, this.aspectRatios, '16:9'),
        duration: pick(f.duration, this.durations, 8),
        resolution: pick(f.resolution, this.resolutions, '720p'),
        generate_audio: f.audio !== false,
        ...(f.negativePrompt && { negative_prompt: f.negativePrompt }),
        ...(f.image && { image: f.image }),
        ...(Number.isInteger(f.seed) && { seed: f.seed }),
      };
    },
  },
  {
    id: 'google/veo-3.1',
    label: 'Google Veo 3.1',
    description: 'Kualiti terbaik Veo, dengan audio. Lebih mahal.',
    aspectRatios: ['16:9', '9:16'],
    durations: [4, 6, 8],
    resolutions: ['720p', '1080p'],
    negativePrompt: true,
    audio: true,
    startImage: true,
    seed: true,
    build(f) {
      return MODELS[0].build.call(this, f);
    },
  },
  {
    id: 'kwaivgi/kling-v2.5-turbo-pro',
    label: 'Kling 2.5 Turbo Pro',
    description: 'Pergerakan realistik, 5 atau 10 saat.',
    aspectRatios: ['16:9', '9:16', '1:1'],
    durations: [5, 10],
    resolutions: [],
    negativePrompt: true,
    audio: false,
    startImage: true,
    seed: false,
    build(f) {
      return {
        prompt: f.prompt,
        aspect_ratio: pick(f.aspectRatio, this.aspectRatios, '16:9'),
        duration: pick(f.duration, this.durations, 5),
        ...(f.negativePrompt && { negative_prompt: f.negativePrompt }),
        ...(f.image && { start_image: f.image }),
      };
    },
  },
  {
    id: 'minimax/hailuo-02',
    label: 'MiniMax Hailuo 02',
    description: 'Fizik dan pergerakan yang baik. Nisbah ikut gambar mula (lalai 16:9).',
    aspectRatios: [],
    durations: [6, 10],
    resolutions: ['512p', '768p', '1080p'],
    negativePrompt: false,
    audio: false,
    startImage: true,
    seed: false,
    build(f) {
      const resolution = pick(f.resolution, this.resolutions, '768p');
      // Hailuo 02 only allows 10 s clips below 1080p.
      const duration = resolution === '1080p' ? 6 : pick(f.duration, this.durations, 6);
      return {
        prompt: f.prompt,
        duration,
        resolution,
        prompt_optimizer: true,
        ...(f.image && { first_frame_image: f.image }),
      };
    },
  },
  {
    id: 'bytedance/seedance-1-pro-fast',
    label: 'Seedance 1 Pro Fast',
    description: 'Banyak pilihan nisbah, 2 hingga 12 saat.',
    aspectRatios: ['16:9', '4:3', '1:1', '3:4', '9:16', '21:9', '9:21'],
    durations: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    resolutions: ['480p', '720p', '1080p'],
    negativePrompt: false,
    audio: false,
    startImage: true,
    seed: true,
    build(f) {
      return {
        prompt: f.prompt,
        aspect_ratio: pick(f.aspectRatio, this.aspectRatios, '16:9'),
        duration: pick(f.duration, this.durations, 5),
        resolution: pick(f.resolution, this.resolutions, '720p'),
        ...(f.image && { image: f.image }),
        ...(Number.isInteger(f.seed) && { seed: f.seed }),
      };
    },
  },
  {
    id: 'bytedance/seedance-1-lite',
    label: 'Seedance 1 Lite',
    description: 'Murah dan pantas, sesuai untuk mencuba idea.',
    aspectRatios: ['16:9', '4:3', '1:1', '3:4', '9:16', '21:9', '9:21'],
    durations: [4, 5, 6, 7, 8, 9, 10, 11, 12],
    resolutions: ['480p', '720p', '1080p'],
    negativePrompt: false,
    audio: false,
    startImage: true,
    seed: true,
    build(f) {
      return {
        prompt: f.prompt,
        aspect_ratio: pick(f.aspectRatio, this.aspectRatios, '16:9'),
        duration: pick(f.duration, this.durations, 5),
        resolution: pick(f.resolution, this.resolutions, '720p'),
        ...(f.image && { image: f.image }),
        ...(Number.isInteger(f.seed) && { seed: f.seed }),
      };
    },
  },
  {
    id: 'wan-video/wan-2.5-t2v-fast',
    label: 'Wan 2.5 (teks ke video)',
    description: 'Model terbuka dari Alibaba. Teks sahaja, tiada gambar mula.',
    aspectRatios: ['16:9', '9:16'],
    durations: [5, 10],
    resolutions: ['720p', '1080p'],
    negativePrompt: true,
    audio: false,
    startImage: false,
    seed: true,
    build(f) {
      const portrait = f.aspectRatio === '9:16';
      const hd = f.resolution === '1080p';
      const size = hd
        ? portrait ? '1080*1920' : '1920*1080'
        : portrait ? '720*1280' : '1280*720';
      return {
        prompt: f.prompt,
        size,
        duration: pick(f.duration, this.durations, 5),
        ...(f.negativePrompt && { negative_prompt: f.negativePrompt }),
        ...(Number.isInteger(f.seed) && { seed: f.seed }),
      };
    },
  },
];

function getModel(id) {
  return MODELS.find((m) => m.id === id);
}

// What the browser needs to draw the form (no functions).
function publicModels() {
  return MODELS.map(({ build, ...rest }) => rest);
}

module.exports = { MODELS, getModel, publicModels };
