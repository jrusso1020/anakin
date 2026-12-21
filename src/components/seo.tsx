import { siteUrl } from "@/lib/site"
import { structuredData } from "@/lib/structured-data"
import React from "react"

import { pageUrl } from "src/lib/urls"

export interface Props {
  description?: string
  keywords?: string[]
  title: string
  image?: string
  published?: string
  noindex?: boolean
  pathname?: string
  twitterCard?: "summary" | "summary_large_image"
  children?: React.ReactNode
}

const SEO = ({
  description,
  keywords = [],
  title,
  image,
  pathname,
  published,
  noindex,
  twitterCard = "summary_large_image",
  children,
}: Props) => {
  const metaDescription =
    description ||
    "James Russo on software engineering, the decisions behind the code, and the projects he builds after hours."
  const defaultTitle = "Bored Hacking"
  // Use provided image or fall back to default
  const ogImage = image || "/__og-image/home.png"
  const siteImage = ogImage.startsWith("http")
    ? ogImage
    : `${siteUrl}/${ogImage.startsWith("/") ? ogImage.slice(1) : ogImage}`
  const data =
    pathname && !noindex
      ? structuredData(pathname, title, metaDescription, siteImage, published)
      : undefined
  const canonicalUrl =
    pathname && !noindex ? pageUrl(siteUrl, pathname) : undefined

  return (
    <>
      <title>{defaultTitle ? `${title} | ${defaultTitle}` : title}</title>
      <meta name="description" content={metaDescription} />
      <meta name="image" content={siteImage} />
      <meta property="og:title" content={title} />
      <meta property="og:image" content={siteImage} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:type" content={published ? "article" : "website"} />
      {published && (
        <meta property="article:published_time" content={published} />
      )}
      {noindex && <meta name="robots" content="noindex" />}
      {data && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(data).replaceAll("<", "\\u003c"),
          }}
        />
      )}
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:image" content={siteImage} />
      <meta name="twitter:creator" content="@Rames_Jusso" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={metaDescription} />
      {(keywords || []).length > 0 && (
        <meta name="keywords" content={keywords?.join(", ")} />
      )}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      {children}
    </>
  )
}

export default SEO
