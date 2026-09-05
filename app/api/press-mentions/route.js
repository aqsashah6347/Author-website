import { collectionHandlers } from "@/lib/crud";
export const { GET, POST } = collectionHandlers("press_mentions", { idColumn: "id" });
