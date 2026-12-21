import { posts } from "@/lib/posts"
import { archive, projectId } from "@/lib/projects"
import { passages, matrixSlug } from "@/lib/passages"

export interface SearchEntry {
  title: string
  url: string
  label: string
  topics: string
  sections: [string, string][]
}

export function GET() {
  const entries: SearchEntry[] = [
    {
      title: "Try the decision matrix",
      label: "Interactive",
      url: "/" + matrixSlug + "/#decision-lab",
      topics: "weighting scores",
      sections: [["", "How much does user experience matter?"]],
    },
    ...posts.map((post) => ({
      title: post.frontmatter.title,
      url: post.fields.slug,
      label: post.frontmatter.date,
      topics: post.frontmatter.tags.join(" "),
      sections: passages(post.html).sections,
    })),
    ...archive.flatMap(({ year, projects }) =>
      projects.map(({ name, description, href }): SearchEntry => ({
        title: name,
        url:
          "/projects/" + (href.startsWith("#") ? href : "#" + projectId(name)),
        label: "Project · " + year,
        topics: "",
        sections: [["", description]],
      }))
    ),
  ]
  return Response.json(entries)
}
