import { revalidateTag } from "next/cache";
import { CMS_TAG } from "@/lib/strapi";

/**
 * Strapi webhook target: refreshes all CMS content right after an edit.
 * In Strapi: Settings → Webhooks → URL https://<site>/api/revalidate,
 * header `Authorization: Bearer <REVALIDATE_SECRET>`, events: entry publish/unpublish/update/delete, media.
 */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) {
    return Response.json({ error: "REVALIDATE_SECRET is not set" }, { status: 500 });
  }
  if (request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  revalidateTag(CMS_TAG, "max");
  return Response.json({ revalidated: true });
}
