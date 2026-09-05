import { collectionHandlers } from "@/lib/crud";
export const { GET, POST } = collectionHandlers("awards", { idColumn: "id" });
