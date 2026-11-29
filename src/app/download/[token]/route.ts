import { get } from "@vercel/blob";
import { and, eq, gt, lt, sql } from "drizzle-orm";
import { db } from "@/db";
import { order, product } from "@/db/schema";
import { DOWNLOAD_LIMIT, hashDownloadToken } from "@/lib/download-token";

export async function GET(
  _request: Request,
  { params }: RouteContext<"/download/[token]">,
) {
  const { token } = await params;

  const [download] = await db
    .update(order)
    .set({ downloadCount: sql`${order.downloadCount} + 1` })
    .where(
      and(
        eq(order.downloadTokenHash, hashDownloadToken(token)),
        eq(order.status, "paid"),
        gt(order.downloadExpiresAt, new Date()),
        lt(order.downloadCount, DOWNLOAD_LIMIT),
      ),
    )
    .returning({ productId: order.productId });

  if (!download) {
    return new Response("This download link is invalid or has expired.", {
      status: 404,
    });
  }

  const [file] = await db
    .select({ fileKey: product.fileKey, fileName: product.fileName })
    .from(product)
    .where(eq(product.id, download.productId))
    .limit(1);
  if (!file?.fileKey) return new Response("File not found.", { status: 404 });

  const blob = await get(file.fileKey, { access: "private" });
  if (blob?.statusCode !== 200 || !blob.stream) {
    return new Response("File not found.", { status: 404 });
  }

  return new Response(blob.stream, {
    headers: {
      "Content-Type": blob.blob.contentType,
      "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(file.fileName ?? "download")}`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
