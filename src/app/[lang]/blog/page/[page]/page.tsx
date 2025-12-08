// src/app/[lang]/blog/page/[page]/page.tsx

import BlogPage from "../../page";

export default async function BlogPageWrapped({
  params,
}: {
  params: { lang: string; page: string };
}) {
  return (
    <BlogPage
      params={{ lang: params.lang }}
      searchParams={{ page: params.page }}
    />
  );
}
