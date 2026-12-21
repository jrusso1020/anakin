import type { ReactNode } from "react"
import type { Post } from "@/lib/posts"
import ids from "@/lib/disqus-ids.json"
import { tagPath } from "@/lib/tags"

interface Props {
  children?: ReactNode
  banner?: ReactNode
  post: Post
  previous?: Post
  next?: Post
}

export default function BlogPost({
  post,
  previous,
  next,
  children,
  banner,
}: Props) {
  const threadIds: Record<string, string> = ids
  const { title, date, tags } = post.frontmatter
  return (
    <article>
      <header className="post-title">
        <div className="meta">
          <a href="/#writing">← Writing</a>
          <time dateTime={post.published.toISOString().slice(0, 10)}>
            {date}
          </time>
          <span>{post.timeToRead} min read</span>
        </div>
        <h1>{title}</h1>
        <a href="/about/" className="byline">
          <img src="/images/profile-64.webp" width={30} height={30} alt="" />
          James Russo
        </a>
        {post.banner && <div className="banner">{banner}</div>}
      </header>
      <div className="story">{children}</div>
      <div className="topics">
        {tags.map((tag) => (
          <a key={tag} href={tagPath(tag)}>
            {tag}
          </a>
        ))}
      </div>
      <nav aria-label="More writing" className="adjacent">
        {previous && (
          <a href={previous.fields.slug} rel="prev">
            <span>← Older post</span>
            {previous.frontmatter.title}
          </a>
        )}
        {next && (
          <a href={next.fields.slug} rel="next">
            <span>Newer post →</span>
            {next.frontmatter.title}
          </a>
        )}
      </nav>
      <section className="comments">
        <h2>Comments</h2>
        <div
          id="disqus_thread"
          data-identifier={threadIds[post.slug] ?? post.fields.slug}
          data-title={title}
        />
      </section>
    </article>
  )
}
