import { createOgImage, ogContentType, ogSize } from "@/lib/og";

export const alt = "Kydevo — product engineering for founders. Kydo Solis, Alicante.";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return createOgImage();
}
