#!/bin/bash

# Configuration
PROJECT_NAME="old-cool-crm"
TARGET_DIR="../$PROJECT_NAME"

echo "🚀 Bootstrapping $PROJECT_NAME..."

# 1. Create directory
mkdir -p "$TARGET_DIR"
cd "$TARGET_DIR" || exit

# 2. Initialize Vite + React + TypeScript
npm create vite@latest . -- --template react-ts

# 3. Install Dependencies
npm install
npm install convex lucide-react framer-motion clsx tailwind-merge

# 4. Create Convex Folder
mkdir -p convex

# 5. Write Convex Schema
cat <<EOF > convex/schema.ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  cars: defineTable({
    slug: v.string(),
    title: v.string(),
    category: v.string(),
    url: v.string(),
    spec: v.string(),
    year: v.string(),
    engine: v.string(),
    power: v.string(),
    drivetrain: v.string(),
    weight: v.string(),
    origin: v.string(),
    description: v.string(),
    gallery: v.array(v.string()),
  }).index("by_slug", ["slug"]),
  
  articles: defineTable({
    slug: v.string(),
    title: v.string(),
    excerpt: v.string(),
    date: v.string(),
    tag: v.string(),
    image: v.string(),
    body: v.array(v.string()),
    relatedCarSlugs: v.array(v.string()),
    gallery: v.array(v.string()),
  }).index("by_slug", ["slug"]),

  videos: defineTable({
    slug: v.string(),
    title: v.string(),
    thumbnail: v.string(),
    duration: v.string(),
    location: v.string(),
    youtubeId: v.string(),
  }).index("by_slug", ["slug"]),
});
EOF

# 6. Write Convex Functions (Cars)
cat <<EOF > convex/cars.ts
import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("cars").collect();
  },
});

export const add = mutation({
  args: {
    slug: v.string(),
    title: v.string(),
    category: v.string(),
    url: v.string(),
    spec: v.string(),
    year: v.string(),
    engine: v.string(),
    power: v.string(),
    drivetrain: v.string(),
    weight: v.string(),
    origin: v.string(),
    description: v.string(),
    gallery: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("cars", args);
  },
});
EOF

# 7. Write Convex Functions (Articles)
cat <<EOF > convex/articles.ts
import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("articles").order("desc").collect();
  },
});

export const add = mutation({
  args: {
    slug: v.string(),
    title: v.string(),
    excerpt: v.string(),
    date: v.string(),
    tag: v.string(),
    image: v.string(),
    body: v.array(v.string()),
    relatedCarSlugs: v.array(v.string()),
    gallery: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("articles", args);
  },
});
EOF

# 8. Write Convex Functions (Videos)
cat <<EOF > convex/videos.ts
import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("videos").collect();
  },
});

export const add = mutation({
  args: {
    slug: v.string(),
    title: v.string(),
    thumbnail: v.string(),
    duration: v.string(),
    location: v.string(),
    youtubeId: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("videos", args);
  },
});
EOF

echo "✅ $PROJECT_NAME prepared!"
echo "👉 Next steps:"
echo "1. cd ../$PROJECT_NAME"
echo "2. npx convex dev (to set up your Convex project)"
echo "3. npm run dev"
