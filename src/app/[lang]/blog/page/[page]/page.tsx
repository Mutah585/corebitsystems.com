// src/app/[lang]/blog/page/[page]/page.tsx

import BlogPage, { generateMetadata as generateBlogMetadata } from "../../page";

type PageProps = {
  params: Promise<{
    lang: string;
    page: string;
  }>;
};

export default async function BlogPageWrapped({ params }: PageProps) {
  const { lang, page } = await params;

  const numericPage =
    Number.isFinite(Number(page)) && Number(page) > 0 ? page : "1";

  return (
    <BlogPage
      params={Promise.resolve({ lang })}
      searchParams={Promise.resolve({ page: numericPage })}
    />
  );
}

export async function generateMetadata({ params }: PageProps) {
  const { lang, page } = await params;

  const numericPage =
    Number.isFinite(Number(page)) && Number(page) > 0 ? page : "1";

  return generateBlogMetadata({
    params: Promise.resolve({ lang }),
    searchParams: Promise.resolve({ page: numericPage }),
  });
}