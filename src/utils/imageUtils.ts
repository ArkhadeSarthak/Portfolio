const CLOUDINARY_UPLOAD_SEGMENT = '/upload/';

/**
 * Adds Cloudinary automatic format, quality, and width transformations
 * while leaving non-Cloudinary URLs untouched.
 */
export function optimizeImageUrl(url: string, width: number): string {
  if (!url.includes('res.cloudinary.com') || !url.includes(CLOUDINARY_UPLOAD_SEGMENT)) {
    return url;
  }

  return url.replace(
    CLOUDINARY_UPLOAD_SEGMENT,
    `${CLOUDINARY_UPLOAD_SEGMENT}f_auto,q_auto,c_limit,w_${width}/`
  );
}

/**
 * Builds a responsive srcSet string for Cloudinary-hosted images.
 */
export function buildCloudinarySrcSet(url: string, widths: number[]): string | undefined {
  if (!url.includes('res.cloudinary.com') || !url.includes(CLOUDINARY_UPLOAD_SEGMENT)) {
    return undefined;
  }

  return widths.map((w) => `${optimizeImageUrl(url, w)} ${w}w`).join(', ');
}
