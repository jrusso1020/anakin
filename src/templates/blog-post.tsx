import type { ReactNode } from "react"
import type { Post } from "@/lib/posts"
import ids from "@/lib/disqus-ids.json"
import H1 from "src/components/H1"
import Tags from "src/components/tags"
import BlogDateAndTime from "src/components/blogDateAndTime"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

interface Props {
  children?: ReactNode
  post: Post
  previous?: Post
  next?: Post
}

export default function BlogPost({ post, previous, next, children }: Props) {
  const threadIds: Record<string, string> = ids
  return (
    <>
      <article className="animate-fade-in-up">
        {/* Single unified card for header and content */}
        <Card className="mb-12 overflow-hidden">
          {/* Post Header */}
          <CardHeader className="border-b border-border">
            <div className="space-y-4">
              <H1 className="text-4xl md:text-5xl font-black leading-none text-foreground">
                {post.frontmatter.title}
              </H1>

              <div className="space-y-4">
                <BlogDateAndTime
                  date={post.frontmatter.date}
                  timeToRead={post.timeToRead}
                />
                <Tags tags={post.frontmatter.tags} />
              </div>
            </div>
          </CardHeader>

          {post.banner && (
            <div className="border-b border-border bg-muted">{children}</div>
          )}

          {/* Post Content */}
          <CardContent className="p-8 lg:p-12">
            <div
              className="prose prose-lg max-w-none
                prose-headings:text-foreground
                prose-p:text-muted-foreground prose-p:leading-relaxed
                prose-a:text-primary prose-a:font-medium prose-a:no-underline
                prose-a:hover:text-primary/80
                prose-strong:text-foreground prose-strong:font-semibold
                prose-code:bg-muted prose-code:px-2 prose-code:py-1 prose-code:rounded-md prose-code:text-sm
                prose-pre:bg-muted prose-pre:border prose-pre:border-border
                prose-blockquote:border-l-primary prose-blockquote:bg-muted/50 prose-blockquote:p-4 prose-blockquote:rounded-r-lg
                prose-ul:text-muted-foreground prose-ol:text-muted-foreground
                prose-li:text-muted-foreground
                prose-video:w-full prose-video:rounded-xl prose-video:border prose-video:border-border prose-video:bg-muted prose-video:shadow-sm"
              dangerouslySetInnerHTML={{ __html: post.html }}
            />
          </CardContent>
        </Card>

        {/* Navigation */}
        {(previous || next) && (
          <Card className="mb-12">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {previous && (
                  <div className="flex flex-col">
                    <span className="text-sm text-muted-foreground mb-2">
                      Previous Post
                    </span>
                    <a
                      className="group flex items-center space-x-3 p-4 rounded-lg border border-border hover:border-primary/50 hover:bg-accent/50 transition-all duration-200"
                      href={previous.fields.slug}
                      rel="prev"
                    >
                      <svg
                        className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 19l-7-7 7-7"
                        />
                      </svg>
                      <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                        {previous.frontmatter.title}
                      </span>
                    </a>
                  </div>
                )}

                {next && (
                  <div className="flex flex-col">
                    <span className="text-sm text-muted-foreground mb-2 md:text-right">
                      Next Post
                    </span>
                    <a
                      className="group flex items-center justify-between space-x-3 p-4 rounded-lg border border-border hover:border-primary/50 hover:bg-accent/50 transition-all duration-200"
                      href={next.fields.slug}
                      rel="next"
                    >
                      <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                        {next.frontmatter.title}
                      </span>
                      <svg
                        className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </a>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Comments */}
        <Card>
          <CardHeader>
            <h3 className="text-xl font-semibold">Comments</h3>
          </CardHeader>
          <CardContent>
            <div
              id="disqus_thread"
              data-identifier={threadIds[post.slug] ?? post.fields.slug}
              data-title={post.frontmatter.title}
            />
          </CardContent>
        </Card>
      </article>
    </>
  )
}
