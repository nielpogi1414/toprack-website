import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";
import { Jobs } from "./src/collections/Jobs";
import { Media } from "./src/collections/Media";
import { News } from "./src/collections/News";
import { Pages } from "./src/collections/Pages";
import { Services } from "./src/collections/Services";
import { Users } from "./src/collections/Users";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname, "src/app/(payload)") },
    meta: {
      titleSuffix: " · TOP RACK CMS",
      description: "Manage approved TOP RACK website content.",
    },
  },
  collections: [Users, Pages, Services, Jobs, News, Media],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || "" },
  }),
  sharp,
  typescript: { outputFile: path.resolve(dirname, "src/payload-types.ts") },
});
