import "server-only";

const RAW_STRAPI_URL = process.env.STRAPI_URL;
if (!RAW_STRAPI_URL) throw new Error("STRAPI_URL missing");

const STRAPI_API_URL = RAW_STRAPI_URL.endsWith("/api")
  ? RAW_STRAPI_URL
  : `${RAW_STRAPI_URL.replace(/\/$/, "")}/api`;

export type StrapiPostForArchive = {
  id: number;
  slug: string;
  title?: string;
  excerpt?: string;
  publishedAt?: string;
  createdAt?: string;
  locale?: string;
};

export async function fetchPostsForYear(
  year: string,
  locale: string
): Promise<StrapiPostForArchive[]> {
  const res = await fetch(
    `${STRAPI_API_URL}/posts?locale=${locale}&pagination[pageSize]=1000`,
    { next: { revalidate: 300 } }
  );

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Strapi error ${res.status}: ${text}`);
  }

  const json: { data: StrapiPostForArchive[] } = await res.json();

  return json.data.filter((p) => {
    const date = p.publishedAt ?? p.createdAt;
    return date?.startsWith(year);
  });
}
