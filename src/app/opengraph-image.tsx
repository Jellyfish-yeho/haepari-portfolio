import { createOgImage, OG_SIZE } from "@/components/og/og-image";
import { profile } from "@/content/profile";

export const alt = `${profile.name}, ${profile.role}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return createOgImage(profile);
}
