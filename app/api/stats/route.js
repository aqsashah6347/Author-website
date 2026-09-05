import { collectionHandlers } from "@/lib/crud";
export const { GET, POST } = collectionHandlers("stats", { idColumn: "id" });
