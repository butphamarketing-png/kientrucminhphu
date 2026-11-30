/**
 * Cập nhật hotline Minh Phú trên R2 (cms/cms.json) — không đổi 0937417982.
 * Chạy: node scripts/sync-hotline-r2.mjs
 */
import fs from "fs";
import path from "path";
import { GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) {
    console.error("Thiếu .env.local");
    process.exit(1);
  }
  for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) process.env[key] = val;
  }
}

const REPLACEMENTS = [
  ["0912 166 079", "0938 671 154"],
  ["0912166079", "0938671154"],
  ["082 6067 068", "0938 671 154"],
  ["0826067068", "0938671154"],
  ["zalo.me/0826067068", "zalo.me/0938671154"],
];

const SETTINGS = {
  phone: "0938 671 154",
  phoneRaw: "0938671154",
  zalo: "https://zalo.me/0938671154",
};

function applyReplacements(raw) {
  let s = raw;
  for (const [from, to] of REPLACEMENTS) {
    s = s.split(from).join(to);
  }
  return s;
}

async function main() {
  loadEnvLocal();
  const {
    R2_ACCOUNT_ID,
    R2_ACCESS_KEY_ID,
    R2_SECRET_ACCESS_KEY,
    R2_BUCKET_NAME,
    R2_ENDPOINT,
    R2_REGION = "auto",
  } = process.env;

  if (!R2_ACCOUNT_ID || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY || !R2_BUCKET_NAME) {
    console.error("Thiếu biến R2 trong .env.local");
    process.exit(1);
  }

  const endpoint =
    R2_ENDPOINT || `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`;
  const s3 = new S3Client({
    region: R2_REGION,
    endpoint,
    credentials: {
      accessKeyId: R2_ACCESS_KEY_ID,
      secretAccessKey: R2_SECRET_ACCESS_KEY,
    },
  });

  const key = "cms/cms.json";
  let text;
  try {
    const out = await s3.send(
      new GetObjectCommand({ Bucket: R2_BUCKET_NAME, Key: key }),
    );
    text = await out.Body?.transformToString();
  } catch (e) {
    const localPath = path.join(process.cwd(), "data", "cms.json");
    if (!fs.existsSync(localPath)) throw e;
    text = fs.readFileSync(localPath, "utf8");
    console.log("R2 không có cms — dùng data/cms.json local");
  }

  if (!text) {
    console.error("CMS rỗng");
    process.exit(1);
  }

  const before = text;
  const hadOld =
    /0912 166 079|0912166079|0826067068|082 6067 068/.test(before);

  text = applyReplacements(text);
  const cms = JSON.parse(text);
  cms.settings = { ...cms.settings, ...SETTINGS };
  cms.updatedAt = new Date().toISOString();

  const body = JSON.stringify(cms);
  await s3.send(
    new PutObjectCommand({
      Bucket: R2_BUCKET_NAME,
      Key: key,
      Body: body,
      ContentType: "application/json; charset=utf-8",
      CacheControl: "no-cache",
    }),
  );

  const stillOld =
    /0912 166 079|0912166079|0826067068/.test(body) &&
    !body.includes('"0937417982"');

  console.log("Đã upload cms/cms.json lên R2");
  console.log("settings.phone:", cms.settings.phone);
  console.log("Có số cũ trước khi sửa:", hadOld);
  console.log("Còn số cũ trong payload:", stillOld);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});