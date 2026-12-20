import { siteUrl } from "@/lib/site"
import React from "react"

import { pageUrl } from "src/lib/urls"

export interface Props {
  description?: string
  keywords?: string[]
  title: string
  image?: string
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
  twitterCard = "summary",
  children,
}: Props) => {
  const metaDescription =
    description ||
    "Blog discussing software engineering, web development, technology, and life "
  const defaultTitle = "Bored Hacking"
  // Use provided image or fall back to default
  const ogImage = image || "/images/boredhacking.jpg"
  const siteImage = ogImage.startsWith("http")
    ? ogImage
    : `${siteUrl}/${ogImage.startsWith("/") ? ogImage.slice(1) : ogImage}`
  const canonicalUrl = pathname ? pageUrl(siteUrl, pathname) : undefined

  return (
    <>
      <title>{defaultTitle ? `${title} | ${defaultTitle}` : title}</title>
      <meta name="description" content={metaDescription} />
      <meta name="image" content={siteImage} />
      <meta property="og:title" content={title} />
      <meta property="og:image" content={siteImage} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:type" content="website" />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:image" content={siteImage} />
      <meta name="twitter:creator" content={"James Russo"} />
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
