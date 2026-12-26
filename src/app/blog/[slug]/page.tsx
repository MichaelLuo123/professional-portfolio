import { getBlogPosts, getPost } from "@/data/blog";
import { DATA } from "@/data/resume";
import { formatDate } from "@/lib/utils";
import type { Metadata } from "next";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { metadata } = await getPost(slug);
  const { title, publishedAt, summary, image } = metadata;
  return {
    title,
    description: summary,
    openGraph: {
      title,
      description: summary,
      type: "article",
      publishedTime: publishedAt,
      url: new URL(`/blog/${slug}`, DATA.url),
      images: image ? [new URL(image, DATA.url)] : [],
    },
  };
}

export default async function Blog({ params }: Props) {
  const { slug } = await params;
  const { metadata, source } = await getPost(slug);

  return (
    <section id="blog" className="py-12">
      <h1 className="text-2xl font-semibold tracking-tight">{metadata.title}</h1>
      <time
        className="mb-8 mt-2 block text-sm text-muted-foreground"
        dateTime={metadata.publishedAt}
      >
        {formatDate(metadata.publishedAt)}
      </time>
      <article className="prose dark:prose-invert" dangerouslySetInnerHTML={{ __html: source }} />
    </section>
  );
}
