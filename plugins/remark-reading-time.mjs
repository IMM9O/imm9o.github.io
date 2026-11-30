import getReadingTime from 'reading-time';
import { toString } from 'mdast-util-to-string';

// Raw HTML holds inline drawings and styled boxes. Only the boxes' text is read.
function readableText(node) {
  if (node.type === 'html') {
    return node.value.replace(/<svg[\s\S]*?<\/svg>|<[^>]+>/g, ' ');
  }
  return node.children
    ? node.children.map(readableText).join('')
    : toString(node);
}

export function remarkReadingTime() {
  return function (tree, { data }) {
    const textOnPage = readableText(tree);
    const readingTime = getReadingTime(textOnPage);
    // readingTime.text will give us minutes read as a friendly string,
    // i.e. "3 min read"
    data.astro.frontmatter.minutesRead = readingTime.text;
  };
}
