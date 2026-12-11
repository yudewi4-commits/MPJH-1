export function seo(title: string, description: string, extra: { image?: string } = {}) {
  const full = `${title} — ООО «МПЖХ», Волжский`;
  const meta: Record<string, string>[] = [
    { title: full },
    { name: "description", content: description },
    { property: "og:title", content: full },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
  if (extra.image)
    meta.push(
      { property: "og:image", content: extra.image },
      { name: "twitter:image", content: extra.image },
    );
  return { meta };
}
