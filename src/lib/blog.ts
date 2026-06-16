import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";

const BLOG_DIR = path.join(process.cwd(), "src/content/blog");

export interface BlogFrontmatter {
  title: string;
  description: string;
  date: string;
  slug: string;
  tags: string[];
}

export interface BlogPostMeta extends BlogFrontmatter {
  readingTime: string;
}

function estimateReadingTime(text: string): string {
  const words = text.trim().split(/\s+/).length;
  const min = Math.max(1, Math.ceil(words / 220));
  return `${min} dk`;
}

export async function getBlogPosts(): Promise<BlogPostMeta[]> {
  const files = await fs.readdir(BLOG_DIR);
  const posts = await Promise.all(
    files
      .filter((f) => f.endsWith(".mdx"))
      .map(async (file) => {
        const source = await fs.readFile(path.join(BLOG_DIR, file), "utf8");
        const { data, content } = matter(source);
        const fm = data as BlogFrontmatter;
        return {
          ...fm,
          readingTime: estimateReadingTime(content),
        };
      }),
  );

  return posts.sort((a, b) => +new Date(b.date) - +new Date(a.date));
}

export async function getBlogPostBySlug(slug: string) {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  const source = await fs.readFile(filePath, "utf8");
  const { content, data } = matter(source);

  const { content: mdxContent } = await compileMDX<BlogFrontmatter>({
    source: content,
    options: { parseFrontmatter: false },
  });

  return {
    frontmatter: data as BlogFrontmatter,
    content: mdxContent,
    readingTime: estimateReadingTime(content),
  };
}
