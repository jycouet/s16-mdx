import { query } from "$app/server";
import { error } from "@sveltejs/kit";
import * as v from "valibot";
import { compile } from "mdsvex";
import { mdsvexOptions } from "$lib/MdsvexOptions";
import type { Component } from "svelte";

const collections: Record<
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

export const getCollections = query(async () => {
  return Object.keys(collections);
});

export const getCollection = query(v.string(), async (name) => {
  if (!collections[name]) {
    throw error(404, `Collection not found`);
  }
  return collections[name].map((item) => {
    return { title: item.title, slug: item.slug };
  });
});

export const getItem = query(
  v.object({ name: v.string(), slug: v.string() }),
  async ({ name, slug }) => {
    const item = collections[name].find((item) => item.slug === slug);
    if (!item) {
      throw error(404, `Item not found`);
    }
    return item;
  }
);
