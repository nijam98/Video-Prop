// Video models the app can use, with the inputs each one accepts.
// Each model maps the app's generic form fields to that model's own input names.
// Replicate schemas checked against replicate.com/<model>/api/schema, and Muse Video 2 against
// dev.meta.ai/docs/api-reference/videos/schemas (December 2026).
//
// provider:        whose API (and whose key) the model uses: 'meta' or 'replicate'
// defaults:        what the form picks when this model is chosen
// maxReferences:   extra pictures of a person or product, on top of the start image
// pricePerSecond:  USD, only where the provider publishes one price; otherwise the app links to priceUrl

const pick = (value, allowed, fallback) => (allowed.includes(value) ? value : fallback);

// Muse works out what each picture is for from the words around its @Image tag.
function tagImages({ prompt, image, references, referenceLabel }) {
  const lines = [];
  if (image) lines.push('Open directly on @Image1 as the first frame.');
  if (references.length) {
    const first = image ? 2 : 1;
    const tags = references.map((_, i) => `@Image${first + i}`);
    const list = tags.length > 1 ? `${tags.slice(0, -1).join(', ')} and ${tags.at(-1)}` : tags[0];
    const who = referenceLabel || 'the main subject';
    lines.push(`References: ${list} ${tags.length > 1 ? 'show' : 'shows'} ${who}. Keep the same identity and details as in ${tags.length > 1 ? 'these images' : 'this image'}.`);
  }
  return [...lines, prompt].join('\n');
}

const MODELS = [
  {
    id: 'muse-video-2.0',
    provider: 'meta',
    label: 'Muse Video 2 (Meta)',
    aspectRatios: ['9:16', '16:9', '3:4', '4:3', '1:1', '21:9'],
    durations: [4, 5, 6, 8, 10, 12, 15, 20, 25, 30],
    resolutions: ['720p'],
    defaults: { duration: 10, resolution: '720p' },
    negativePrompt: false,
    audio: false, // always has sound; there is no switch for it
    sound: true,
    startImage: true,
    maxReferences: 5,
    seed: false,
    pricePerSecond: 0.08,
    priceUrl: 'https://dev.meta.ai/docs/pricing-rate-limits',
    build(f) {
      const references = f.references || [];
      const images = [f.image, ...references].filter(Boolean);
      return {
        prompt: tagImages({ ...f, references }),
        ratio: pick(f.aspectRatio, this.aspectRatios, '16:9'),
        duration: pick(f.duration, this.durations, 10),
        resolution: '720p',
        ...(images.length && { reference_images: images.map((url) => ({ image_url: url })) }),
      };
    },
  },
  {
    id: 'google/veo-3.1-fast',
    label: 'Google Veo 3.1 Fast',
    aspectRatios: ['16:9', '9:16'],
    durations: [4, 6, 8],
    resolutions: ['720p', '1080p'],
    defaults: { duration: 8, resolution: '1080p' },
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
    aspectRatios: ['16:9', '9:16'],
    durations: [4, 6, 8],
    resolutions: ['720p', '1080p'],
    defaults: { duration: 8, resolution: '1080p' },
    negativePrompt: true,
    audio: true,
    startImage: true,
    seed: true,
    build(f) {
      return getModel('google/veo-3.1-fast').build.call(this, f);
    },
  },
  {
    id: 'kwaivgi/kling-v2.5-turbo-pro',
    label: 'Kling 2.5 Turbo Pro',
    aspectRatios: ['16:9', '9:16', '1:1'],
    durations: [5, 10],
    resolutions: [],
    defaults: { duration: 5 },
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
    aspectRatios: [],
    durations: [6, 10],
    resolutions: ['512p', '768p', '1080p'],
    defaults: { duration: 6, resolution: '768p' },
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
    aspectRatios: ['16:9', '4:3', '1:1', '3:4', '9:16', '21:9', '9:21'],
    durations: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    resolutions: ['480p', '720p', '1080p'],
    defaults: { duration: 5, resolution: '1080p' },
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
    aspectRatios: ['16:9', '4:3', '1:1', '3:4', '9:16', '21:9', '9:21'],
    durations: [4, 5, 6, 7, 8, 9, 10, 11, 12],
    resolutions: ['480p', '720p', '1080p'],
    defaults: { duration: 5, resolution: '720p' },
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
    aspectRatios: ['16:9', '9:16'],
    durations: [5, 10],
    resolutions: ['720p', '1080p'],
    defaults: { duration: 5, resolution: '1080p' },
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

const providerOf = (model) => model.provider || 'replicate';

// What the browser needs to draw the form (no functions).
function publicModels() {
  return MODELS.map(({ build, ...rest }) => ({
    provider: 'replicate',
    maxReferences: 0,
    priceUrl: `https://replicate.com/${rest.id}`,
    ...rest,
  }));
}

module.exports = { MODELS, getModel, providerOf, publicModels };
