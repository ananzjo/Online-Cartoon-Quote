import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticlePage } from "@/components/marketing/InnerPages";
import { articles, getArticle } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return pageMetadata("المدونة | الطراز الحديث للتعبئة و التغليف", "مقالات عن اختيار الكرتون.");
  return pageMetadata(`${article.title.ar} | الطراز الحديث للتعبئة و التغليف`, article.excerpt.ar);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getArticle(slug)) notFound();
  return <ArticlePage slug={slug} />;
}
