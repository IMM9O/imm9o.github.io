import { test } from "node:test";
import assert from "node:assert/strict";
import { remarkReadingTime } from "./remark-reading-time.mjs";

const words = n => Array(n).fill("word").join(" ");
const minutes = (...children) => {
  const data = { astro: { frontmatter: {} } };
  remarkReadingTime()({ type: "root", children }, { data });
  return data.astro.frontmatter.minutesRead;
};
const paragraph = value => ({
  type: "paragraph",
  children: [{ type: "text", value }],
});

// reading-time counts 200 words a minute.
test("drawings and HTML markup do not count as reading", () => {
  const svg = `<svg viewBox="0 0 1 1"><path d="${words(2000)}"/><text>${words(50)}</text></svg>`;
  const tags = `<div ${'style="a: b c d" '.repeat(300)}></div>`;
  assert.equal(
    minutes(paragraph(words(400)), { type: "html", value: svg }, { type: "html", value: tags }),
    "2 min read"
  );
});

test("text inside an HTML box still counts", () => {
  const box = `<aside style="margin: 0">\n<p>${words(400)}</p>\n</aside>`;
  assert.equal(minutes({ type: "html", value: box }), "2 min read");
});

test("markup shown in a code block still counts", () => {
  const code = { type: "code", value: `<p ${words(590)}>` };
  assert.equal(minutes(code), "3 min read");
});
