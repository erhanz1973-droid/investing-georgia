import { BlogContent } from "@/components/blog/BlogContent";
import { Container } from "@/components/ui/Container";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/blog";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const posts = await getBlogPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return { title: "Yazi Bulunamadi" };
  return {
    title: post.title,
    description: post.description,
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  try {
    const post = await getBlogPostBySlug(slug);
    return (
      <div className="pt-24 pb-16">
        <Container size="narrow">
          <p className="text-xs uppercase tracking-wider text-gold">
            {new Date(post.frontmatter.date).toLocaleDateString("tr-TR")} ·{" "}
            {post.readingTime}
          </p>
          <h1 className="mt-2 font-display text-4xl text-navy">
            {post.frontmatter.title}
          </h1>
          <p className="mt-3 text-muted">{post.frontmatter.description}</p>
          <div className="mt-10">
            <BlogContent>{post.content}</BlogContent>
          </div>
        </Container>
      </div>
    );
  } catch {
    notFound();
  }
}
