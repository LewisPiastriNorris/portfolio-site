# How to add an article

1. Open the folder `src/content/articles`.
2. Copy one of the existing `.md` files and rename the copy. Use lowercase words joined with
   hyphens, for example `my-new-article.md`. This name becomes the page's web address.
3. Open the copy in a text editor and change the four lines between the `---` markers:
   - `title:` the article's title, in quotes
   - `context:` your context, in quotes
   - `link:` the published version's web address, in quotes
   - `order:` a number. Lower numbers appear first.
4. Below the second `---`, replace the text with the opening paragraph or two of the article.
   Leave an empty line between paragraphs. This text appears under the "Article extract" label.
5. Save the file. If the preview is running (`npm run dev`), the new article appears straight away.

If your text contains a double quote ("), put a backslash before it inside the quoted lines,
like this: `title: "The \"best\" approach"`.
