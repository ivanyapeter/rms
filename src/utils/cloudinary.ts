/**
 * Cloudinary image optimization utility.
 * Automatically inserts format and quality transformations into Cloudinary delivery URLs.
 */
export function getOptimizedImageUrl(url: string, width = 800): string {
  if (!url) return '';

  // If it's a Cloudinary URL
  if (url.includes('res.cloudinary.com')) {
    // Check if transformations already exist
    const uploadIndex = url.indexOf('/upload/');
    if (uploadIndex !== -1) {
      const prefix = url.substring(0, uploadIndex + 8);
      const suffix = url.substring(uploadIndex + 8);

      // Don't duplicate if already transformed
      if (!suffix.startsWith('f_auto') && !suffix.startsWith('q_auto') && !suffix.startsWith('w_')) {
        return `${prefix}f_auto,q_auto,w_${width},c_fill/${suffix}`;
      }
    }
    return url;
  }

  // If it's a relative or local file, return as is
  return url;
}
