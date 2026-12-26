import type { LocalImageService } from 'astro';
import sharpService from 'astro/assets/services/sharp';
import sharp from 'sharp';

const PREVIEW_WIDTH = 16;

type Preview = { isOpaque: boolean; url: string };

const previews = new Map<string, Promise<Preview>>();

async function createPreview(path: string): Promise<Preview> {
  const image = await sharp(path).resize(PREVIEW_WIDTH).webp().toBuffer();
  const { isOpaque } = await sharp(image).stats();

  return { isOpaque, url: `data:image/webp;base64,${image.toBase64()}` };
}

const service: LocalImageService = {
  ...sharpService,
  async getHTMLAttributes(options, config, logger) {
    const { src } = options;
    const attributes = {
      ...(await sharpService.getHTMLAttributes?.(options, config, logger)),
    };

    if (
      typeof src === 'string' ||
      !('fsPath' in src) ||
      typeof src.fsPath !== 'string'
    ) {
      return attributes;
    }

    const preview = previews.get(src.fsPath) ?? createPreview(src.fsPath);

    previews.set(src.fsPath, preview);

    const { isOpaque, url } = await preview;

    if (isOpaque) {
      attributes['style'] = `background-image: url(${url})`;
    }

    return attributes;
  },
};

export default service;
