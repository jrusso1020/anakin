export const tagPath = (tag: string) =>
  "/tags/" +
  tag
    .replace(/([a-z])([A-Z])/g, "$1-$2")
    .replace(/[\s_]+/g, "-")
    .toLowerCase() +
  "/"
