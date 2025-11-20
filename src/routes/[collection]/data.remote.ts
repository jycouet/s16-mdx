import { query } from "$app/server";
import { error } from "@sveltejs/kit";
import * as v from "valibot";
import { collections } from "./collections";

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
