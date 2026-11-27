const imageTypes: Record<string, string> = {
  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp',
  gif: 'image/gif', avif: 'image/avif', svg: 'image/svg+xml',
}

export const imageFileAccept = Object.keys(imageTypes).map(extension => `.${extension}`).join(',')

export function imageType(filename: string): string | undefined {
  const extension = filename.slice(filename.lastIndexOf('.') + 1).toLowerCase()
  return Object.hasOwn(imageTypes, extension) ? imageTypes[extension] : undefined
}
