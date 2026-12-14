import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const metadata = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  date: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  tags: z.array(z.string()).default([]),
  category: z.string().min(1),
  draft: z.boolean().default(false),
});
const source = (name: string) => glob({
  pattern: "**/*.{md,mdx}",
  base: "./src/content/" + name,
});

const project = metadata.extend({
  status: z.enum(["Team Project", "Planning / R&D", "In Development", "Released"]),
  period: z.string().optional(),
  team: z.string().optional(),
  role: z.string().optional(),
  engine: z.string().optional(),
  stack: z.array(z.string()).default([]),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
  video: z.string().optional(),
  featuredOrder: z.number().int().default(100),
  artwork: z.enum(["city", "depth"]).default("city"),
});
export const collections = {
  projects: defineCollection({ loader: source("projects"), schema: project }),
  blog: defineCollection({ loader: source("blog"), schema: metadata }),
  devlog: defineCollection({ loader: source("devlog"), schema: metadata }),
  wiki: defineCollection({ loader: source("wiki"), schema: metadata.extend({ order: z.number().int().default(100) }) }),
  resources: defineCollection({ loader: source("resources"), schema: metadata.extend({
    url: z.string().url().refine((value) => value.startsWith("https://"), "HTTPS URL을 입력하세요"),
  }) }),
};
