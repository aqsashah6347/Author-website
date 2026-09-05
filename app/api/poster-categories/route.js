import { collectionHandlers } from "@/lib/crud";
export const { GET, POST } = collectionHandlers("poster_categories", { idColumn: "id" });
