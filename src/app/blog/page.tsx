import { getBlogPosts } from "@/data/blog";
import Link from "next/link";
import { redirect } from "next/navigation";

export const metadata = { title: "Blog" };

export default async function BlogPage() {
  const posts = await getBlogPosts();
  if (!posts.length) redirect("/");

  return (
    <section className="py-12">
      <h1 className="mb-8 text-2xl font-bold tracking-tight">Blog</h1>
      {posts
        .sort((a, b) => b.metadata.publishedAt.localeCompare(a.metadata.publishedAt))
        .map((post) => (
          <Link
            className="mb-4 block hover:underline"
            key={post.slug}
            href={`/blog/${post.slug}`}
          >
            {post.metadata.title}
            <p className="text-xs text-muted-foreground">{post.metadata.publishedAt}</p>
          </Link>
        ))}
    </section>
  );
}
