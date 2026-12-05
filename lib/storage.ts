import "server-only";
import { AwsClient } from "aws4fetch";
import { mediaBucketUrl } from "@/lib/site";

const UPLOAD_EXPIRY_SECONDS = 300;

// Not the AWS_* names: the Vercel Neon integration owns those and sets them to "unavailable"
// (https://neon.com/docs/guides/vercel-manual#add-object-storage-variables).
const storage = new AwsClient({
  accessKeyId: process.env.STORAGE_ACCESS_KEY_ID!,
  secretAccessKey: process.env.STORAGE_SECRET_ACCESS_KEY!,
  region: process.env.STORAGE_REGION!,
  service: "s3",
});

// The bucket is public-read, so this is also the public URL of every object in it.
const BUCKET_URL = mediaBucketUrl(process.env.STORAGE_ENDPOINT!);

const isStoredMedia = (url: string) => url.startsWith(`${BUCKET_URL}/`);

const ensureOk = (response: Response, operation: string) => {
  if (!response.ok) throw new Error(`Storage ${operation} failed with ${response.status}`);
  return response;
};

/**
 * A short-lived URL the browser PUTs the file to directly, so uploads never pass through a function
 * (Vercel caps request bodies at 4.5 MB). allHeaders binds the content type into the signature.
 */
export async function presignUpload(key: string, contentType: string) {
  const url = new URL(`${BUCKET_URL}/${key}`);
  url.searchParams.set("X-Amz-Expires", String(UPLOAD_EXPIRY_SECONDS));
  const signed = await storage.sign(url.toString(), {
    method: "PUT",
    headers: { "content-type": contentType },
    aws: { signQuery: true, allHeaders: true },
  });
  return { uploadUrl: signed.url, url: `${BUCKET_URL}/${key}` };
}

export async function deleteMedia(urls: string[]) {
  await Promise.all(
    urls.filter(isStoredMedia).map(async (url) => ensureOk(await storage.fetch(url, { method: "DELETE" }), `delete of ${url}`)),
  );
}

type StoredMedia = { url: string; lastModified: Date };

const readTag = (xml: string, tag: string) => xml.match(new RegExp(`<${tag}>([^<]*)</${tag}>`))?.[1];

async function listMediaPage(prefix: string, continuationToken?: string): Promise<StoredMedia[]> {
  const url = new URL(BUCKET_URL);
  url.searchParams.set("list-type", "2");
  url.searchParams.set("prefix", prefix);
  if (continuationToken) url.searchParams.set("continuation-token", continuationToken);
  const xml = await ensureOk(await storage.fetch(url.toString()), `listing of ${prefix}`).text();

  const page = Array.from(xml.matchAll(/<Contents>([\s\S]*?)<\/Contents>/g), ([, entry]) => ({
    url: `${BUCKET_URL}/${readTag(entry, "Key")}`,
    lastModified: new Date(readTag(entry, "LastModified")!),
  }));
  const nextToken = readTag(xml, "NextContinuationToken");
  return readTag(xml, "IsTruncated") === "true" && nextToken ? [...page, ...(await listMediaPage(prefix, nextToken))] : page;
}

export const listMedia = (prefix: string) => listMediaPage(prefix);
