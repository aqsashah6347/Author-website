import { collectionHandlers } from "@/lib/crud";
export const { GET, POST } = collectionHandlers("reader_reviews", { idColumn: "id" });
