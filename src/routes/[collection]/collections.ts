import { mdsvexOptions } from "$lib/MdsvexOptions";
import { compile } from "mdsvex";
import type { Component } from "svelte";

export const collections: Record<
  string,
  Array<{
    title: string;
    slug: string;
    metadata?: Record<string, unknown>;
    content?: string;
    filename: string;
    comp?: Component;
  }>
> = {};

const buildCollections = async () => {
  const documents = import.meta.glob<string>(
    `/src/routes/collections/**/*.md`,
    {
      eager: true,
      query: "?raw",
      import: "default",
    }
  );

  for (const [path, raw] of Object.entries(documents)) {
    const collectionName = path
      .replace("/src/routes/collections/", "")
      .split("/")[0];
    collections[collectionName] = collections[collectionName] || [];
    const result = await compile(raw, mdsvexOptions);

    const fileTitle = (path.split("/").pop() ?? "").split(".")[0];
    // @ts-ignore
    const title = result?.data?.fm?.title ?? fileTitle;
    const slug = title.toLowerCase().replaceAll(" ", "-").replaceAll(".", "");
    collections[collectionName].push({
      title,
      slug,
      metadata: result?.data,
      content: result?.code,
      filename: path,
      // comp: result,
    });
  }
};
await buildCollections();
