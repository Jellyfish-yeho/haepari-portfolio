import { createOgImage, OG_SIZE } from "@/components/og/og-image";
import { profileEn } from "@/content/profile.en";

export const alt = `${profileEn.name}, ${profileEn.role}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return createOgImage(profileEn);
}
