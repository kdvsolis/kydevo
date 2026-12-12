/** Loom share URL → embed URL. The id is the last path segment. */
export function loomId(shareUrl: string) {
  const id = shareUrl.split("?")[0].split("/").filter(Boolean).pop();
  if (!id) throw new Error(`Invalid Loom URL: ${shareUrl}`);
  return id;
}

export function loomEmbed(shareUrl: string) {
  return `https://www.loom.com/embed/${loomId(shareUrl)}?autoplay=1`;
}
