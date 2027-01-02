import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { BlogPost } from "@shared/schema";
import { PageHeader } from "@/components/layout/PageHeader";

export default function Blog() {
  const { data: posts, isLoading } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog"],
  });

  const formatDate = (date: string | Date | null) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const hasPosts = Boolean(posts && posts.length > 0);

  return (
    <div className="bg-background">
      <PageHeader
        title="Blog"
        intro="Insights, updates, and expert advice on IT management, cybersecurity, and business technology."
      />

      <section className="container-padding py-12 lg:py-14">
        {isLoading ? (
          <div aria-busy="true" aria-live="polite">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="grid gap-3 border-t border-border py-7 first:border-t-0 md:grid-cols-[1fr_auto] md:items-baseline md:gap-10"
              >
                <div className="animate-pulse motion-reduce:animate-none">
                  <div className="h-4 w-2/3 rounded-sm bg-muted" />
                  <div className="mt-3 h-3 w-full max-w-[62ch] rounded-sm bg-muted" />
                  <div className="mt-2 h-3 w-1/2 max-w-[62ch] rounded-sm bg-muted" />
                </div>
                <div className="h-3 w-24 rounded-sm bg-muted animate-pulse motion-reduce:animate-none md:justify-self-end" />
              </div>
            ))}
          </div>
        ) : hasPosts ? (
          <ul className="border-b border-border">
            {posts!.map((post) => (
              <li
                key={post.id}
                className="border-t border-border"
                data-testid={`card-blog-${post.id}`}
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="group grid gap-4 py-7 md:grid-cols-[160px_1fr_auto] md:items-start md:gap-8"
                >
                  {post.coverImage ? (
                    <img
                      src={post.coverImage}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="aspect-[16/10] w-full rounded-md border border-border object-cover md:w-40"
                      data-testid={`img-blog-cover-${post.id}`}
                    />
                  ) : (
                    <div className="hidden aspect-[16/10] w-40 rounded-md border border-border bg-surface md:block" />
                  )}
                  <div>
                    <h2
                      className="text-[17px] font-semibold text-foreground transition-colors group-hover:text-primary"
                      data-testid={`text-blog-title-${post.id}`}
                    >
                      {post.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 max-w-[62ch] text-[15px] leading-[1.65] text-muted-foreground md:line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                  <time
                    dateTime={post.publishedAt ? new Date(post.publishedAt).toISOString() : undefined}
                    className="tabular shrink-0 text-[13px] text-muted-foreground md:justify-self-end md:whitespace-nowrap"
                  >
                    {formatDate(post.publishedAt)}
                  </time>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="max-w-[62ch] border-t border-border pt-7 text-[15px] leading-[1.65] text-muted-foreground">
            No posts yet. When we publish, this is where they will appear.
          </p>
        )}
      </section>
    </div>
  );
}
