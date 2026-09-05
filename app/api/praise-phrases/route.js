import { collectionHandlers } from "@/lib/crud";
export const { GET, POST } = collectionHandlers("praise_phrases", { idColumn: "id" });
