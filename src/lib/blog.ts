import fs from "fs";
import path from "path";

const blogDirectory = path.join(process.cwd(), "src/content/blog");

export interface PostMetadata {
  title: string;
  date: string; // YYYY-MM-DD
  slug: string;
  description?: string; // optional "> ..." line right under the title
}

// One rule: "YYYY-MM-DD-slug.md", starting with a "# Title" line.
function readPost(file: string) {
  const [, date, slug] = path.basename(file).match(/^(\d{4}-\d{2}-\d{2})-([a-z0-9-]+)\.md$/) ?? [];
  const source = fs.readFileSync(path.join(blogDirectory, file), "utf8");
  const [heading, title] = source.match(/^\s*# +(.+)/) ?? [];

  if (!date || !heading) {
    throw new Error(`Blog post "${file}" must be named YYYY-MM-DD-slug.md and start with "# Title"`);
  }

  // The page renders the title itself, and the description only shows in the list.
  const body = source.slice(heading.length);
  const [quote = "", description] = body.match(/^\s*> +(.+)/) ?? [];

  return {
    metadata: { title: title!.trim(), date, slug, description: description?.trim() },
    content: body.slice(quote.length),
  };
}

function readPosts() {
  // Files in blog/drafts/ show up in `bun run dev` only.
  const folders = process.env.NODE_ENV === "development" ? ["", "drafts"] : [""];

  return folders
    .filter((folder) => fs.existsSync(path.join(blogDirectory, folder)))
    .flatMap((folder) =>
      fs.readdirSync(path.join(blogDirectory, folder))
        .filter((file) => /\.mdx?$/.test(file))
        .map((file) => readPost(path.join(folder, file))),
    );
}

// Newest first.
export async function getBlogPosts(): Promise<PostMetadata[]> {
  return readPosts()
    .map((post) => post.metadata)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getBlogPost(slug: string) {
  return readPosts().find((post) => post.metadata.slug === slug) ?? null;
}
