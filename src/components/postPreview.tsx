import type { Post } from "@/lib/posts"

import Tags from "src/components/tags"
import BlogDateAndTime from "src/components/blogDateAndTime"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Props {
  node: Post
}

const PostPreview = ({ node }: Props) => {
  const title = node.frontmatter.title || node.fields.slug
  return (
    <Card className="group hover:scale-[1.01] transition-all duration-200 animate-fade-in-up mb-8 border-border hover:border-primary/30 hover:shadow-lg">
      <CardHeader className="pb-4">
        <div className="flex flex-col space-y-3">
          <div className="flex items-center justify-between">
            <BlogDateAndTime
              date={node.frontmatter.date}
              timeToRead={node.timeToRead}
            />
          </div>
          <CardTitle className="text-2xl font-bold leading-tight">
            <a
              className="text-foreground hover:text-primary transition-colors duration-200"
              href={node.fields.slug}
            >
              {title}
            </a>
          </CardTitle>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="space-y-4">
          <div className="flex flex-wrap">
            <Tags tags={node.frontmatter.tags} />
          </div>

          <p
            className="text-muted-foreground leading-relaxed line-clamp-3"
            dangerouslySetInnerHTML={{
              __html: node.frontmatter.description || node.excerpt,
            }}
          />

          <div className="flex items-center pt-4">
            <a
              href={node.fields.slug}
              className="inline-flex items-center text-primary hover:underline font-medium transition-all duration-200 hover:translate-x-1 group"
            >
              Read more<span className="sr-only"> about {title}</span>
              <svg
                className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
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
        </div>
      </CardContent>
    </Card>
  )
}

export default PostPreview
