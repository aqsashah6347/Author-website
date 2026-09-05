import { collectionHandlers } from "@/lib/crud";
export const { GET, POST } = collectionHandlers("site_content", { idColumn: "key" });
