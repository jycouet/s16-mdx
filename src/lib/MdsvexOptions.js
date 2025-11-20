import { escapeSvelte } from "mdsvex";
import { createHighlighter } from "shiki";

const theme = "github-dark";
const highlighter = await createHighlighter({
  themes: [theme],
  langs: ["javascript", "typescript"],
});

/** @type {import('mdsvex').MdsvexOptions} */
export const mdsvexOptions = {
  extensions: [".md"],
  highlight: {
    highlighter: async (code, lang) => {
      const html = escapeSvelte(
        highlighter.codeToHtml(code, { lang: lang ?? "text", theme })
      );
      return `{@html \`${html}\` }`;
    },
  },
};
