import { collectionHandlers } from "@/lib/crud";
export const { GET, POST } = collectionHandlers("blog_posts", { idColumn: "slug" });
