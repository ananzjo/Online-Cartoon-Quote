import { notFound } from "next/navigation";
import { ArticlePage } from "@/components/marketing/InnerPages";
import { articles, getArticle } from "@/lib/blog";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getArticle(slug)) notFound();
  return <ArticlePage slug={slug} />;
}
