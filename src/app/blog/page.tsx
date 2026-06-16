import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/Section";
import { getBlogPosts } from "@/lib/blog";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Batum, Tiflis ve Gurcistan gayrimenkul yatirimi hakkinda guncel rehberler.",
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <div className="pt-24 pb-16">
      <Container size="narrow">
        <SectionHeader
          label="Blog"
          title="Gurcistan Gayrimenkul Rehberi"
          subtitle="Organik arama trafigi ve yatirimci karar sureci icin SEO odakli icerikler"
        />
        <div className="space-y-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block rounded-sm border border-gray-200 bg-white p-6 transition hover:border-gold/50 hover:shadow-md"
            >
              <p className="text-xs uppercase tracking-wider text-gold">
                {new Date(post.date).toLocaleDateString("tr-TR")} ·{" "}
                {post.readingTime}
              </p>
              <h2 className="mt-2 font-display text-2xl text-navy">
                {post.title}
              </h2>
              <p className="mt-2 text-muted">{post.description}</p>
              <p className="mt-3 text-sm font-semibold text-gold">
                Yaziyi Oku →
              </p>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
