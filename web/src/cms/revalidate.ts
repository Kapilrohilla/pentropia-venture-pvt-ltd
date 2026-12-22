import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from "payload";
import { revalidateTag } from "next/cache";
import { CMS_TAG } from "./cache-tag";

/** Refresh the site right after an edit. Scripts run outside Next.js, so they set `disableRevalidate`. */
function refresh(context: Record<string, unknown>) {
  if (!context.disableRevalidate) revalidateTag(CMS_TAG, { expire: 0 });
}

export const revalidateAfterChange: CollectionAfterChangeHook = ({ doc, req }) => {
  refresh(req.context);
  return doc;
};

export const revalidateAfterDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
  refresh(req.context);
  return doc;
};

export const revalidateGlobal: GlobalAfterChangeHook = ({ doc, req }) => {
  refresh(req.context);
  return doc;
};
