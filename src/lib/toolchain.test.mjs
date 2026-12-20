import assert from "node:assert/strict"
import { createRequire } from "node:module"
import test from "node:test"

const fromProject = createRequire(import.meta.url)

for (const consumer of ["gatsby", "gatsby-remark-images"]) {
  test(`${consumer} can parse URLs with the patched ESM decoder`, () => {
    const fromConsumer = createRequire(fromProject.resolve(consumer))
    const query = fromConsumer("query-string")
    assert.equal(
      query.parse("title=Read%20more%20%E2%86%92").title,
      "Read more →"
    )
  })
}
