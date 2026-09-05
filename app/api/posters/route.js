import { collectionHandlers } from "@/lib/crud";
export const { GET, POST } = collectionHandlers("posters", { idColumn: "slug" });
