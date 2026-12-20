import { readFile } from "node:fs/promises"
import { legacyImages } from "@/lib/images"
export function getStaticPaths() {
  return Object.entries(legacyImages).map(([file, path]) => ({
    params: { path: path.slice("/static/".length) },
    props: { file },
  }))
}
export async function GET({ props }: { props: { file: string } }) {
  return new Response(
    new Uint8Array(await readFile("content/blog/" + props.file)),
    { headers: { "Content-Type": "image/png" } }
  )
}
