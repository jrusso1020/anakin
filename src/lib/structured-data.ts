import { siteUrl } from "./site"
import { archive } from "./projects"

const author = {
  "@type": "Person",
  "@id": siteUrl + "/about/#james-russo",
  name: "James Russo",
  url: siteUrl + "/about/",
  image: siteUrl + "/images/profile-pic.png",
  sameAs: [
    "https://github.com/jrusso1020",
    "https://www.linkedin.com/in/james-russo-56026897/",
    "https://x.com/Rames_Jusso",
  ],
}

export function structuredData(
  path: string,
  title: string,
  description: string,
  image: string,
  published?: string
) {
  const url = new URL(path, siteUrl).href
  const page = {
    "@context": "https://schema.org",
    url,
    name: title,
    description,
    image,
  }
  if (published)
    return {
      ...page,
      "@type": "BlogPosting",
      headline: title,
      datePublished: published,
      mainEntityOfPage: url,
      author,
    }
  if (path === "/about/")
    return { ...page, "@type": "ProfilePage", mainEntity: author }
  if (path === "/projects/")
    return {
      ...page,
      "@type": "CollectionPage",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: archive
          .flatMap(({ projects }) => projects)
          .map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: project.name,
            description: project.description,
            url: new URL(project.href, url).href,
          })),
      },
    }
  if (path === "/")
    return { ...page, "@type": "Blog", name: "Bored Hacking", author }
}
