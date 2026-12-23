/**
 * Centralized paths for files and images served from `public/showcase/`.
 *
 * - Put PDFs / documents in: `public/showcase/files/`
 * - Put screenshots / images in: `public/showcase/images/`
 */

export const SHOWCASE_FILES = {
  resume: "/showcase/files/Tejas_Tamhane_Resume.pdf",
  internshipCertificate: "/showcase/files/Internship-Tejas%20(1)%20(1).pdf",
} as const;

export const SHOWCASE_IMAGES = {
  uptimeMonitor: "/showcase/images/website_uptime%20monitoring.png",
  polarSync: "/showcase/images/polarsync.png",
  novaMind: "/showcase/images/novamind.png",
} as const;
