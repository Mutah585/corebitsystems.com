// src/app/[lang]/blog/page/[page]/page.tsx

import BlogPage from "../../page";

export default async function BlogPageWrapped({
  params,
}: {
  params: { lang: string; page: string };
}) {
  const { lang, page } = params;

  const numericPage =
    Number.isFinite(Number(page)) && Number(page) > 0 ? page : "1";

  return (
    <BlogPage
      params={Promise.resolve({ lang })}
      searchParams={Promise.resolve({ page: numericPage })}
    />
  );
}
