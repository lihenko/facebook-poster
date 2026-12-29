import fs from 'node:fs';
import path from 'node:path';

const videosDirectory = path.resolve('data/videos');

const allowedExtensions = ['.mp4'];

export function getVideos(): string[] {
  if (!fs.existsSync(videosDirectory)) {
    fs.mkdirSync(videosDirectory, { recursive: true });
    return [];
  }

  return fs
    .readdirSync(videosDirectory)
    .filter((file) => {
      const extension = path.extname(file).toLowerCase();
      return allowedExtensions.includes(extension);
    })
    .map((file) => path.join(videosDirectory, file));
}