import { pgTable, text } from "drizzle-orm/pg-core";
import { createdAt, id, updatedAt } from "./schemaHelper";

export const userTable = pgTable("users", {
  id,
  username: text("username").notNull(),
  password: text("password").notNull(),
  createdAt,
  updatedAt,
});
