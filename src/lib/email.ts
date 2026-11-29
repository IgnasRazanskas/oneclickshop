import "server-only";
import { Resend } from "resend";
import { env } from "@/env";
import { DOWNLOAD_LIMIT, DOWNLOAD_LINK_DAYS } from "@/lib/download-token";

const resend = new Resend(env.RESEND_API_KEY);

export async function sendDownloadEmail({
  to,
  productName,
  shopName,
  downloadUrl,
}: {
  to: string;
  productName: string;
  shopName: string;
  downloadUrl: string;
}) {
  const { error } = await resend.emails.send({
    from: env.EMAIL_FROM,
    to,
    subject: `Your download: ${productName}`,
    text: [
      `Thanks for buying ${productName} from ${shopName}.`,
      "",
      `Download it here: ${downloadUrl}`,
      "",
      `The link works ${DOWNLOAD_LIMIT} times and expires in ${DOWNLOAD_LINK_DAYS} days.`,
    ].join("\n"),
  });

  if (error) throw new Error(error.message);
}
