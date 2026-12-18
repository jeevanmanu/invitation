const files = import.meta.glob('./assets/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const byName = Object.fromEntries(Object.entries(files).map(([p, url]) => [p.split('/').pop()!.replace(/\.\w+$/, '').toLowerCase(), url]))
export const photo = (name: string): string | undefined => byName[name]
export const galleryPhotos = Object.keys(byName).filter(n => n.startsWith('gallery')).sort().map(n => byName[n])
