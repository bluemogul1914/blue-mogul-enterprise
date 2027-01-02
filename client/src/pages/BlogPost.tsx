import { Link, useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import DOMPurify from "dompurify";
import type { BlogPost as BlogPostType } from "@shared/schema";
import { PageHeader } from "@/components/layout/PageHeader";

export default function BlogPost() {
  const params = useParams<{ slug: string }>();

  const { data: post, isLoading } = useQuery<BlogPostType>({
    queryKey: [`/api/blog/${params.slug}`],
  });

  const formatDate = (date: string | Date | null) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (isLoading) {
    return (
      <div className="bg-background">
        <div className="container-padding pt-[68px]">
          <div
            className="mx-auto max-w-[68ch] py-12 lg:py-14"
            aria-busy="true"
            aria-live="polite"
          >
            <div className="animate-pulse motion-reduce:animate-none">
              <div className="h-8 w-3/4 rounded-sm bg-muted" />
              <div className="mt-4 h-4 w-1/3 rounded-sm bg-muted" />
              <div className="mt-10 border-t border-border pt-8">
                <div className="h-4 w-full rounded-sm bg-muted" />
                <div className="mt-3 h-4 w-full rounded-sm bg-muted" />
                <div className="mt-3 h-4 w-4/5 rounded-sm bg-muted" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="bg-background pb-20 lg:pb-28">
        <PageHeader
          title="Post not found"
          intro="The blog post you're looking for doesn't exist."
        >
          <Link
            href="/blog"
            className="mt-8 inline-block text-[15px] font-medium text-[hsl(var(--link-on-dark))] underline underline-offset-2"
          >
            Back to Blog
          </Link>
        </PageHeader>
      </div>
    );
  }

  return (
    <div className="bg-background">
      <PageHeader title={post.title} titleTestId="text-blog-post-title">
        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-[hsl(var(--navy-muted))]">
          <span>{post.author}</span>
          {post.publishedAt && <span aria-hidden="true">·</span>}
          {post.publishedAt && (
            <time dateTime={new Date(post.publishedAt).toISOString()} className="tabular">
              {formatDate(post.publishedAt)}
            </time>
          )}
        </div>
      </PageHeader>

      <article className="container-padding">
        <div className="mx-auto max-w-[68ch] py-12 lg:py-14">
          {post.coverImage && (
            <img
              src={post.coverImage}
              alt={post.title}
              loading="eager"
              className="mt-8 aspect-[16/9] max-h-[380px] w-full rounded-md border border-border object-cover"
              data-testid="blog-post-cover"
            />
          )}

          <div
            className="mt-8 max-w-[68ch] text-[16.5px] leading-[1.75] text-foreground [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2 [&_blockquote]:my-7 [&_blockquote]:border-l-2 [&_blockquote]:border-border [&_blockquote]:pl-5 [&_blockquote]:text-muted-foreground [&_code]:rounded-sm [&_code]:bg-surface [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.9em] [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:text-[1.15rem] [&_h2]:font-semibold [&_h2]:leading-[1.4] [&_h2]:tracking-[-0.01em] [&_h3]:mb-2 [&_h3]:mt-8 [&_h3]:text-[1.02rem] [&_h3]:font-semibold [&_h3]:leading-[1.4] [&_hr]:my-10 [&_hr]:border-border [&_img]:my-7 [&_img]:w-full [&_img]:rounded-md [&_img]:border [&_img]:border-border [&_li]:my-1.5 [&_li]:leading-[1.7] [&_ol]:my-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:my-5 [&_pre]:my-6 [&_pre]:overflow-x-auto [&_pre]:rounded-md [&_pre]:border [&_pre]:border-border [&_pre]:bg-surface [&_pre]:p-4 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_strong]:font-semibold [&_strong]:text-foreground [&_ul]:my-5 [&_ul]:list-disc [&_ul]:pl-5"
            dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(post.content) }}
            data-testid="blog-post-content"
          />

          <div className="mt-12 border-t border-border pt-6">
            <Link
              href="/blog"
              className="inline-flex min-h-11 items-center text-[15px] font-medium text-primary underline underline-offset-2"
              data-testid="link-back-to-blog"
            >
              Back to Blog
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
