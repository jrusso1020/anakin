import assert from "node:assert/strict"
import test from "node:test"
import { readingTime } from "./reading-time.ts"

test("reading time ignores attributes with > and counts escaped code as text", () => {
  const words = "word ".repeat(400)
  assert.equal(readingTime(""), "1")
  assert.equal(readingTime(`<p title="a > ${words}">Short</p>`), "1")
  assert.equal(readingTime(`<pre>&lt;example ${words}&gt;</pre>`), "2")
  assert.equal(readingTime("&amp; ".repeat(400)), "2")
})
