declare module "retext-smartypants" {
  import type { Plugin } from "unified"
  const smartypants: Plugin
  export default smartypants
}

declare module "underscore.string/prune" {
  export default function prune(
    text: string,
    length: number,
    omission: string
  ): string
}
